const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const signs = JSON.parse(fs.readFileSync(path.join(rootDir, '데이터', 'sample_signs.json'), 'utf8'));
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

console.log('=== VERIFYING 길눈 (Gilnun) PROTOTYPE & 5 SPECIFICATIONS ===\n');

let allGood = true;

// 1. Check 150 Signs Data, Images, Audios, i18n
console.log(`[CHECK 1] Validating ${signs.length} signs...`);
if (signs.length !== 150) {
  console.error(`  [FAIL] Expected 150 signs, got ${signs.length}`);
  allGood = false;
}

const expectedLangs = ['ko', 'en', 'zh', 'ja'];

signs.forEach((s) => {
  // Check image
  const imgPath = path.join(rootDir, s.imageUrl);
  if (!fs.existsSync(imgPath)) {
    console.error(`  [FAIL] Image missing for ${s.id}: ${s.imageUrl}`);
    allGood = false;
  } else {
    const size = fs.statSync(imgPath).size;
    if (size < 5000) {
      console.warn(`  [WARN] Image suspiciously small for ${s.id}: ${size} bytes`);
    }
  }

  // Check audio
  const audioPath = path.join(rootDir, 'audio', `${s.id}.mp3`);
  if (!fs.existsSync(audioPath)) {
    console.error(`  [FAIL] Audio missing for ${s.id}`);
    allGood = false;
  }

  // Check language texts
  expectedLangs.forEach(lang => {
    if (!s.summary[lang]) {
      console.error(`  [FAIL] Missing summary for lang ${lang} in ${s.id}`);
      allGood = false;
    }
    if (!s.description[lang]) {
      console.error(`  [FAIL] Missing description for lang ${lang} in ${s.id}`);
      allGood = false;
    }
    if (!s.visitTips[lang] || s.visitTips[lang].length === 0) {
      console.error(`  [FAIL] Missing visitTips for lang ${lang} in ${s.id}`);
      allGood = false;
    }
  });

  // Check index.html inclusion
  if (!indexHtml.includes(`"${s.id}"`)) {
    console.error(`  [FAIL] index.html missing sign ID: ${s.id}`);
    allGood = false;
  }
  if (!indexHtml.includes(`"images/${s.id}.jpg"`)) {
    console.error(`  [FAIL] index.html missing image path for: ${s.id}`);
    allGood = false;
  }
});
if (allGood) console.log('  [PASS] All 150 signs, images, and audios verified!');

// 2. Check Absence of Camera/Scanner in index.html
console.log('\n[CHECK 2] Validating Camera Deletion in index.html...');
if (indexHtml.includes('id="screen-scanner"') || indexHtml.includes('setupScanner') || indexHtml.includes('scanner-view')) {
  console.error('  [FAIL] index.html still contains scanner elements or functions!');
  allGood = false;
} else {
  console.log('  [PASS] Camera scanner completely removed from index.html');
}

// Check 5 bottom navigation tabs
if (indexHtml.includes('data-target="screen-study"') &&
    indexHtml.includes('data-target="screen-missions"') &&
    indexHtml.includes('data-target="screen-pokedex"') &&
    indexHtml.includes('data-target="screen-quiz"') &&
    indexHtml.includes('data-review-tab="true"') &&
    !indexHtml.includes('data-target="screen-scanner"')) {
  console.log('  [PASS] 5 bottom navigation tabs (Study, Mission, Pokedex, Quiz, Review List) verified!');
} else {
  console.error('  [FAIL] Bottom navigation tabs mismatch!');
  allGood = false;
}

// Check Script Syntax in index.html
const scriptMatch = indexHtml.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  try {
    new Function(scriptMatch[1]);
    console.log('  [PASS] index.html JavaScript parses without syntax errors');
  } catch (e) {
    console.error('  [FAIL] JavaScript syntax error in index.html:', e.message);
    allGood = false;
  }
}

