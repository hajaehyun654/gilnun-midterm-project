// Rasterize the original vector mark; generated PNGs are committed for builds.
// Optional: node scripts/generate-brand.cjs --sharp-path <installed sharp module>
const fs = require('node:fs');
const path = require('node:path');
const moduleIndex = process.argv.indexOf('--sharp-path');
const sharp = require(moduleIndex < 0 ? 'sharp' : path.resolve(process.argv[moduleIndex + 1]));
const assets = path.resolve(__dirname, '../assets');
const mark = fs.readFileSync(path.join(assets, 'brand/gilnun-mark.svg'), 'utf8');
const mask = mark.replace(/<\/?svg[^>]*>/g, '').replace(/#FFFFFF/g, '#000000').replace(/#(?:0F172A|FF5A5F)/g, '#FFFFFF');
const mono = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><defs><mask id="mark">${mask}</mask></defs><rect width="1024" height="1024" fill="white" mask="url(#mark)"/></svg>`;
const background = '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="#FFF1F2"/></svg>';
const solid = mark.replace(/(<svg[^>]*>)/, '$1<rect width="1024" height="1024" fill="#FFF1F2"/>');
(async () => {
  for (const [name, source, size] of [
    ['icon.png', solid, 1024], ['android-icon-foreground.png', mark, 1024],
    ['android-icon-monochrome.png', mono, 1024], ['android-icon-background.png', background, 1024],
    ['splash-icon.png', mark, 1024], ['favicon.png', solid, 48],
  ]) await sharp(Buffer.from(source)).resize(size, size).png().toFile(path.join(assets, name));
  console.log('Generated Gilnun launcher/adaptive/monochrome icons from original SVG.');
})().catch(error => { console.error(error.message); process.exitCode = 1; });
