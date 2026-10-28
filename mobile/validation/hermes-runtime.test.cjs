const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { verifyRuntime, verifyApkRuntime, abis } = require('../scripts/verify-hermes-runtime.cjs');
const { gradleBlock } = require('../plugins/withHermesSerialExecutor.cjs');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gilnun-hermes-guard-'));
  t.after(() => {
    assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
    assert.match(path.basename(root), /^gilnun-hermes-guard-/);
    fs.rmSync(root, { recursive: true, force: true });
  });
  const runtime = path.join(root, 'vendor/hermes');
  fs.mkdirSync(runtime, { recursive: true });
  const upstreamVersion = '250829098.0.17';
  const manifest = {
    schemaVersion: 1, upstreamVersion, hermesCompilerVersion: upstreamVersion,
    reactNativeVersion: '0.86.3', mavenGroup: 'com.gilnun.hermes',
    mavenVersion: upstreamVersion + '-gilnun-serial-0123456789ab',
    cmake: { HERMES_ALLOW_BOOST_CONTEXT: '0' }, jsiHeaders: {}, variants: {},
  };
  for (const [name, version] of [['react-native', '0.86.3'], ['hermes-compiler', upstreamVersion]]) {
    const directory = path.join(root, 'node_modules', name);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, 'package.json'), JSON.stringify({ version }));
  }
  const headers = path.join(root, 'node_modules/react-native/ReactCommon/jsi/jsi');
  fs.mkdirSync(headers, { recursive: true });
  for (const name of ['jsi.h', 'jsi-inl.h', 'instrumentation.h', 'hermes-interfaces.h']) {
    const bytes = Buffer.from('fixture ' + name);
    fs.writeFileSync(path.join(headers, name), bytes);
    manifest.jsiHeaders[name] = crypto.createHash('sha256').update(bytes).digest('hex');
  }
  for (const variant of ['debug', 'release']) {
    const bytes = Buffer.from('fixture ' + variant);
    fs.writeFileSync(path.join(runtime, variant + '.aar'), bytes);
    manifest.variants[variant] = {
      aar: variant + '.aar', sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
      libraries: Object.fromEntries(abis.map(abi => [abi, { boostContextSymbolsAbsent: true, serialExecutorPresent: true }])),
    };
  }
  const save = () => fs.writeFileSync(path.join(runtime, 'runtime-manifest.json'), JSON.stringify(manifest));
  save();
  return { root, runtime, manifest, save };
}

test('Hermes guard accepts both complete verified variants', t => {
  const f = fixture(t);
  assert.equal(verifyRuntime(f.root).manifest.upstreamVersion, '250829098.0.17');
});
test('Hermes guard rejects a changed AAR', t => {
  const f = fixture(t);
  fs.appendFileSync(path.join(f.runtime, 'release.aar'), 'changed');
  assert.throws(() => verifyRuntime(f.root), /integrity mismatch/);
});
test('Hermes guard rejects a missing architecture', t => {
  const f = fixture(t);
  delete f.manifest.variants.debug.libraries.x86;
  f.save();
  assert.throws(() => verifyRuntime(f.root), /Incomplete Hermes debug ABIs/);
});
test('Hermes guard requires review after a compiler upgrade', t => {
  const f = fixture(t);
  fs.writeFileSync(path.join(f.root, 'node_modules/hermes-compiler/package.json'), JSON.stringify({ version: '260318099.0.4' }));
  assert.throws(() => verifyRuntime(f.root), /before upgrading hermes-compiler/);
});
test('Hermes guard rejects changed JSI headers even at the same package version', t => {
  const f = fixture(t);
  fs.appendFileSync(path.join(f.root, 'node_modules/react-native/ReactCommon/jsi/jsi/jsi.h'), 'changed');
  assert.throws(() => verifyRuntime(f.root), /JSI header changed: jsi.h/);
});
test('Hermes guard rejects Boost.Context and unverified native binaries', t => {
  const f = fixture(t);
  f.manifest.cmake.HERMES_ALLOW_BOOST_CONTEXT = '1'; f.save();
  assert.throws(() => verifyRuntime(f.root), /serial StackExecutor/);
  f.manifest.cmake.HERMES_ALLOW_BOOST_CONTEXT = '0';
  f.manifest.variants.release.libraries.x86.serialExecutorPresent = false; f.save();
  assert.throws(() => verifyRuntime(f.root), /Unverified Hermes/);
});
test('Hermes override uses exclusive local Maven and guards direct native builds', () => {
  const block = gradleBlock('250829098.0.17-gilnun-serial-0123456789ab');
  assert.match(block, /exclusiveContent/);
  assert.match(block, /com\.gilnun\.hermes:hermes-android:250829098\.0\.17-gilnun-serial-0123456789ab/);
  assert.match(block, /GradleException/);
  assert.doesNotMatch(block, /gwpAsanMode|hermesEnabled=false/);
});

function nativeArchive(f, included = abis, stale = false) {
  for (const abi of included) {
    const bytes = Buffer.from('verified native ' + abi);
    const directory = path.join(f.root, 'lib', abi);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, 'libhermesvm.so'), stale ? Buffer.from('old engine') : bytes);
    f.manifest.variants.release.libraries[abi].sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  }
  f.save();
  // The verifier uses libarchive to read entries; a tiny tar fixture exercises
  // extraction/hash guards without a compiler, SDK, signing key or real APK.
  const archive = path.join(f.root, 'native-fixture.tar');
  execFileSync('tar', ['-cf', archive, '-C', f.root, 'lib'], { windowsHide: true });
  return archive;
}
test('APK native guard verifies all four library hashes', t => {
  const f = fixture(t), archive = nativeArchive(f);
  assert.deepEqual(Object.keys(verifyApkRuntime(f.root, archive).libraries), abis);
});
test('APK native guard rejects a stale engine even with matching app sources', t => {
  const f = fixture(t), archive = nativeArchive(f, abis, true);
  assert.throws(() => verifyApkRuntime(f.root, archive), /stale\/unexpected Hermes/);
});
test('APK native guard rejects an incomplete distributable but permits an explicit emulator candidate', t => {
  const f = fixture(t), archive = nativeArchive(f, ['x86_64']);
  assert.throws(() => verifyApkRuntime(f.root, archive), /all four Hermes ABIs/);
  assert.deepEqual(Object.keys(verifyApkRuntime(f.root, archive, 'release', false).libraries), ['x86_64']);
});
