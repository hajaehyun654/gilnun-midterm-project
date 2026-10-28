const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const abis = ['arm64-v8a', 'armeabi-v7a', 'x86', 'x86_64'];
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const assert = (ok, message) => { if (!ok) throw new Error(message); };

function verifyRuntime(projectRoot) {
  const root = path.join(projectRoot, 'vendor/hermes');
  const bytes = fs.readFileSync(path.join(root, 'runtime-manifest.json'));
  const manifest = JSON.parse(bytes);
  assert(manifest.schemaVersion === 1, 'Unsupported Hermes manifest schema');
  assert(manifest.cmake.HERMES_ALLOW_BOOST_CONTEXT === '0', 'Hermes must use the serial StackExecutor');
  assert(manifest.mavenGroup === 'com.gilnun.hermes', 'Unexpected Hermes override group');
  assert(manifest.mavenVersion.startsWith(manifest.upstreamVersion + '-gilnun-serial-') && /-[a-f0-9]{12}$/.test(manifest.mavenVersion), 'Hermes Maven version must identify its AAR contents');
  assert(manifest.hermesCompilerVersion === manifest.upstreamVersion, 'Hermes runtime/compiler versions differ');
  for (const [name, expected] of [['react-native', manifest.reactNativeVersion], ['hermes-compiler', manifest.hermesCompilerVersion]]) {
    const installed = JSON.parse(fs.readFileSync(path.join(projectRoot, 'node_modules', name, 'package.json'), 'utf8')).version;
    assert(installed === expected, `Review QA-048 native override before upgrading ${name}: ${installed} != ${expected}`);
  }
  for (const header of ['jsi.h', 'jsi-inl.h', 'instrumentation.h', 'hermes-interfaces.h']) {
    const installed = fs.readFileSync(path.join(projectRoot, 'node_modules/react-native/ReactCommon/jsi/jsi', header));
    assert(manifest.jsiHeaders?.[header] === sha(installed), `Hermes/React Native JSI header changed: ${header}`);
  }
  for (const variantName of ['debug', 'release']) {
    const variant = manifest.variants[variantName];
    assert(variant && JSON.stringify(Object.keys(variant.libraries).sort()) === JSON.stringify(abis), `Incomplete Hermes ${variantName} ABIs`);
    assert(sha(fs.readFileSync(path.join(root, variant.aar))) === variant.sha256, `Hermes ${variantName} AAR integrity mismatch`);
    for (const library of Object.values(variant.libraries)) {
      assert(library.boostContextSymbolsAbsent && library.serialExecutorPresent, 'Unverified Hermes StackExecutor binary');
    }
  }
  return { manifest, manifestSha256: sha(bytes) };
}

function verifyApkRuntime(projectRoot, apkPath, variantName = 'release', requireAllAbis = true) {
  assert(['release', 'debug'].includes(variantName), 'Invalid Hermes variant');
  const { manifest, manifestSha256 } = verifyRuntime(projectRoot);
  const entries = execFileSync('tar', ['-tf', apkPath], { encoding: 'utf8', windowsHide: true, maxBuffer: 8 * 1024 * 1024 });
  const actualAbis = [...entries.matchAll(/^lib\/([^/]+)\/libhermesvm\.so\r?$/gm)].map(match => match[1]).sort();
  assert(actualAbis.length > 0 && actualAbis.every(abi => abis.includes(abi)), 'APK has no supported Hermes runtime');
  if (requireAllAbis) assert(JSON.stringify(actualAbis) === JSON.stringify(abis), 'APK does not contain all four Hermes ABIs');
  const libraries = {};
  for (const abi of actualAbis) {
    const bytes = execFileSync('tar', ['-xOf', apkPath, `lib/${abi}/libhermesvm.so`], { windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
    const actual = sha(bytes), expected = manifest.variants[variantName].libraries[abi].sha256;
    assert(actual === expected, `APK contains stale/unexpected Hermes ${abi}: ${actual} != ${expected}`);
    libraries[abi] = actual;
  }
  return { engine: 'Hermes', upstreamVersion: manifest.upstreamVersion, mavenVersion: manifest.mavenVersion, stackExecutor: 'SerialExecutor', manifestSha256, variant: variantName, libraries };
}

module.exports = { verifyRuntime, verifyApkRuntime, abis };
if (require.main === module) {
  try {
    const projectRoot = path.resolve(__dirname, '..'), args = process.argv.slice(2), apkIndex = args.indexOf('--apk');
    if (apkIndex >= 0) {
      assert(args[apkIndex + 1], 'Missing --apk path');
      const variantIndex = args.indexOf('--variant');
      console.log(JSON.stringify(verifyApkRuntime(projectRoot, path.resolve(args[apkIndex + 1]), variantIndex < 0 ? 'release' : args[variantIndex + 1], !args.includes('--allow-single-abi')), null, 2));
    } else {
      const { manifest, manifestSha256 } = verifyRuntime(projectRoot);
      console.log(JSON.stringify({ engine: 'Hermes', upstreamVersion: manifest.upstreamVersion, stackExecutor: 'SerialExecutor', variants: Object.keys(manifest.variants), manifestSha256 }, null, 2));
    }
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
