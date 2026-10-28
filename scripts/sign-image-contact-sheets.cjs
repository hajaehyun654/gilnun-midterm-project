// Review-only thumbnails, never app assets. Optional absolute sharp module path.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(process.argv[2] || 'sharp');
const root = path.resolve(__dirname, '..');
const production = path.join(root, '디자인/간판_전체교체_2026-10-22');
const manifest = JSON.parse(fs.readFileSync(path.join(production, 'manifest.json'), 'utf8'));
const mode = process.argv[3] || 'original';
const items = manifest.items.filter(row => mode === 'original' || row.generatedPath);
const target = path.join(production, 'review-sheets', mode);
fs.mkdirSync(target, { recursive: true });
(async () => {
  for (let start = 0; start < items.length; start += 12) {
    const batch = items.slice(start, start + 12), overlays = [];
    for (let i = 0; i < batch.length; i++) {
      const row = batch[i], left = (i % 4) * 400, top = Math.floor(i / 4) * 320;
      const input = path.join(root, mode === 'original' ? row.originalPath : row.generatedPath);
      overlays.push({ input: await sharp(input).resize(396, 286, { fit: 'contain', background: '#eeeeee' }).png().toBuffer(), left, top });
      overlays.push({ input: Buffer.from(`<svg width="400" height="30"><rect width="400" height="30" fill="white"/><text x="8" y="22" font-size="20" font-family="Arial">${row.id}</text></svg>`), left, top: top + 287 });
    }
    await sharp({ create: { width: 1600, height: 960, channels: 3, background: '#eeeeee' } }).composite(overlays).png().toFile(path.join(target, String(start).padStart(3, '0') + '.png'));
  }
  console.log(`${mode}: ${items.length} images in ${Math.ceil(items.length / 12)} review sheets`);
})();
