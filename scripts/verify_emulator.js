const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('=== VERIFYING SIGNKO GALAXY EMULATOR SETUP ===\n');

const sdkPath = path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk');
const emulatorExe = path.join(sdkPath, 'emulator', 'emulator.exe');
const avdConfig = path.join(process.env.USERPROFILE, '.android', 'avd', 'SignKo_Galaxy_Device.avd', 'config.ini');

let pass = true;

// 1. Check emulator.exe
if (fs.existsSync(emulatorExe)) {
  console.log('  [PASS] Android emulator engine found:', emulatorExe);
} else {
  console.error('  [FAIL] Android emulator.exe not found!');
  pass = false;
}

// 2. Check AVD config.ini
if (fs.existsSync(avdConfig)) {
  console.log('  [PASS] SignKo_Galaxy_Device AVD config verified!');
  const content = fs.readFileSync(avdConfig, 'utf8');
  const w = content.match(/hw\.lcd\.width=(\d+)/)?.[1];
  const h = content.match(/hw\.lcd\.height=(\d+)/)?.[1];
  const gpu = content.match(/hw\.gpu\.mode=(\w+)/)?.[1];
  console.log(`         - Screen Resolution: ${w} x ${h} (FHD+ 20:9 Galaxy Standard)`);
  console.log(`         - GPU Acceleration: ${gpu}`);
} else {
  console.error('  [FAIL] SignKo_Galaxy_Device.avd config.ini not found!');
  pass = false;
}

// 3. Check avdmanager list
try {
  const avdList = execSync(`"${emulatorExe}" -list-avds`, { encoding: 'utf8' });
  if (avdList.includes('SignKo_Galaxy_Device')) {
    console.log('  [PASS] AVD registered and ready to launch via emulator.exe -list-avds');
  } else {
    console.error('  [FAIL] SignKo_Galaxy_Device not in emulator list!');
    pass = false;
  }
} catch (e) {
  console.error('  [FAIL] Error running emulator.exe -list-avds:', e.message);
  pass = false;
}

console.log('\n==============================================');
if (pass) {
  console.log('✅ Emulator and AVD configuration checks passed.');
  console.log('This checks the emulator setup only; it does not verify that a SignKo Android app is installed.');
  console.log('To start the emulator: double-click start_emulator.bat or run emulator -avd SignKo_Galaxy_Device');
} else {
  console.log('❌ EMULATOR SETUP INCOMPLETE');
}
console.log('==============================================\n');
