const fs = require('fs');
const path = require('path');

const targets = [
  { id: 'eme_005', q: '이비인후과' },
  { id: 'eme_006', q: '안과' },
  { id: 'eme_007', q: '정형외과' },
  { id: 'eme_008', q: '피부과' },
  { id: 'eme_009', q: '한의원' },
  { id: 'shp_004', q: '안경점' },
  { id: 'shp_009', q: '빨래방' },
  { id: 'lei_008', q: '볼링장' },
  { id: 'lei_009', q: '오락실' }
];

async function getPhotoIds(query) {
  try {
    const res = await fetch('https://www.flickr.com/search/?text=' + encodeURIComponent(query), {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const html = await res.text();
    const photoIds = [...html.matchAll(/"id":"([0-9]{9,12})"/g)].map(m => m[1]);
    return [...new Set(photoIds)];
  } catch (e) {
    return [];
  }
}

async function getPhotoUrl(id) {
  try {
    const res = await fetch(`https://www.flickr.com/photo.gne?id=${id}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const html = await res.text();
    const og = html.match(/property="og:image" content="([^"]+)"/);
    if (og) return og[1].replace(/_[a-z]\.jpg$/, '_b.jpg');
    return null;
  } catch (e) {
    return null;
  }
}

async function download(url, dest) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return 0;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 20000) return 0;
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function run() {
  const imgDir = path.join(__dirname, '..', 'images');
  for (const t of targets) {
    console.log(`\nSearching for ${t.id}: ${t.q}...`);
    const ids = await getPhotoIds(t.q);
    console.log(`  Found ${ids.length} photo IDs`);
    let saved = 0;
    for (let i = 0; i < ids.length && saved < 3; i++) {
      const url = await getPhotoUrl(ids[i]);
      if (url) {
        const dest = path.join(imgDir, `cand_flk_${t.id}_${saved}.jpg`);
        const size = await download(url, dest);
        if (size > 0) {
          console.log(`  [OK] Saved cand_flk_${t.id}_${saved}.jpg (${size} bytes) from ${url}`);
          saved++;
        }
      }
      await new Promise(r => setTimeout(r, 800));
    }
  }
  console.log('\n=== FLICKR BATCH FINISHED ===');
}

run();
