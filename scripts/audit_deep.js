const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const jsonPath = path.join(rootDir, '데이터', 'sample_signs.json');
const signs = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

let errors = [];

// 1. Data Schema & Asset Integrity Check
signs.forEach((s, idx) => {
  if (!s.id || !s.nameKorean || !s.pronunciationRoman || !s.category || !s.imageUrl) {
    errors.push(`[Sign #${idx}] Missing basic field: ${s.id || idx}`);
  }
  if (!['restaurant', 'emergency', 'shopping', 'leisure'].includes(s.category)) {
    errors.push(`[Sign #${s.id}] Invalid category: ${s.category}`);
  }
  const imgPath = path.join(rootDir, s.imageUrl);
  if (!fs.existsSync(imgPath)) {
    errors.push(`[Sign #${s.id}] Image file not found: ${s.imageUrl}`);
  } else {
    const stat = fs.statSync(imgPath);
    if (stat.size < 1000) errors.push(`[Sign #${s.id}] Image file too small: ${stat.size} bytes`);
  }
  const audioFile = path.join(rootDir, 'audio', s.id + '.mp3');
  if (!fs.existsSync(audioFile)) {
    errors.push(`[Sign #${s.id}] Audio file not found: ${audioFile}`);
  } else {
    const stat = fs.statSync(audioFile);
    if (stat.size < 1000) errors.push(`[Sign #${s.id}] Audio file too small: ${stat.size} bytes`);
  }
  ['ko', 'en', 'zh', 'ja'].forEach(lang => {
    if (!s.summary?.[lang] || typeof s.summary[lang] !== 'string') errors.push(`[Sign #${s.id}] Missing summary.${lang}`);
    if (!s.description?.[lang] || typeof s.description[lang] !== 'string') errors.push(`[Sign #${s.id}] Missing description.${lang}`);
    if (!Array.isArray(s.visitTips?.[lang]) || s.visitTips[lang].length === 0) errors.push(`[Sign #${s.id}] Missing visitTips.${lang}`);
  });
});

console.log('--- DATA AUDIT RESULT ---');
console.log('Total signs checked:', signs.length);
console.log('Errors found:', errors.length);
if (errors.length > 0) {
  console.log(errors);
} else {
  console.log('SUCCESS: All 50 signs strictly follow the schema, and all 50 images & 50 audios exist with healthy file sizes.');
}

// 2. index.html DOM & Event Handler Audit
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const requiredIds = [
  'screen-study',
  'screen-pokedex',
  'screen-quiz',
  'tinder-card',
  'card-front',
  'card-back',
  'card-sign-img',
  'card-kr-name',
  'card-pronounce',
  'btn-undo',
  'btn-nope',
  'btn-audio-front',
  'btn-like',
  'chip-all',
  'chip-restaurant',
  'chip-emergency',
  'chip-shopping',
  'chip-leisure',
  'chip-review',
  'pokedex-grid',
  'pokedex-stat-ratio',
  'pokedex-bar-fill',
  'pokedex-modal',
  'btn-close-modal',
  'btn-mode-standard',
  'btn-mode-speed',
  'quiz-target-img',
  'quiz-options-container',
  'speed-blur-mask',
  'speed-timer-bar',
  'btn-speed-reveal'
];

let missingIds = [];
requiredIds.forEach(id => {
  if (!html.includes(`id="${id}"`)) {
    missingIds.push(id);
  }
});

console.log('\n--- DOM ELEMENT AUDIT RESULT ---');
console.log('Required IDs checked:', requiredIds.length);
console.log('Missing IDs:', missingIds.length);
if (missingIds.length > 0) {
  console.log('Missing IDs list:', missingIds);
} else {
  console.log('SUCCESS: All required UI DOM element IDs exist in index.html.');
}

// 3. Audio & Image format check
let imageFormatStats = { jpg: 0, png: 0, webp: 0, other: 0, totalSizeKB: 0 };
signs.forEach(s => {
  const p = path.join(rootDir, s.imageUrl);
  const ext = path.extname(p).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') imageFormatStats.jpg++;
  else if (ext === '.png') imageFormatStats.png++;
  else if (ext === '.webp') imageFormatStats.webp++;
  else imageFormatStats.other++;

  if (fs.existsSync(p)) {
    imageFormatStats.totalSizeKB += Math.round(fs.statSync(p).size / 1024);
  }
});

let audioStats = { totalSizeKB: 0, count: 0 };
signs.forEach(s => {
  const p = path.join(rootDir, 'audio', s.id + '.mp3');
  if (fs.existsSync(p)) {
    audioStats.count++;
    audioStats.totalSizeKB += Math.round(fs.statSync(p).size / 1024);
  }
});

console.log('\n--- ASSET STATS FOR APP BUNDLE ---');
console.log('Images:', imageFormatStats);
console.log('Audio:', audioStats);
console.log(`Estimated total asset bundle size: ${((imageFormatStats.totalSizeKB + audioStats.totalSizeKB) / 1024).toFixed(2)} MB`);
