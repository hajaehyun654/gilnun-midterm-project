// Activate only a complete, individually reviewed production set.
// sharp is used solely for resizing/encoding tool-generated PNGs as JPEGs.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const sharp = require(process.argv[2] || 'sharp');
const root = path.resolve(__dirname, '..');
const production = path.join(root, '디자인/간판_전체교체_2026-10-22');
const manifestFile = path.join(production, 'manifest.json');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const save = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const digest = file => hash(fs.readFileSync(file));
const manifest = read(manifestFile);
const signsFile = path.join(root, '데이터/sample_signs.json');
const signs = read(signsFile);
const rightsFile = path.join(root, '데이터/image_rights.json');
const rights = read(rightsFile);
const reviewFile = path.join(root, '데이터/콘텐츠_검수.json');
const review = read(reviewFile);
const htmlFile = path.join(root, 'index.html');
const html = fs.readFileSync(htmlFile, 'utf8');
if (manifest.activated) throw Error('Set already activated; use content:prepare to copy existing assets.');
if (manifest.items.length !== 150 || signs.length !== 150 || new Set(manifest.items.map(row => row.id)).size !== 150) throw Error('Expected 150 unique images');
if (!/const SIGNS_DATA = \[[\s\S]*?\n\];/.test(html)) throw Error('Prototype data block not found');
const originalHashes = new Set(manifest.items.map(row => row.originalSha256));
const newHashes = new Set();
for (const row of manifest.items) {
  if (row.status !== 'reviewed' || !row.review || !row.generatedPath) throw Error('Unreviewed image: ' + row.id);
  if (!fs.existsSync(path.join(production, 'prompts', row.id + '.txt'))) throw Error('Missing generation prompt: ' + row.id);
  if (!signs.some(sign => sign.id === row.id) || !rights.some(item => item.signId === row.id) || !review.items.some(item => item.signId === row.id)) throw Error('Data/ledger coverage: ' + row.id);
  if (digest(path.join(root, row.originalPath)) !== row.originalSha256) throw Error('Archive changed: ' + row.id);
  if (digest(path.join(root, row.generatedPath)) !== row.generatedSha256 || originalHashes.has(row.generatedSha256) || newHashes.has(row.generatedSha256)) throw Error('Invalid generated image: ' + row.id);
  newHashes.add(row.generatedSha256);
  for (const folder of ['images', 'mobile/assets/images']) {
    const old = path.join(root, folder, row.id + '.jpg');
    if (fs.existsSync(old) && digest(old) !== row.originalSha256) throw Error('Unexpected active original; preserve it for review: ' + old);
  }
}
(async () => {
  const stage = path.join(production, 'ready');
  fs.mkdirSync(stage, { recursive: true });
  const jpegHashes = new Set();
  // No canonical paths change until all 150 JPEGs are encoded and checked.
  for (const row of manifest.items) {
    const target = path.join(stage, row.id + '.jpg');
    await sharp(path.join(root, row.generatedPath)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(target);
    const sha256 = digest(target);
    if (originalHashes.has(sha256) || jpegHashes.has(sha256)) throw Error('Duplicate/original JPEG: ' + row.id);
    jpegHashes.add(sha256);
    Object.assign(row, { activePath: `images/learning/${row.id}.jpg`, activeSha256: sha256 });
  }
  fs.mkdirSync(path.join(root, 'images/learning'), { recursive: true });
  for (const row of manifest.items) {
    fs.copyFileSync(path.join(stage, row.id + '.jpg'), path.join(root, row.activePath));
    const sign = signs.find(item => item.id === row.id);
    sign.imageUrl = row.activePath;
    sign.imageKind = 'synthetic-sign';
    const ledger = rights.find(item => item.signId === row.id);
    const ownIllustration = ['res_015', 'res_045', 'shp_016', 'shp_033'].includes(row.id);
    Object.assign(ledger, { imagePath: row.activePath, sha256: row.activeSha256,
      generation: { tool: 'built-in image_gen', mode: 'edit', promptPath: `${manifest.productionPath}/prompts/${row.id}.txt`, refinementPrompts: fs.readdirSync(path.join(production, 'prompts')).filter(name => name.startsWith(row.id + '-') && name.endsWith('.txt')).map(name => `${manifest.productionPath}/prompts/${name}`), masterPath: row.generatedPath, masterSha256: row.generatedSha256, sourceArchivePath: row.originalPath, sourceSha256: row.originalSha256 },
      notes: '학습용 합성 간판. 간판 디자인을 교체한 이미지이며 실제 매장 현황을 나타내지 않음. ' + (ownIllustration ? '자체 제작 예시 그래픽을 기반으로 새 사진형 이미지를 생성.' : '기존 사진 배경을 사용한 파생 이미지로 원본 사진 권리 확인 상태를 유지.') });
    if (ownIllustration) Object.assign(ledger, { sourceUrl: row.generatedPath, author: 'Gilnun / built-in image_gen', license: 'Project-generated educational asset', evidence: `${manifest.productionPath}/prompts/${row.id}.txt`, status: 'approved' });
    const entry = review.items.find(item => item.signId === row.id);
    Object.assign(entry, { recordSha256: hash(JSON.stringify(sign)), imageSha256: row.activeSha256,
      changedFields: [...new Set([...entry.changedFields, 'imageUrl', 'imageKind'])], imageStatus: 'screened',
      imageNote: `학습용 합성 간판으로 교체. ${row.review.note} 독립 사용자 식별 검토는 별도.` });
  }
  save(signsFile, signs); save(rightsFile, rights);
  review.reviewScope += ' 2026-10-22 이미지 전면 교체: 150개 합성 간판의 주 문구·대상·색상 육안 검토. 기존 원본은 보관 폴더로 분리.';
  save(reviewFile, review);
  fs.writeFileSync(htmlFile, html.replace(/const SIGNS_DATA = \[[\s\S]*?\n\];/, 'const SIGNS_DATA = ' + JSON.stringify(signs, null, 2) + ';'));
  manifest.activated = true;
  manifest.encoding = { format: 'jpeg', quality: 90, chromaSubsampling: '4:4:4', maxDimension: 1600, semanticEditing: 'built-in image_gen only' };
  save(manifestFile, manifest);
  execFileSync(process.execPath, [path.join(root, 'mobile/scripts/prepare-content.cjs')], { cwd: root, stdio: 'inherit' });
  // Remove only the exact old files already verified against archived hashes.
  for (const row of manifest.items) for (const folder of ['images', 'mobile/assets/images']) {
    const old = path.join(root, folder, row.id + '.jpg');
    if (fs.existsSync(old)) fs.unlinkSync(old);
  }
  const gallery = path.join(root, '디자인/간판_합성시안_2026-10-22/시안비교.html');
  if (fs.existsSync(gallery)) fs.writeFileSync(gallery, fs.readFileSync(gallery, 'utf8').replaceAll('../../images/', '../../보관/기존_간판이미지_2026-10-22/images/'));
  console.log('Activated 150 new learning images. Original flat app assets removed; archive retained.');
})().catch(error => { console.error(error); process.exitCode = 1; });
