param(
    [string]$Device = 'SignKo_Galaxy_Device',
    [ValidateSet('debug', 'release')][string]$Variant = 'debug',
    [switch]$BuildOnly
)

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$previousJavaOptions = $env:JAVA_TOOL_OPTIONS
$buildExitCode = 1

try {
    Push-Location -LiteralPath $projectRoot
    try {
        & npm.cmd run content:prepare
        if ($LASTEXITCODE -ne 0) { throw 'Content generation failed.' }
    } finally { Pop-Location }
    # JDK 17 on a Korean Windows locale must decode Node's UTF-8 paths correctly.
    $env:JAVA_TOOL_OPTIONS = ($previousJavaOptions + ' -Dfile.encoding=UTF-8 -Dsun.jnu.encoding=UTF-8').Trim()
    $buildRoot = $projectRoot
    if ($projectRoot -match '[^\x00-\x7F]') {
        # CMake resolves junctions to their physical path, so native compilation
        # needs a real ASCII workspace rather than a drive alias or junction.
        $workspaceRoot = Split-Path -Parent (Split-Path -Parent $projectRoot)
        $buildRoot = [IO.Path]::GetFullPath((Join-Path $workspaceRoot 'gilnun-native-build'))
        if ($buildRoot -match '[^\x00-\x7F]') { throw 'The build alias parent must have an ASCII path.' }
        if (-not $buildRoot.StartsWith($workspaceRoot + '\', [StringComparison]::OrdinalIgnoreCase) -or $buildRoot -eq $projectRoot) {
            throw 'Build workspace must be a dedicated child of the workspace root.'
        }
        $markerPath = Join-Path $buildRoot '.gilnun-build.json'
        if (Test-Path -LiteralPath $buildRoot) {
            $existing = Get-Item -LiteralPath $buildRoot -Force
            if ($existing.LinkType -or -not (Test-Path -LiteralPath $markerPath)) { throw ('Refusing to reuse an unrelated path: ' + $buildRoot) }
            $marker = Get-Content -LiteralPath $markerPath -Raw | ConvertFrom-Json
            if ($marker.source -ne $projectRoot) { throw 'Build workspace belongs to another source directory.' }
        } else {
            New-Item -ItemType Directory -Path $buildRoot | Out-Null
            $marker = @{ source = $projectRoot; dependencyHash = '' }
            $marker | ConvertTo-Json | Set-Content -LiteralPath $markerPath -Encoding UTF8
        }
        # Mirror only this marked build copy. Generated native/dependency files
        # and private configuration are excluded from synchronization/deletion.
        & robocopy.exe $projectRoot $buildRoot /MIR /XJ /XD node_modules android .expo .git .tmp docs dist /XF .gilnun-build.json '.env*' '*.jks' '*.keystore' '*.pem' '*.key' /NFL /NDL /NJH /NJS /NP
        if ($LASTEXITCODE -ge 8) { throw 'Build workspace synchronization failed.' }
        Write-Host ('Using native build workspace ' + $buildRoot)
    }
    Push-Location -LiteralPath $buildRoot
    try {
        if ($buildRoot -ne $projectRoot) {
            $hasher = [Security.Cryptography.SHA256]::Create()
            try {
                $lockBytes = [IO.File]::ReadAllBytes((Join-Path $buildRoot 'package-lock.json'))
                $dependencyHash = [BitConverter]::ToString($hasher.ComputeHash($lockBytes)).Replace('-', '')
            } finally { $hasher.Dispose() }
            if (-not (Test-Path 'node_modules\expo\package.json') -or $marker.dependencyHash -ne $dependencyHash) {
                & npm.cmd ci
                if ($LASTEXITCODE -ne 0) { throw 'Build workspace dependency installation failed.' }
                $marker.dependencyHash = $dependencyHash
                $marker | ConvertTo-Json | Set-Content -LiteralPath $markerPath -Encoding UTF8
            }
        }
        & npx.cmd expo prebuild --platform android --no-install
        if ($LASTEXITCODE -ne 0) { throw 'Android prebuild failed.' }
        if ($BuildOnly) {
            Push-Location -LiteralPath (Join-Path $buildRoot 'android')
            try {
                $assembleTask = if ($Variant -eq 'release') { 'app:assembleRelease' } else { 'app:assembleDebug' }
                & .\gradlew.bat $assembleTask -x test -x lint --build-cache
                $buildExitCode = $LASTEXITCODE
            } finally { Pop-Location }
        } else {
            & npx.cmd expo run:android --no-bundler --device $Device --variant $Variant
            $buildExitCode = $LASTEXITCODE
        }
    } finally { Pop-Location }
} finally {
    $env:JAVA_TOOL_OPTIONS = $previousJavaOptions
}

exit $buildExitCode
