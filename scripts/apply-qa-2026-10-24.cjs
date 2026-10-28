// Exact, reviewable QA amendments. Refuse unexpected content and allow safe re-runs.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const write = (p, data) => fs.writeFileSync(path.join(root, p), data);
const audit = JSON.parse(read('개발기록/QA_추가수정_2026-10-24_현지화.json'));
const signs = JSON.parse(read('데이터/sample_signs.json'));
assert.equal(audit.changes.length, 61);
let pending = 0;
for (const c of audit.changes) {
  const sign = signs.find(s => s.id === c.signId);
  const tip = c.field.match(/^visitTips\[(\d+)\]$/);
  const parent = tip ? sign.visitTips[c.language] : sign[c.field];
  const key = tip ? +tip[1] : c.language;
  assert.ok(parent[key] === c.before || parent[key] === c.after, `Unexpected content: ${c.signId}.${c.field}.${c.language}`);
  if (parent[key] === c.before) pending++;
  parent[key] = c.after;
}
if (!process.argv.includes('--apply')) {
  assert.equal(pending, 0, `${pending} QA fields have not been applied`);
  console.log('[QA-022~047] All 61 amendments match canonical content.');
  return;
}
write('데이터/sample_signs.json', JSON.stringify(signs, null, 2) + '\n');
const html = read('index.html');
assert.equal((html.match(/const\s+SIGNS_DATA\s*=/g) || []).length, 1);
write('index.html', html.replace(/(const\s+SIGNS_DATA\s*=\s*)\[[\s\S]*?\];/, (_, prefix) => prefix + JSON.stringify(signs, null, 2) + ';'));
const ledger = JSON.parse(read('데이터/콘텐츠_검수.json'));
ledger.reviewedAt = '2026-10-24';
const note = '2026-10-24 후속: QA-022~047의 26묶음·61개 필드를 원본과 대조 후 교정. 음식·업체·이용 절차의 번역 일치 및 매장별 조건을 정비. 원어민 감수와 음성 전수 청취 완료를 뜻하지 않음.';
if (!ledger.reviewScope.includes(note)) ledger.reviewScope += ' ' + note;
for (const sign of signs) {
  const changes = audit.changes.filter(c => c.signId === sign.id);
  if (!changes.length) continue;
  const row = ledger.items.find(r => r.signId === sign.id);
  row.recordSha256 = crypto.createHash('sha256').update(JSON.stringify(sign)).digest('hex');
  row.changedFields = [...new Set([...row.changedFields, ...changes.map(c => c.field.replace(/\[\d+\]/, ''))])];
}
write('데이터/콘텐츠_검수.json', JSON.stringify(ledger, null, 2) + '\n');
console.log(`[QA-022~047] Applied ${pending} pending fields; prototype and review ledger synchronized. Regenerate mobile content next.`);