// Check 1.5s Speed Catch Mode in index.html
if (indexHtml.includes('id="btn-mode-speed"') &&
    indexHtml.includes('id="speed-timer-bar"') &&
    indexHtml.includes('id="speed-blur-mask"') &&
    indexHtml.includes('runSpeedExposure')) {
  console.log('  [PASS] 1.5s Speed Catch mode (DOM & JS Engine) verified in index.html!');
} else {
  console.error('  [FAIL] 1.5s Speed Catch components missing from index.html!');
  allGood = false;
}

// 3. Check 5 Specification Documents for Camera Deletion & Speed Catch Consistency
console.log('\n[CHECK 3] Validating 5 Official Specification Documents...');
const specDir = path.join(rootDir, '정식명세서');
const specFiles = [
  'PRD_SRS_통합명세서.md',
  '구현_계획서.md',
  '소프트웨어_설계서.md',
  '요구사항_분석서.md',
  '화면설계서_UIUX.md'
];

specFiles.forEach(file => {
  const filePath = path.join(specDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`  [FAIL] Missing spec document: ${file}`);
    allGood = false;
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const matches = (content.match(/카메라|camera|ocr|scanner|ml kit/gi) || []).length;
  if (matches > 0) {
    console.error(`  [FAIL] ${file} contains ${matches} camera/OCR keywords!`);
    allGood = false;
  } else {
    console.log(`  [PASS] ${file}: 0 camera/OCR keywords found (Clean)`);
  }

  // Check 1.5s Speed Catch integration
  if (content.includes('스피드') || content.includes('Speed Catch') || content.includes('SPEED_CATCH')) {
    console.log(`  [PASS] ${file}: 1.5s Speed Catch mode documented!`);
  } else {
    console.error(`  [FAIL] ${file}: Missing 1.5s Speed Catch documentation!`);
    allGood = false;
  }
});

// 4. Check gitignore for secret
console.log('\n[CHECK 4] Checking secret protection...');
const gitignore = fs.readFileSync(path.join(rootDir, '.gitignore'), 'utf8');
if (!gitignore.includes('각종 api 및 아이디비번')) {
  console.error('  [FAIL] .gitignore missing API secrets directory!');
  allGood = false;
} else {
  console.log('  [PASS] API secrets are properly protected in .gitignore');
}

// 5. Check Galaxy / Android Exclusivity (Zero iOS/iPhone/Apple Mentions)
console.log('\n[CHECK 5] Validating Samsung Galaxy & Android Exclusivity...');
const iosKeywords = /\b(iphone|ios|apple)\b/i;

if (iosKeywords.test(indexHtml)) {
  console.error('  [FAIL] index.html still contains iOS/iPhone/Apple keywords!');
  allGood = false;
} else {
  console.log('  [PASS] index.html: 0 iOS/iPhone/Apple keywords found!');
}

specFiles.forEach(file => {
  const filePath = path.join(specDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  if (iosKeywords.test(content)) {
    console.error(`  [FAIL] ${file} contains iOS/iPhone/Apple keywords!`);
    allGood = false;
  } else {
    console.log(`  [PASS] ${file}: 0 iOS/iPhone/Apple keywords found!`);
  }
});

// Check Android Simulator Presets and One UI Navigation in index.html
if ((indexHtml.includes('large') || indexHtml.includes('s24ultra')) &&
    (indexHtml.includes('standard') || indexHtml.includes('s24')) &&
    (indexHtml.includes('compact') || indexHtml.includes('galaxyA')) &&
    indexHtml.includes('id="three-btn-nav"') &&
    indexHtml.includes('id="gesture-nav-bar"') &&
    indexHtml.includes('android-btn-back')) {
  console.log('  [PASS] Android Large/Standard/Compact responsive presets and One UI Navigation verified in index.html!');
} else {
  console.error('  [FAIL] Missing Android presets or One UI navigation elements in index.html!');
  allGood = false;
}

// Summary
if (allGood) {
  console.log('\n======================================================');
  console.log('>>> ALL VERIFICATION CHECKS (1ST & 2ND AUDIT) PASSED! <<<');
  console.log('======================================================\n');
} else {
  console.error('\n>>> SOME CHECKS FAILED! <<<\n');
  process.exit(1);
}

