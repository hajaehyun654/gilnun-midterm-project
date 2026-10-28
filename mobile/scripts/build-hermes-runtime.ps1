param(
  [Parameter(Mandatory=$true)][string]$PythonExecutable,
  [ValidateSet('release','debug')][string]$Variant='release',
  [ValidateSet('x86_64','arm64-v8a','armeabi-v7a','x86')][string[]]$Architectures=@('x86_64','arm64-v8a','armeabi-v7a','x86'),
  [string]$SdkRoot=(Join-Path $env:LOCALAPPDATA 'Android/Sdk'),
  [int]$Jobs=2
)
$ErrorActionPreference='Stop'
$hermesApp=(Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$hermesWorkspace=Split-Path -Parent (Split-Path -Parent $hermesApp)
$hermesSource=(Join-Path $hermesWorkspace 'gilnun-hermes-source').Replace('\','/')
$hermesNative=(Join-Path $hermesWorkspace 'gilnun-native-build').Replace('\','/')
$SdkRoot=$SdkRoot.Replace('\','/')
$PythonExecutable=$PythonExecutable.Replace('\','/')
$hermesTag='hermes-v250829098.0.17'
$hermesArchiveHash='37e91915c67ce0c457f69b2de00fcaf28fcf755ab7de6e4f33f1d6ee9efcffed'
$hermesMarker=Join-Path $hermesSource '.gilnun-hermes-source.json'
if ($hermesSource -match '[^\x00-\x7F]') { throw 'Hermes source/build directory must use an ASCII path.' }
if (Test-Path -LiteralPath $hermesSource) {
  if (-not (Test-Path -LiteralPath $hermesMarker)) { throw 'Refusing to reuse an unmarked source directory.' }
  $hermesOwned=Get-Content -LiteralPath $hermesMarker -Raw | ConvertFrom-Json
  if ($hermesOwned.repo -ne 'facebook/hermes' -or $hermesOwned.tag -ne $hermesTag) { throw 'Hermes source marker mismatch.' }
} else {
  New-Item -ItemType Directory -Path $hermesSource | Out-Null
  @{repo='facebook/hermes';tag=$hermesTag;purpose='QA-048 HERMES_ALLOW_BOOST_CONTEXT=0'} | ConvertTo-Json | Set-Content -LiteralPath $hermesMarker -Encoding UTF8
}
$hermesBuildMarker=Get-Content -LiteralPath (Join-Path $hermesNative '.gilnun-build.json') -Raw | ConvertFrom-Json
if ([IO.Path]::GetFullPath($hermesBuildMarker.source) -ne [IO.Path]::GetFullPath($hermesApp)) { throw 'Native build belongs to another project.' }
$hermesCompilerPackage=Get-Content -LiteralPath (Join-Path $hermesNative 'node_modules/hermes-compiler/package.json') -Raw | ConvertFrom-Json
if ($hermesCompilerPackage.version -ne '250829098.0.17') { throw 'Reassess the native override after changing the Hermes compiler.' }
$hermesArchive=Join-Path $hermesSource 'source.tar.gz'
if (-not (Test-Path -LiteralPath $hermesArchive)) { Invoke-WebRequest -Uri "https://codeload.github.com/facebook/hermes/tar.gz/refs/tags/$hermesTag" -OutFile $hermesArchive }
if ((Get-FileHash -LiteralPath $hermesArchive -Algorithm SHA256).Hash.ToLowerInvariant() -ne $hermesArchiveHash) { throw 'Official source archive SHA-256 mismatch.' }
& tar -xf $hermesArchive -C $hermesSource --strip-components=1
if ($LASTEXITCODE -ne 0) { throw 'Hermes source extraction failed.' }
foreach ($hermesHeader in @('jsi.h','jsi-inl.h','instrumentation.h','hermes-interfaces.h')) {
  $hermesHeaderHash=(Get-FileHash -LiteralPath (Join-Path $hermesSource "API/jsi/jsi/$hermesHeader")).Hash
  $reactHeaderHash=(Get-FileHash -LiteralPath (Join-Path $hermesNative "node_modules/react-native/ReactCommon/jsi/jsi/$hermesHeader")).Hash
  if ($hermesHeaderHash -ne $reactHeaderHash) { throw "Hermes/React Native JSI header mismatch: $hermesHeader" }
}
$hermesCompiler=(Join-Path $hermesNative 'node_modules/hermes-compiler/hermesc/win64-bin/hermesc.exe').Replace('\','/')
$hermesImport="add_executable(imported-hermesc IMPORTED GLOBAL)`nset_target_properties(imported-hermesc PROPERTIES IMPORTED_LOCATION `"$hermesCompiler`")`nadd_executable(imported-shermes IMPORTED GLOBAL)`nset_target_properties(imported-shermes PROPERTIES IMPORTED_LOCATION `"$hermesCompiler`")`n"
$hermesImportPath=Join-Path $hermesSource 'GilnunHostCompilers.cmake'
[IO.File]::WriteAllText($hermesImportPath,$hermesImport)
$hermesCmake=Join-Path $SdkRoot 'cmake/3.31.6/bin/cmake.exe'
$hermesNinja=Join-Path $SdkRoot 'cmake/3.31.6/bin/ninja.exe'
$hermesNdk=Join-Path $SdkRoot 'ndk/27.1.12297006'
# CMake's compiler-id subprocesses also require an ASCII working directory.
# Passing ASCII -S/-B alone is insufficient on Korean Windows.
Push-Location -LiteralPath $hermesSource
try {
foreach ($hermesAbi in $Architectures) {
  $hermesBuildName=if($Variant -eq 'release'){"build-$hermesAbi"}else{"build-debug-$hermesAbi"}
  $hermesBuild=Join-Path $hermesSource $hermesBuildName
  $hermesFbjni=Get-ChildItem -LiteralPath (Join-Path $hermesNative 'android/app/.cxx') -Filter fbjniConfig.cmake -Recurse | Where-Object { $_.FullName.Replace('\','/').Contains("/prefab/$hermesAbi/") } | Select-Object -First 1
  if (-not $hermesFbjni) { throw "Build the normal native app once to prepare fbjni prefab for $hermesAbi." }
  $hermesMode=if($Variant -eq 'debug'){'Release'}else{'MinSizeRel'}
  $hermesDebugger=if($Variant -eq 'debug'){'ON'}else{'OFF'}
  $hermesArgs=@('-S',$hermesSource,'-B',$hermesBuild,'-G','Ninja',"-DCMAKE_MAKE_PROGRAM=$hermesNinja","-DCMAKE_TOOLCHAIN_FILE=$hermesNdk/build/cmake/android.toolchain.cmake","-DANDROID_ABI=$hermesAbi",'-DANDROID_PLATFORM=android-24','-DANDROID_STL=c++_shared','-DANDROID_SUPPORT_FLEXIBLE_PAGE_SIZES=ON',"-DCMAKE_BUILD_TYPE=$hermesMode",'-DHERMES_IS_ANDROID=ON','-DHERMES_ALLOW_BOOST_CONTEXT=0','-DHERMES_ENABLE_INTL=ON','-DHERMES_BUILD_SHARED_JSI=ON','-DHERMES_RELEASE_VERSION=250829098.0.17','-DHERMESVM_HEAP_HV_MODE=HEAP_HV_PREFER32','-DCMAKE_INTERPROCEDURAL_OPTIMIZATION=ON',"-DIMPORT_HOST_COMPILERS=$hermesImportPath","-DJSI_DIR=$hermesSource/API/jsi","-Dfbjni_DIR=$($hermesFbjni.Directory.FullName)",'-DCMAKE_NINJA_FORCE_RESPONSE_FILE=ON',"-DPython_EXECUTABLE=$PythonExecutable","-DHERMES_ENABLE_DEBUGGER=$hermesDebugger")
  Write-Host "Configuring Hermes $Variant $hermesAbi with HERMES_ALLOW_BOOST_CONTEXT=0"
  $hermesArgs=$hermesArgs | ForEach-Object { $_.Replace('\','/') }
  $hermesArgs += '-UCMAKE_USER_MAKE_RULES_OVERRIDE'
  $hermesArgs | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $hermesSource "configure-$Variant-$hermesAbi.args.json") -Encoding UTF8
  & $hermesCmake @hermesArgs *> (Join-Path $hermesSource "configure-$Variant-$hermesAbi.log")
  if ($LASTEXITCODE -ne 0) { throw "Hermes configure failed ($LASTEXITCODE): $Variant $hermesAbi (see source directory logs)." }
  & $hermesCmake --build $hermesBuild --target hermesvm --parallel $Jobs *> (Join-Path $hermesSource "build-$Variant-$hermesAbi.log")
  if ($LASTEXITCODE -ne 0) { throw "Hermes native build failed: $Variant $hermesAbi (see source directory logs)." }
  Write-Host "Built Hermes $Variant $hermesAbi"
}
} finally { Pop-Location }
Write-Host 'Package both variants with package-hermes-runtime.py after all eight builds have completed.'
