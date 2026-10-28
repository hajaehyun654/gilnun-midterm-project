// Canonical input lives at repository root. Generated files must not be edited.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const app = path.resolve(__dirname, '..');
const root = path.resolve(app, '..');
const dataRoot = path.join(root, '데이터');
const readJson = name => JSON.parse(fs.readFileSync(path.join(dataRoot, name), 'utf8'));
const signs = readJson('sample_signs.json');
const missions = readJson('missions.json');
const fail = message => { throw new Error(`[content] ${message}`); };
const nonEmpty = value => typeof value === 'string' && value.trim().length > 0;
const languages = ['ko', 'en', 'zh', 'ja'];
const expectedCategories = { restaurant: 50, emergency: 30, shopping: 35, leisure: 35 };
const expectedTiers = { core: 97, supplemental: 44, optional: 9 };
const prefixes = { restaurant: 'res', emergency: 'eme', shopping: 'shp', leisure: 'lei' };
const ids = new Set();
const counts = {};
const tiers = {};
const inputs = [];
const syntheticSet = signs.some(sign => sign.imageKind === 'synthetic-sign');
let imageProduction;
if (syntheticSet) {
  if (!signs.every(sign => sign.imageKind === 'synthetic-sign')) fail('Do not mix old photographs and synthetic signs');
  imageProduction = JSON.parse(fs.readFileSync(path.join(root, '디자인/간판_전체교체_2026-10-22/manifest.json'), 'utf8'));
  if (!imageProduction.activated || imageProduction.items.length !== 150 || new Set(imageProduction.items.map(row => row.id)).size !== 150) fail('Incomplete image production manifest');
}
if (!Array.isArray(signs) || signs.length !== 150) fail('Expected exactly 150 signs');
for (const sign of signs) {
  if (!sign || typeof sign !== 'object') fail('Invalid sign record');
  if (!Object.hasOwn(prefixes, sign.category) || !new RegExp(`^${prefixes[sign.category]}_\\d{3}$`).test(sign.id)) fail(`Invalid category/ID: ${sign.id}`);
  if (ids.has(sign.id)) fail(`Duplicate ID: ${sign.id}`);
  ids.add(sign.id);
  for (const key of ['nameKorean', 'pronunciationRoman']) if (!nonEmpty(sign[key])) fail(`${sign.id}: ${key}`);
  for (const key of ['summary', 'description', 'visitTips']) {
    for (const lang of languages) {
      const value = sign[key]?.[lang];
      if (key === 'visitTips' ? !Array.isArray(value) || value.length === 0 || !value.every(nonEmpty) : !nonEmpty(value)) fail(`${sign.id}: ${key}.${lang}`);
    }
  }
  if (!['beginner', 'intermediate', 'advanced'].includes(sign.difficulty)) fail(`${sign.id}: difficulty`);
  if (!Array.isArray(sign.tags) || sign.tags.length === 0 || !sign.tags.every(nonEmpty)) fail(`${sign.id}: tags`);
  if (!Object.hasOwn(expectedTiers, sign.learningTier)) fail(`${sign.id}: learningTier`);
  counts[sign.category] = (counts[sign.category] || 0) + 1;
  tiers[sign.learningTier] = (tiers[sign.learningTier] || 0) + 1;
  for (const [field, folder, ext] of [['imageUrl', 'images', 'jpg'], ['audioUrl', 'audio', 'mp3']]) {
    const relative = `${folder}${field === 'imageUrl' && syntheticSet ? '/learning' : ''}/${sign.id}.${ext}`;
    if (sign[field] !== relative) fail(`${sign.id}: unexpected ${field}`);
    const source = path.join(root, relative);
    const bytes = fs.readFileSync(source);
    if (bytes.length === 0) fail(`Empty asset: ${relative}`);
    if (ext === 'jpg' && !(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) fail(`Not a JPEG: ${relative}`);
    if (ext === 'jpg' && syntheticSet) {
      const row = imageProduction.items.find(item => item.id === sign.id);
      if (!row || row.status !== 'reviewed' || row.activePath !== relative || row.activeSha256 !== crypto.createHash('sha256').update(bytes).digest('hex')) fail(`Unreviewed/stale image: ${sign.id}`);
    }
    if (ext === 'mp3' && !(bytes.toString('ascii', 0, 3) === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0))) fail(`Not an MP3: ${relative}`);
    inputs.push({ id: sign.id, relative, source, bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') });
  }
}
for (const [key, expected] of Object.entries(expectedCategories)) if (counts[key] !== expected) fail(`Category ${key}: ${counts[key]} != ${expected}`);
for (const [key, expected] of Object.entries(expectedTiers)) if (tiers[key] !== expected) fail(`Tier ${key}: ${tiers[key]} != ${expected}`);

if (!Array.isArray(missions) || missions.length !== 4) fail('Expected four missions');
const missionIds = new Set();
for (const mission of missions) {
  if (!nonEmpty(mission.id) || missionIds.has(mission.id)) fail('Duplicate/empty mission ID');
  missionIds.add(mission.id);
  for (const key of ['icon', 'titleKey', 'descKey']) if (!nonEmpty(mission[key])) fail(`${mission.id}: ${key}`);
  if (!Array.isArray(mission.signIds) || !mission.signIds.length || new Set(mission.signIds).size !== mission.signIds.length || mission.signIds.some(id => !ids.has(id))) fail(`${mission.id}: invalid sign references`);
}
// Read only the prototype's literal definitions; never execute prototype code.
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const block = html.match(/const MISSIONS = \[([\s\S]*?)\n    \];/)?.[1];
if (!block) fail('Prototype mission block not found');
const prototypeMissions = [...block.matchAll(/\{ id: '([^']+)', icon: '([^']+)', titleKey: '([^']+)', descKey: '([^']+)', signIds: \[([^\]]+)\] \}/g)].map(match => ({
  id: match[1], icon: match[2], titleKey: match[3], descKey: match[4], signIds: [...match[5].matchAll(/'([^']+)'/g)].map(id => id[1]),
}));
if (JSON.stringify(missions) !== JSON.stringify(prototypeMissions)) fail('Canonical missions and HTML prototype differ');
for (const mission of missions) for (const key of [mission.titleKey, mission.descKey]) {
  if ([...html.matchAll(new RegExp(`\\b${key}:\\s*"[^"\\n]+"`, 'g'))].length !== 4) fail(`Missing mission translations: ${key}`);
}

const ledger = readJson('image_rights.json');
if (!Array.isArray(ledger) || ledger.length !== signs.length || new Set(ledger.map(row => row.signId)).size !== signs.length) fail('Image rights ledger must cover every sign exactly once');
for (const row of ledger) {
  const image = inputs.find(input => input.id === row.signId && input.relative.startsWith('images/'));
  if (!image || image.sha256 !== row.sha256 || image.relative !== row.imagePath) fail(`Image rights entry is stale: ${row.signId}`);
  if (!['pending', 'approved', 'replace'].includes(row.status)) fail(`Invalid rights status: ${row.signId}`);
  if (row.status === 'approved' && ![row.sourceUrl, row.author, row.license, row.evidence].every(nonEmpty)) fail(`Missing rights evidence: ${row.signId}`);
}
if (process.argv.includes('--release') && ledger.some(row => row.status !== 'approved')) fail('Public release blocked: image rights remain unresolved');

// All input validation finishes before any generated output is changed.
const output = path.join(app, 'src/core/data/generated');
fs.mkdirSync(output, { recursive: true });
const write = (relative, content) => fs.writeFileSync(path.join(app, relative), content, 'utf8');
const header = '// Generated by npm run content:prepare. Do not edit.\n';
write('src/core/data/generated/signs.ts', `${header}import type { SignItem, MissionDefinition } from '../../model/SignItem';\nexport const signData: readonly SignItem[] = ${JSON.stringify(signs, null, 2)};\nexport const missionData: readonly MissionDefinition[] = ${JSON.stringify(missions, null, 2)};\n`);
write('src/core/data/generated/assets.ts', `${header}import type { SignId } from '../../model/SignItem';\nexport const signImages: Readonly<Record<SignId, number>> = {\n${signs.map(sign => `  '${sign.id}': require('../../../../assets/${sign.imageUrl}'),`).join('\n')}\n};\nexport const signAudio: Readonly<Record<SignId, number>> = {\n${signs.map(sign => `  '${sign.id}': require('../../../../assets/${sign.audioUrl}'),`).join('\n')}\n};\n`);
for (const input of inputs) {
  const destination = path.join(app, 'assets', input.relative);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(input.source, destination);
}
write('src/core/data/generated/content-manifest.json', JSON.stringify({ schemaVersion: 1, signCount: signs.length, categories: counts, learningTiers: tiers, missionCount: missions.length, assets: inputs.map(({ source, ...input }) => input) }, null, 2) + '\n');
console.log(`[content] Prepared ${signs.length} signs, ${missions.length} missions, ${inputs.length} static assets.`);
console.log(`[content] Categories ${JSON.stringify(counts)}; tiers ${JSON.stringify(tiers)}.`);
console.log(`[content] Image rights pending/replacement: ${ledger.filter(row => row.status !== 'approved').length}.`);
require('./generate-sfx.cjs');
