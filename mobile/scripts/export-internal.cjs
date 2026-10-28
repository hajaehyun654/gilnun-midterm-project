// Package an existing local release APK. Never installs, publishes or signs it.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { verifyApkRuntime } = require('./verify-hermes-runtime.cjs');
const app = path.resolve(__dirname, '..');
const root = path.dirname(app);
const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  if (i < 0) return fallback;
  if (!process.argv[i + 1] || process.argv[i + 1].startsWith('--')) throw new Error(`Missing ${name}`);
  return path.resolve(process.argv[i + 1]);
};
const read = file => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const json = file => JSON.parse(read(file));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const execute = (command, args) => execFileSync(command, args, { cwd: root, encoding: 'utf8', timeout: 60000, windowsHide: true }).trim();
const assert = (condition, message) => { if (!condition) throw new Error(message); };
try {
  const build = arg('--build-root', /[^\x00-\x7F]/.test(app) ? path.resolve(root, '../gilnun-native-build') : app);
  if (build !== app) assert(json(path.join(build, '.gilnun-build.json')).source === app, 'Build copy belongs to another source.');
  const config = json(path.join(app, 'app.json')).expo;
  assert(JSON.stringify(config) === JSON.stringify(json(path.join(build, 'app.json')).expo), 'Build configuration is stale.');
  const apkPath = path.join(build, 'android/app/build/outputs/apk/release/app-release.apk');
  const apkStat = fs.statSync(apkPath);
  for (const file of ['icon.png', 'android-icon-foreground.png', 'android-icon-background.png', 'android-icon-monochrome.png']) {
    const relative = 'assets/' + file;
    assert(sha(fs.readFileSync(path.join(app, relative))) === sha(fs.readFileSync(path.join(build, relative))), `Build icon is stale: ${file}`);
    assert(fs.statSync(path.join(build, relative)).mtimeMs <= apkStat.mtimeMs, 'Rebuild APK after updating icons.');
  }
  const map = json(path.join(build, 'android/app/build/intermediates/sourcemaps/react/release/index.android.bundle.packager.map'));
  let sourceCount = 0;
  map.sources.forEach((source, index) => {
    const normalized = source.replaceAll('\\', '/');
    const match = normalized.match(/(?:^|\/)src\/(.+\.[cm]?[jt]sx?)$/);
    if (!match || normalized.includes('/node_modules/')) return;
    const original = path.resolve(app, 'src', match[1]);
    assert(original.startsWith(path.join(app, 'src') + path.sep), 'Invalid source map path.');
    assert(map.sourcesContent[index]?.trim() === read(original).trim(), `APK source is stale: ${match[1]}`);
    sourceCount++;
  });
  assert(sourceCount > 0, 'No application sources found in APK source map.');
  const sdk = arg('--sdk-root', process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || path.join(process.env.LOCALAPPDATA || '', 'Android/Sdk'));
  const toolsRoot = path.join(sdk, 'build-tools');
  const version = fs.readdirSync(toolsRoot).filter(v => /^\d+\.\d+\.\d+$/.test(v)).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))[0];
  assert(version, 'Android SDK build-tools are required.');
  const badging = execute(path.join(toolsRoot, version, 'aapt.exe'), ['dump', 'badging', apkPath]);
  const manifestTree = execute(path.join(toolsRoot, version, 'aapt.exe'), ['dump', 'xmltree', apkPath, 'AndroidManifest.xml']);
  assert(!manifestTree.includes('gwpAsanMode'), 'Internal APK must keep the platform default GWP-ASan policy; do not export a stress/disabled-protection build.');
  const nativeRuntime = verifyApkRuntime(app, apkPath);
  const metadata = badging.match(/package: name='([^']+)' versionCode='([^']+)' versionName='([^']+)'/);
  assert(metadata && metadata[1] === config.android.package && metadata[2] === String(config.android.versionCode) && metadata[3] === config.version, 'APK identity differs from app.json.');
  assert(badging.includes(`application-label:'${config.name}'`), 'APK app name differs from app.json.');
  assert(!badging.includes('application-debuggable'), 'Expected a non-debuggable release build.');
  const permissions = [...badging.matchAll(/uses-permission(?:-sdk-\d+)?: name='([^']+)'/g)].map(match => match[1]);
  assert(!permissions.includes('android.permission.RECORD_AUDIO'), 'Unexpected microphone permission.');
  const java = process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin/java.exe') : 'java';
  const certificate = execute(java, ['-jar', path.join(toolsRoot, version, 'lib/apksigner.jar'), 'verify', '--print-certs', apkPath]);
  const bytes = fs.readFileSync(apkPath);
  const digest = sha(bytes);
  const rights = json(path.join(root, '데이터/image_rights.json'));
  const unresolvedImages = rights.filter(row => row.status !== 'approved').length;
  const report = {
    kind: 'internal-local-apk', publicReleaseReady: false,
    generatedAt: new Date().toISOString(), apkBuiltAt: apkStat.mtime.toISOString(),
    sourceCommit: execute('git', ['rev-parse', 'HEAD']),
    sourceWorkingTreeDirty: execute('git', ['status', '--porcelain']).length > 0,
    app: { name: config.name, package: metadata[1], version: metadata[3], versionCode: Number(metadata[2]),
      minSdk: Number(badging.match(/^sdkVersion:'(\d+)'/m)?.[1]),
      targetSdk: Number(badging.match(/^targetSdkVersion:'(\d+)'/m)?.[1]),
      nativeAbis: [...(badging.match(/^native-code: (.+)$/m)?.[1] || '').matchAll(/'([^']+)'/g)].map(match => match[1]),
      debuggable: false },
    apk: { file: `gilnun-${config.version}-internal.apk`, bytes: bytes.length, sha256: digest },
    sourceMapMatchingFiles: sourceCount, nativeRuntime, permissions, certificate,
    unresolvedImages, runtimeAcceptance: 'This export validates the artifact only. Manual device checks and their limits are recorded separately.',
    publicReleaseRemaining: ['Image and audio distribution rights', 'Production signing and target-store artifact', 'Dependency security and least-privilege permission review', 'Galaxy runtime/accessibility/offline acceptance'],
  };
  const output = path.join(app, 'dist/internal', `${config.version}-${Date.now()}-${digest.slice(0, 8)}`);
  fs.mkdirSync(output, { recursive: true });
  fs.copyFileSync(apkPath, path.join(output, report.apk.file));
  fs.writeFileSync(path.join(output, 'artifact.json'), JSON.stringify(report, null, 2) + '\n');
  fs.writeFileSync(path.join(output, 'SHA256SUMS.txt'), `${digest}  ${report.apk.file}\n`);
  fs.writeFileSync(path.join(output, 'INSTALL.txt'), 'Gilnun internal local APK. Public release not approved.\nAndroid 7.0/API 24 or later. Metro is not required.\nInstall with Android Studio/adb install -r <apk>, or open the APK on a device.\nA signing conflict requires the matching key; uninstalling deletes local progress.\nUser data: Android Settings > Apps > Gilnun > Storage > Clear data.\nNo device installation or runtime acceptance was performed by this export.\n');
  console.log(JSON.stringify({ output, ...report }, null, 2));
} catch (error) { console.error(`[artifact] ${error.message}`); process.exitCode = 1; }
