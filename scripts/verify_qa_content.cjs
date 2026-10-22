// Regression checks for reproduced QA-002..015 content findings (2026-10-22).
// These checks prevent known regressions; they do not replace native-speaker review.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const root = path.resolve(__dirname, '..');
const signs = JSON.parse(fs.readFileSync(path.join(root, '데이터/sample_signs.json'), 'utf8'));
const sign = id => signs.find(item => item.id === id);

const reviewedRoman = {
  res_005: 'Chikin-hopeu',
  lei_001: 'Koin noraeyeonseupjang (Kono)',
  lei_002: 'Pisi-bang',
  lei_003: 'Insaeng-nekeot',
  res_010: 'Hanu / Sutbul-galbi',
  shp_005: 'Muin aiseukeurim harinjeom',
  shp_006: 'Mungu paensijeom (Artbox)',
  shp_008: 'Daehyeong mateu',
  shp_009: 'Koin ppallaebang',
  lei_005: 'Bangtalchul-kape',
  lei_006: 'Bodeugeim-kape',
  lei_008: 'Bollingjang / Rakbollingjang',
  lei_009: 'Oraksil',
  lei_010: 'Manhwa-kape',
  res_021: 'Syabeusyabeu / Hwogwo',
  res_024: 'Tanghuru',
  res_029: 'Kei-hatdogeu jeonmunjeom (Myeongrang Hotdog)',
  res_030: 'Wapeul / Keuropeul dijeoteu kape',
  res_031: 'Suje-maekju peop (Keuraepeuteu bieo)',
  eme_011: 'Sobangseo (119 Anjeon senteo)',
  eme_012: 'Jumin senteo (Haengjeong bokji senteo)',
  eme_013: 'Ucheguk',
  shp_015: 'Kkotjip (Peullawosyap)',
  shp_016: 'Keipap gutjeu / Eumban maejang',
  shp_018: 'Neilsyap (Neilateu)',
  shp_020: 'Daehyeong seojeom (Kyobo / YP Books)',
  shp_022: 'Saseol hwanjeonso',
  lei_012: 'Yeonghwagwan (CGV)',
  lei_013: 'Seukeurin golpeujang (Golfzon)',
  lei_014: 'Helseujang / Piteuniseu',
  lei_015: 'Gigu pillateseu / Yogawon',
  lei_016: 'Beuial cheheomjon / Metabeoseu geimjang',
  lei_017: 'Gosok beoseu teomineol / Sioe beoseu teomineol',
  lei_019: 'Taeksi seunggangjang',
  lei_020: 'Gichayeok (KTX / SRT)',
  lei_022: 'Beoseu jeongnyujang',
  shp_031: 'Aullet',
};

test('QA-002: kalguksu uses the Korean knife-cut noodle name in Chinese', () => {
  const item = sign('res_013');
  for (const value of [item.summary.zh, item.description.zh, ...item.visitTips.zh.slice(1)]) {
    assert.match(value, /刀切面/);
    assert.doesNotMatch(value, /刀削/);
  }
});
test('QA-003: Japanese gift-shop summary has no stray Hangul syllable', () => {
  assert.doesNotMatch(sign('shp_014').summary.ja, /[가-힣]/);
  assert.match(sign('shp_014').description.ja, /キーリング/);
});
test('QA-004: generic pronunciation fields use Korean readings, preserving brand spellings', () => {
  for (const [id, value] of Object.entries(reviewedRoman)) assert.equal(sign(id).pronunciationRoman, value, id);
  for (const [id, value] of Object.entries({res_003: 'Paris Baguette', shp_002: 'Daiso', shp_003: 'Olive Young', res_007: 'Mega MGC Coffee', res_016: 'Isaac Toast'})) {
    assert.equal(sign(id).pronunciationRoman, value, `Preserve brand ${id}`);
  }
  assert.equal(signs.length, 150);
  for (const item of signs) assert.match(item.pronunciationRoman, /^[\x20-\x7e]+$/, item.id);
});
test('QA-005: Chinese draft-beer tip actually shows the Korean word', () => {
  assert.match(sign('res_005').visitTips.zh[1], /생맥주/);
  assert.doesNotMatch(sign('res_005').visitTips.zh[1], /韩语称为“生啤酒/);
});
test('QA-006: Chinese subway and VR copy has no duplicated words', () => {
  assert.doesNotMatch(sign('shp_011').description.zh, /线路线路/);
  assert.doesNotMatch(sign('lei_016').summary.zh, /射击射击/);
});
test('QA-007: English eel tip has no duplicated richness phrase', () => {
  assert.doesNotMatch(sign('res_032').visitTips.en[1], /rich richness/);
});
test('QA-008: Japanese Daiso description names affordable household goods', () => {
  assert.equal(sign('shp_002').summary.ja, '手頃な価格の生活雑貨店（ダイソー）');
});
test('QA-009: Korean porridge description does not repeat the same adjective', () => {
  assert.equal((sign('res_008').description.ko.match(/정갈/g) ?? []).length, 1);
});
test('QA-011: arcade copy does not conflate Pump It Up and DDR or Konami', () => {
  const item = sign('lei_009');
  assert.doesNotMatch(item.summary.ko + item.description.ko, /DDR|코나미/);
  assert.match(item.description.ko, /펌프 잇 업/);
});
test('QA-014: tax-refund tips separate shop guidance and departure customs in all languages', () => {
  const tips = sign('shp_010').visitTips;
  for (const [language, pattern] of Object.entries({ko: /공항 세관 확인.*출국/, en: /customs checks.*departing/, zh: /海关.*离境/, ja: /出国時の税関確認/})) {
    assert.match(tips[language][1], pattern, language);
  }
  assert.doesNotMatch(tips.ko[1], /환급 도장/);
});
test('QA-015: parking tips identify the last four plate digits and defer to local signs', () => {
  const tips = sign('shp_023').visitTips;
  assert.match(tips.ko[1], /끝 4자리/);
  assert.match(tips.en[1], /last four digits/);
  assert.doesNotMatch(tips.ko[1], /바가 자동으로/);
});
test('Canonical, prototype and mobile generated content are identical', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const inline = html.match(/const\s+SIGNS_DATA\s*=\s*(\[[\s\S]*?\]);/);
  assert.deepEqual(JSON.parse(inline[1]), signs);
  const generated = fs.readFileSync(path.join(root, 'mobile/src/core/data/generated/signs.ts'), 'utf8').replace(/\r\n/g, '\n');
  assert.ok(generated.includes(`export const signData: readonly SignItem[] = ${JSON.stringify(signs, null, 2)};`));
});
