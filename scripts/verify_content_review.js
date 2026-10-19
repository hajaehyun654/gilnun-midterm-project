// Structural checks complement editorial review; they do not certify translations or photos.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8').replace(/\r\n/g, '\n');
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const assert = (ok, message) => { if (!ok) throw new Error(message); };
try {
  const signs = JSON.parse(read('데이터/sample_signs.json'));
  const review = JSON.parse(read('데이터/콘텐츠_검수.json'));
  const inline = read('index.html').match(/const\s+SIGNS_DATA\s*=\s*(\[[\s\S]*?\]);/);
  assert(inline && JSON.stringify(JSON.parse(inline[1])) === JSON.stringify(signs), 'Prototype content differs from canonical data');
  const generated = read('mobile/src/core/data/generated/signs.ts');
  assert(generated.includes(`export const signData: readonly SignItem[] = ${JSON.stringify(signs, null, 2)};`), 'Regenerate mobile content');
  assert(review.items.length === signs.length && new Set(review.items.map(row => row.signId)).size === signs.length, 'Review ledger must cover every sign exactly once');
  for (const field of ['nativeSpeakerReview', 'audioListeningReview']) {
    assert(['pending', 'completed'].includes(review[field]), `Unknown review state: ${field}`);
    if (review[field] === 'completed') assert(review[`${field}Evidence`]?.trim(), `Missing acceptance evidence: ${field}`);
  }
  for (const sign of signs) {
    const row = review.items.find(item => item.signId === sign.id);
    assert(row, `Missing review: ${sign.id}`);
    assert(row.recordSha256 === sha(JSON.stringify(sign)), `Text changed after review: ${sign.id}`);
    assert(row.imageSha256 === sha(fs.readFileSync(path.join(root, sign.imageUrl))), `Photo changed after review: ${sign.id}`);
    assert(['screened', 'needs-clearer-image', 'replace'].includes(row.imageStatus), `Unknown image status: ${sign.id}`);
    assert(row.imageStatus === 'screened' || row.imageNote?.trim(), `Missing photo finding: ${sign.id}`);
    assert(/^[\x20-\x7e]+$/.test(sign.pronunciationRoman), `Non-Roman character in pronunciation: ${sign.id}`);
    for (const field of ['summary', 'description', 'visitTips']) {
      assert(Object.keys(sign[field]).sort().join(',') === 'en,ja,ko,zh', `Missing language: ${sign.id}.${field}`);
      for (const lang of ['ko', 'en', 'zh', 'ja']) {
        const texts = field === 'visitTips' ? sign[field][lang] : [sign[field][lang]];
        assert(texts.length > 0 && texts.every(text => typeof text === 'string' && text.trim() && !text.includes('\ufffd')), `Empty or damaged translation: ${sign.id}.${field}.${lang}`);
      }
    }
    assert(!sign.visitTips.en.some(text => /\bvs\.?\s*$/i.test(text)), `Split English sentence: ${sign.id}`);
  }
  const findings = review.items.filter(row => row.imageStatus !== 'screened');
  console.log(`[content-review] ${signs.length} records: four languages, Roman characters, review hashes, prototype and app content match.`);
  console.log(`[content-review] Editorial changes: ${review.items.filter(row => row.changedFields.length).length}; photo replacement: ${findings.filter(row => row.imageStatus === 'replace').length}; clearer photo needed: ${findings.filter(row => row.imageStatus === 'needs-clearer-image').length}.`);
  console.log(`[content-review] Native-speaker review: ${review.nativeSpeakerReview}; actual audio listening: ${review.audioListeningReview}. A screened photo is not a rights approval.`);
  if (process.argv.includes('--release')) {
    assert(!findings.length, 'Public content acceptance blocked by unresolved photos');
    assert(review.nativeSpeakerReview !== 'pending' && review.audioListeningReview !== 'pending', 'Human language and audio acceptance remain pending');
  }
} catch (error) {
  console.error(`[content-review] ${error.message}`);
  process.exitCode = 1;
}
