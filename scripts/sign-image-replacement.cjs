// Resumable image production. Active app images are untouched until every item is reviewed.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const archive = path.join(root, '보관/기존_간판이미지_2026-10-22');
const production = path.join(root, '디자인/간판_전체교체_2026-10-22');
const manifestFile = path.join(production, 'manifest.json');
const digest = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const write = value => {
  const staging = manifestFile + '.' + process.pid + '.tmp';
  fs.writeFileSync(staging, JSON.stringify(value, null, 2) + '\n');
  fs.renameSync(staging, manifestFile);
};
const read = () => JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
const relative = file => path.relative(root, file).split(path.sep).join('/');
const [command, id, input] = process.argv.slice(2);
// Several image tool calls can finish together. Serialize manifest changes across processes.
if (['register', 'review', 'review-file'].includes(command)) {
  const lock = manifestFile + '.lock', deadline = Date.now() + 30000;
  for (;;) {
    try { fs.closeSync(fs.openSync(lock, 'wx')); break; }
    catch (error) { if (error.code !== 'EEXIST' || Date.now() > deadline) throw error; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50); }
  }
  process.on('exit', () => { if (fs.existsSync(lock)) fs.unlinkSync(lock); });
}
if (command === 'init') {
  if (fs.existsSync(manifestFile)) {
    const current = read();
    for (const row of current.items) if (digest(path.join(root, row.originalPath)) !== row.originalSha256) throw Error('Archived source changed: ' + row.id);
    console.log('Existing production manifest retained.');
  } else {
    fs.mkdirSync(path.join(archive, 'images'), { recursive: true });
    fs.mkdirSync(path.join(production, 'sources'), { recursive: true });
    fs.mkdirSync(path.join(production, 'prompts'), { recursive: true });
    const signs = JSON.parse(fs.readFileSync(path.join(root, '데이터/sample_signs.json'), 'utf8'));
    if (signs.length !== 150 || new Set(signs.map(sign => sign.id)).size !== 150) throw Error('Expected exactly 150 distinct sign IDs');
    const items = signs.map(sign => {
      const source = path.join(root, sign.imageUrl), target = path.join(archive, sign.imageUrl);
      if (fs.existsSync(target) && digest(source) !== digest(target)) throw Error('Do not overwrite a different archived original: ' + sign.id);
      fs.copyFileSync(source, target);
      if (digest(source) !== digest(target)) throw Error('Archive copy mismatch: ' + sign.id);
      const primaryText = sign.nameKorean.split(' (')[0].split(' / ')[0].trim();
      return { id: sign.id, nameKorean: sign.nameKorean, category: sign.category, meaning: sign.summary.ko, primaryText,
        originalPath: relative(target), originalSha256: digest(target), activePath: sign.imageUrl, status: 'pending' };
    });
    for (const name of ['sample_signs.json', 'image_rights.json', '콘텐츠_검수.json']) fs.copyFileSync(path.join(root, '데이터', name), path.join(archive, name));
    write({ schemaVersion: 1, createdOn: '2026-10-22', mode: 'built-in image_gen edit', archivePath: relative(archive), productionPath: relative(production), activated: false, items });
    fs.writeFileSync(path.join(archive, 'README.md'), '# 기존 간판 이미지 보관\n\n교체 전 이미지 150개와 당시 데이터·검수·출처 원장을 보존한다. 이 폴더는 앱 정적 자산 폴더 밖에 있으며 앱에 연결하지 않는다. 각 원본의 SHA-256은 새 이미지 제작 manifest.json에 기록했다.\n');
    console.log('Archived 150 source images; no active app images changed.');
  }
} else if (command === 'register') {
  const manifest = read(), row = manifest.items.find(item => item.id === id);
  if (!row || !input || !fs.existsSync(input)) throw Error('Unknown ID or missing generated PNG');
  const signature = fs.readFileSync(input).subarray(0, 8).toString('hex');
  if (signature !== '89504e470d0a1a0a') throw Error('Expected generated PNG');
  const hash = digest(input);
  if (manifest.items.some(item => item.id !== id && item.generatedSha256 === hash)) throw Error('Duplicate generated asset assigned to another ID');
  const destination = path.join(production, 'sources', id + '.png');
  fs.copyFileSync(input, destination);
  Object.assign(row, { generatedPath: relative(destination), generatedSha256: hash, status: 'generated', generatedWith: 'built-in image_gen' });
  write(manifest); console.log('Registered ' + id);
} else if (command === 'review') {
  const manifest = read(), row = manifest.items.find(item => item.id === id);
  if (!row?.generatedPath || digest(path.join(root, row.generatedPath)) !== row.generatedSha256) throw Error('Missing or changed generated image');
  if (process.argv[5]) row.primaryText = process.argv[5];
  Object.assign(row, { status: 'reviewed', review: { method: 'visual inspection', mainText: row.primaryText, note: input || 'Main Korean sign text, intended subject and scene checked.' } });
  write(manifest); console.log('Reviewed ' + id);
} else if (command === 'review-file') {
  const inspection = JSON.parse(fs.readFileSync(path.resolve(root, id), 'utf8'));
  const manifest = read();
  let updated = 0;
  for (const inspectedId of new Set(inspection.inspectedIds)) {
    const row = manifest.items.find(item => item.id === inspectedId);
    if (!row) throw Error('Unknown inspected ID: ' + inspectedId);
    if (row.status === 'pending') continue;
    if (digest(path.join(root, row.generatedPath)) !== row.generatedSha256) throw Error('Changed inspected image: ' + row.id);
    if (inspection.primaryTextOverrides?.[row.id]) row.primaryText = inspection.primaryTextOverrides[row.id];
    if (row.status === 'reviewed') { row.review.mainText = row.primaryText; continue; }
    row.status = 'reviewed';
    row.review = { method: 'visual inspection', mainText: row.primaryText, note: inspection.note };
    updated++;
  }
  write(manifest); console.log('Recorded ' + updated + ' visual inspections; unfinished registrations deferred.');
} else if (command === 'status') {
  const manifest = read(), counts = {};
  for (const item of manifest.items) counts[item.status] = (counts[item.status] || 0) + 1;
  console.log(JSON.stringify({ total: manifest.items.length, activated: manifest.activated, counts, pending: manifest.items.filter(item => item.status === 'pending').map(item => item.id) }, null, 2));
} else throw Error('Use init, register ID PNG, review ID NOTE, or status');
