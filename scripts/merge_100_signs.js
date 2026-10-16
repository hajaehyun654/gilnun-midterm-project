const fs = require('fs');
const path = require('path');
const { NEW_50_SIGNS } = require('./new_50_signs_data');

throw new Error('Deprecated: this historical utility rebuilds the dataset to 100 signs. Use the validated 150-sign workflow instead.');

const rootDir = path.join(__dirname, '..');
const samplePath = path.join(rootDir, '데이터', 'sample_signs.json');
const indexHtmlPath = path.join(rootDir, 'index.html');

// 1. Read existing signs
const existingSigns = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
console.log('Existing signs count:', existingSigns.length);

// 2. Filter out any that might already have been added (idempotency)
const existingIds = new Set(existingSigns.map(s => s.id));
const signsToAdd = NEW_50_SIGNS.filter(s => !existingIds.has(s.id));

console.log('Signs to append:', signsToAdd.length);

// Strip internal properties like searchQuery before saving
const cleanedNewSigns = signsToAdd.map(s => {
  const { searchQuery, ...rest } = s;
  return rest;
});

const all100Signs = [...existingSigns, ...cleanedNewSigns];
console.log('Total 100 signs count:', all100Signs.length);

// Save updated sample_signs.json
fs.writeFileSync(samplePath, JSON.stringify(all100Signs, null, 2), 'utf8');
console.log('Saved sample_signs.json!');

// 3. Update index.html
let html = fs.readFileSync(indexHtmlPath, 'utf8');

// Replace inline SIGNS_DATA
const signsDataRegex = /const\s+SIGNS_DATA\s*=\s*\[[\s\S]*?\n\s*\];/;
const replacement = `const SIGNS_DATA = ${JSON.stringify(all100Signs, null, 2)};`;

if (signsDataRegex.test(html)) {
  html = html.replace(signsDataRegex, replacement);
  console.log('Replaced SIGNS_DATA in index.html!');
} else {
  console.error('Failed to locate SIGNS_DATA regex match in index.html!');
  process.exit(1);
}

// Update text references to count (e.g. 50 -> 100)
// In pokedex or labels if any
html = html.replace(/총\s*50개\s*간판/g, '총 100개 간판');
html = html.replace(/50종\s*실물\s*간판/g, '100종 실물 간판');
html = html.replace(/\/ 50/g, '/ 100');

fs.writeFileSync(indexHtmlPath, html, 'utf8');
console.log('Successfully updated index.html with all 100 signs!');
