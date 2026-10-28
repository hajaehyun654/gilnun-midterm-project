const { withProjectBuildGradle, withGradleProperties } = require('expo/config-plugins');
const { verifyRuntime } = require('../scripts/verify-hermes-runtime.cjs');
const marker = '// @generated gilnun-hermes-serial-executor';

function gradleBlock(version) {
  return `${marker}
// Same Hermes/compiler release; StackExecutor uses the upstream pthread fallback.
allprojects {
  // Also stop direct Android Studio builds after a dependency upgrade.
  def runtimeManifest = new groovy.json.JsonSlurper().parse(rootProject.file('../vendor/hermes/runtime-manifest.json'))
  ['react-native': runtimeManifest.reactNativeVersion, 'hermes-compiler': runtimeManifest.hermesCompilerVersion].each { name, expected ->
    def installed = new groovy.json.JsonSlurper().parse(rootProject.file('../node_modules/' + name + '/package.json')).version
    if (installed != expected) throw new GradleException('Review QA-048 Hermes override before upgrading ' + name)
  }
  repositories {
    exclusiveContent {
      forRepository { maven { url(rootProject.file('../vendor/hermes/maven')) } }
      filter { includeGroup('com.gilnun.hermes') }
    }
  }
  configurations.configureEach {
    resolutionStrategy.eachDependency { details ->
      if (details.requested.name == 'hermes-android' &&
          details.requested.group in ['com.facebook.react', 'com.facebook.hermes']) {
        details.useTarget('com.gilnun.hermes:hermes-android:${version}')
        details.because('QA-048: retain Hermes with HERMES_ALLOW_BOOST_CONTEXT=0')
      }
    }
  }
}
// @end gilnun-hermes-serial-executor
`;
}

module.exports = function withHermesSerialExecutor(config) {
  config = withGradleProperties(config, mod => {
    const property = mod.modResults.find(p => p.type === 'property' && p.key === 'hermesEnabled');
    if (property) property.value = 'true';
    else mod.modResults.push({ type: 'property', key: 'hermesEnabled', value: 'true' });
    return mod;
  });
  return withProjectBuildGradle(config, mod => {
    const { manifest } = verifyRuntime(mod.modRequest.projectRoot);
    const block = gradleBlock(manifest.mavenVersion);
    const prior = /\/\/ @generated gilnun-hermes-serial-executor[\s\S]*?\/\/ @end gilnun-hermes-serial-executor\r?\n?/g;
    mod.modResults.contents = mod.modResults.contents.replace(prior, '').trimEnd() + '\n\n' + block;
    return mod;
  });
};
module.exports.verifyRuntime = verifyRuntime;
module.exports.gradleBlock = gradleBlock;
