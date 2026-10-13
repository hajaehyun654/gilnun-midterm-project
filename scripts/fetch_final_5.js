const fs = require('fs');
const path = require('path');

const targets = [
  { id: 'eme_007', q: '정형외과의원 외관 간판' },
  { id: 'eme_007_alt', q: '정형외과 병원 건물 외관' },
  { id: 'eme_008', q: '피부과의원 외관 간판' },
  { id: 'eme_008_alt', q: '오라클피부과 외관' },
  { id: 'lei_007', q: '당구장 외관 간판' },
  { id: 'lei_007_alt', q: '당구클럽 간판 외관' },
  { id: 'lei_009', q: '짱오락실 건물 외관' },
  { id: 'lei_009_alt', q: '짱오락실 간판' },
  { id: 'lei_010', q: '만화카페 벌툰 외관 간판' },
  { id: 'lei_010_alt', q: '만화카페 놀숲 외관 간판' }
];

async function searchDaum(query) {
  try {
    const url = 'https://search.daum.net/search?w=img&q=' + encodeURIComponent(query);
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const urls = [...html.matchAll(/https?:\/\/[^"'\s<>]+\.(?:jpg|jpeg|png)(?:\?[^"'\s<>]*)?/gi)]
      .map(m => m[0])
      .filter(u => !u.includes('daum_og') && (u.includes('kakaocdn.net') || u.includes('daumcdn.net') || u.includes('tistory')));
    return [...new Set(urls)];
  } catch (err) {
    return [];
  }
}

async function searchBing(query) {
  try {
    const url = 'https://www.bing.com/images/search?q=' + encodeURIComponent(query) + '&first=1';
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const urls = [...html.matchAll(/murl&quot;:&quot;(https?:[^&]+)&quot;/g)].map(m => m[1]);
    return [...new Set(urls)];
  } catch (err) {
    return [];
  }
}

async function download(url, dest) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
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
    console.log(`\nQuerying for ${t.id}: "${t.q}"...`);
    const dUrls = await searchDaum(t.q);
    const bUrls = await searchBing(t.q);
    const combined = [...new Set([...dUrls, ...bUrls])];
    console.log(`  Found ${combined.length} combined URLs`);
    let saved = 0;
    for (let i = 0; i < combined.length && saved < 3; i++) {
      const u = combined[i];
      const ext = u.toLowerCase().includes('.png') ? '.png' : '.jpg';
      const dest = path.join(imgDir, `cand_final_${t.id}_${saved}${ext}`);
      const sz = await download(u, dest);
      if (sz > 0) {
        console.log(`  [OK] Saved cand_final_${t.id}_${saved}${ext} (${sz} bytes)`);
        saved++;
      }
      await new Promise(r => setTimeout(r, 400));
    }
  }
  console.log('\n=== DOWNLOAD FINISHED ===');
}

run();
