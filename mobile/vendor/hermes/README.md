# Hermes native runtime (QA-048)

The app keeps Hermes V1 `250829098.0.17` and the matching `hermes-compiler`.
React Native remains `0.86.3`. This is a local source build, not a new upstream
Hermes release or the unverified context assembly backport in PR #2229.

The only runtime configuration change is `HERMES_ALLOW_BOOST_CONTEXT=0`.
Upstream `StackExecutor.cpp` then uses its pthread `SerialExecutor` fallback
instead of switching to a Boost.Context fiber stack. The app keeps Android's
default GWP-ASan policy. The always-enabled GWP-ASan APK is a separate test
artifact and must not be distributed by `artifact:internal`.

## Rebuild on Windows

Install Android NDK `27.1.12297006`, CMake `3.31.6`, JDK 17 and Python. Prepare
the marked ASCII native app build copy with the normal Android build workflow
first; it supplies the pinned Hermes compiler and fbjni prefab dependencies.
Packaging also requires the original `hermes-android` release/debug AARs,
Gradle module metadata and POM in the specified Gradle cache. Preserve these
upstream inputs when archiving the build environment; the checked-in custom
AARs allow normal app builds without rebuilding the engine.
From `mobile/`, run both native variants (replace paths for your machine):

```powershell
& ./scripts/build-hermes-runtime.ps1 -PythonExecutable C:/path/to/python.exe -SdkRoot C:/path/to/Android/Sdk -Variant release
& ./scripts/build-hermes-runtime.ps1 -PythonExecutable C:/path/to/python.exe -SdkRoot C:/path/to/Android/Sdk -Variant debug
& C:/path/to/python.exe ./scripts/package-hermes-runtime.py --source-root C:/003/gilnun-hermes-source --sdk-root C:/path/to/Android/Sdk --gradle-cache C:/Users/your-name/.gradle/caches
npm run hermes:verify
```

Both variants must finish for `arm64-v8a`, `armeabi-v7a`, `x86`, and `x86_64`.
Two parallel compiler jobs are the default to limit Windows memory pressure.
Keep the unstripped libraries in the source build directories for diagnostics.
The app includes stripped libraries; build IDs and SHA-256 values are recorded
in `runtime-manifest.json`. CMake runs from the ASCII source directory because
compiler detection fails under a Korean Windows working-directory path.

The packager checks the official source archive and cached upstream AAR hashes,
retains the upstream AAR Java classes, public headers and dependency metadata,
and replaces the JNI and prefab libraries together. The local Maven version
contains a digest of both AARs to prevent reuse of a cached earlier candidate.
`plugins/withHermesSerialExecutor.cjs` regenerates the Gradle override during
Expo prebuild. Do not edit generated Android files to maintain this change.

`npm run hermes:verify -- --apk path/to/app-release.apk` also checks all four
packaged native library hashes. `npm run artifact:internal` requires that check
as well as the existing application source-map checks. Dependency upgrades
require reviewing and rebuilding this override; prebuild and direct Gradle
builds stop when the RN/compiler versions no longer match.

## Source and limits

- Source tag: `hermes-v250829098.0.17` in [facebook/hermes](https://github.com/facebook/hermes/tree/hermes-v250829098.0.17).
- Source archive SHA-256: `37e91915c67ce0c457f69b2de00fcaf28fcf755ab7de6e4f33f1d6ee9efcffed`.
- Upstream issue: [#2225](https://github.com/facebook/hermes/issues/2225).
- `LICENSE` is copied from that source tag. Existing upstream AAR notices and
  metadata are retained. No Hermes source or assembly files are patched.
- Compiler work uses a helper thread rather than a fiber. Performance must be
  measured on target devices; building ARM binaries does not establish real
  Galaxy/ARM64 runtime acceptance. Test results belong in the QA-048 report.

Retire this override only after a compatible upstream runtime passes the same
restart/audio/swipe checks. Removing the plugin alone restores the old engine
and can reintroduce QA-048.
