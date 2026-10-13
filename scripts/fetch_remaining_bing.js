const fs = require('fs');
const path = require('path');

const targets = [
  { id: 'eme_006', q: '안과의원 매장 간판 외관' },
  { id: 'eme_007', q: '정형외과의원 매장 간판 외관' },
  { id: 'eme_008', q: '피부과의원 매장 간판 외관' },
  { id: 'lei_006', q: '보드게임카페 매장 간판 외관' },
  { id: 'lei_007', q: '당구장 매장 간판 외관' },
  { id: 'lei_009', q: '오락실 매장 간판 외관' },
  { id: 'lei_010', q: '만화카페 매장 간판 외관' }
];

async function searchBing(query) {
  try {
    const url = 'https://www.bing.com/images/search?q=' + encodeURIComponent(query) + '&first=1';
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const murlMatches = [...html.matchAll(/murl&quot;:&quot;(https?:[^&]+)&quot;/g)];
    return murlMatches.map(m => m[1]);
  } catch (err) {
    console.error('Bing search error:', err.message);
    return [];
  }
}

async function download(url, dest) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.bing.com/'
      }
    });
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
  for (const t of targets) {
    console.log(`\nSearching for ${t.id}: "${t.q}"...`);
    const urls = await searchBing(t.q);
    console.log(`  Found ${urls.length} URLs`);
    let saved = 0;
    for (let i = 0; i < urls.length && saved < 3; i++) {
      const ext = urls[i].toLowerCase().includes('.png') ? '.png' : '.jpg';
      const dest = path.join(imgDir, `cand_bing_${t.id}_${saved}${ext}`);
      const size = await download(urls[i], dest);
      if (size > 0) {
        console.log(`  [OK] Saved cand_bing_${t.id}_${saved}${ext} (${size} bytes)`);
        saved++;
      }
      await new Promise(r => setTimeout(r, 600));
    }
  }
  console.log('\n=== DOWNLOAD COMPLETE ===');
}

run();
