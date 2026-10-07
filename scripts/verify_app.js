const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const signs = JSON.parse(fs.readFileSync(path.join(rootDir, '데이터', 'sample_signs.json'), 'utf8'));
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

console.log('=== VERIFYING SIGNKO (간판콕) APP ===\n');

let allGood = true;

console.log(`Checking ${signs.length} signs...`);
if (signs.length !== 15) {
  console.error(`Expected 15 signs, got ${signs.length}`);
  allGood = false;
}

const expectedLangs = ['ko', 'en', 'ch', 'ja'];

signs.forEach((s, idx) => {
  // Check image
  const imgPath = path.join(rootDir, s.imageUrl);
  if (!fs.existsSync(imgPath)) {
    console.error(`[FAIL] Image missing for ${s.id}: ${s.imageUrl}`);
    allGood = false;
  } else {
    const size = fs.statSync(imgPath).size;
    if (size < 5000) {
      console.warn(`[WARN] Image suspiciously small for ${s.id}: ${size} bytes`);
    }
  }

  // Check audio
  const audioPath = path.join(rootDir, 'audio', `${s.id}.mp3`);
  if (!fs.existsSync(audioPath)) {
    console.error(`[FAIL] Audio missing for ${s.id}`);
    allGood = false;
  }

  // Check language texts
  expectedLangs.forEach(lang => {
    if (!s.summary[lang]) {
      console.error(`[FAIL] Missing summary for lang ${lang} in ${s.id}`);
      allGood = false;
    }
    if (!s.description[lang]) {
      console.error(`[FAIL] Missing description for lang ${lang} in ${s.id}`);
      allGood = false;
    }
    if (!s.visitTips[lang] || s.visitTips[lang].length === 0) {
      console.error(`[FAIL] Missing visitTips for lang ${lang} in ${s.id}`);
      allGood = false;
    }
  });

  // Check index.html inclusion
  if (!indexHtml.includes(`"${s.id}"`)) {
    console.error(`[FAIL] index.html missing sign ID: ${s.id}`);
    allGood = false;
  }
  if (!indexHtml.includes(`"images/${s.id}.jpg"`)) {
    console.error(`[FAIL] index.html missing image path for: ${s.id}`);
    allGood = false;
  }
});

// Check gitignore for secret
const gitignore = fs.readFileSync(path.join(rootDir, '.gitignore'), 'utf8');
if (!gitignore.includes('각종 api 및 아이디비번')) {
  console.error('[FAIL] .gitignore missing API secrets directory!');
  allGood = false;
} else {
  console.log('[PASS] API secrets are properly protected in .gitignore');
}

if (allGood) {
  console.log('\n>>> ALL 15 SIGNS, IMAGES, AUDIOS, AND SPECS FULLY VERIFIED SUCCESS! <<<');
} else {
  console.error('\n>>> SOME CHECKS FAILED! <<<');
}
