const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
// Git may check out text as CRLF on Windows; compare content independently of EOLs.
const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
const amendments = JSON.parse(read('개발기록/QA_추가수정_2026-10-24_현지화.json'));
const signs = JSON.parse(read('데이터/sample_signs.json'));
test('QA-022~047: all 26 groups and 61 amended fields persist in canonical, prototype and mobile data', () => {
  assert.equal(amendments.changes.length, 61);
  assert.equal(new Set(amendments.changes.map(c => c.issue)).size, 26);
  assert.equal(new Set(signs.map(s => s.id)).size, 150);
  const counts = {};
  for (const c of amendments.changes) {
    const s = signs.find(s => s.id === c.signId);
    const tip = c.field.match(/^visitTips\[(\d+)\]$/);
    assert.notEqual(c.before, c.after);
    assert.equal(tip ? s.visitTips[c.language][+tip[1]] : s[c.field][c.language], c.after, `${c.issue} ${c.signId}.${c.field}.${c.language}`);
    counts[c.language] = (counts[c.language] || 0) + 1;
  }
  assert.deepEqual(counts, { ja: 10, zh: 24, en: 21, ko: 6 });
  const inline = read('index.html').match(/const\s+SIGNS_DATA\s*=\s*(\[[\s\S]*?\]);/);
  assert.deepEqual(JSON.parse(inline[1]), signs);
  assert.ok(read('mobile/src/core/data/generated/signs.ts').includes(`export const signData: readonly SignItem[] = ${JSON.stringify(signs, null, 2)};`));
});
