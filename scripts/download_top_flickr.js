const fs = require('fs');
const path = require('path');

const groups = {
  'lei_009': ['51070543782', '51069665203', '51112762796', '51113208578', '51105027880'],
  'lei_010': ['12327554954', '11128395976', '25513717621', '12320394184', '25389075200'],
  'lei_007': ['27810830564', '5451007056', '9212724655', '9215497748'],
  'eme_008': ['52452953962', '4647261802', '48063782211', '30401837773', '50950644988'],
  'eme_007': ['6229741470', '55506116742', '14399083123', '55507223433', '55507498155', '55506116712']
};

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
    if (buf.length < 15000) return 0;
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function run() {
  const imgDir = path.join(__dirname, '..', 'images');
  for (const [key, ids] of Object.entries(groups)) {
    console.log(`\nProcessing ${key}...`);
    let count = 0;
    for (let i = 0; i < ids.length; i++) {
      const u = await getPhotoUrl(ids[i]);
      if (u) {
        const dest = path.join(imgDir, `cand_top_${key}_${i}.jpg`);
        const sz = await download(u, dest);
        if (sz > 0) {
          console.log(`  Saved cand_top_${key}_${i}.jpg (${sz} bytes) from ${ids[i]}`);
          count++;
        }
      }
      await new Promise(r => setTimeout(r, 400));
    }
  }
  console.log('\n=== DOWNLOAD COMPLETED ===');
}

run();
