const fs = require('fs');
const path = require('path');

const targets = [
  // Restaurants (5)
  { id: 'res_012', q: '놀부부대찌개 매장 간판 외관' },
  { id: 'res_013', q: '명동교자 매장 간판 외관' },
  { id: 'res_014', q: '홍콩반점0410 매장 간판 외관' },
  { id: 'res_017', q: '유가네닭갈비 매장 간판 외관' },
  { id: 'res_018', q: '원할머니보쌈 족발 매장 간판 외관' },

  // Emergency (6)
  { id: 'eme_004', q: '치과의원 건물 간판 외관' },
  { id: 'eme_005', q: '이비인후과의원 건물 간판 외관' },
  { id: 'eme_006', q: '밝은성모안과 안과의원 간판 외관' },
  { id: 'eme_007', q: '정형외과의원 건물 간판 외관' },
  { id: 'eme_008', q: '피부과의원 건물 간판 외관' },
  { id: 'eme_009', q: '경희한의원 한의원 건물 간판 외관' },

  // Shopping (4)
  { id: 'shp_004', q: '다비치안경 매장 간판 외관' },
  { id: 'shp_005', q: '무인 아이스크림 할인점 매장 간판 외관' },
  { id: 'shp_006', q: '아트박스 매장 간판 외관' },
  { id: 'shp_009', q: '크린토피아 코인워시 매장 간판 외관' },

  // Leisure (6)
  { id: 'lei_005', q: '방탈출카페 간판 외관' },
  { id: 'lei_006', q: '레드버튼 보드게임카페 간판 외관' },
  { id: 'lei_007', q: '당구클럽 간판 외관' },
  { id: 'lei_008', q: '락볼링장 볼링장 간판 외관' },
  { id: 'lei_009', q: '짱오락실 오락실 간판 외관' },
  { id: 'lei_010', q: '벌툰 만화카페 매장 간판 외관' }
];

async function searchDDG(query) {
  const tokenUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(query) + '&t=h_&iax=images&ia=images';
  const res = await fetch(tokenUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7'
    }
  });
  const html = await res.text();
  const vqdMatch = html.match(/vqd=([0-9-]+)/) || html.match(/vqd=['"]([0-9-]+)['"]/);
  if (!vqdMatch) return [];

  const vqd = vqdMatch[1];
  const imgUrl = `https://duckduckgo.com/i.js?l=wt-wt&o=json&q=${encodeURIComponent(query)}&vqd=${vqd}&f=,,,&p=1`;
  const imgRes = await fetch(imgUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      'Referer': 'https://duckduckgo.com/',
      'Accept': 'application/json, text/javascript, */*; q=0.01'
    }
  });
  const data = await imgRes.json();
  return data.results || [];
}

async function tryDownload(url, dest) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Referer': 'https://search.naver.com/'
      },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return 0;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 25000) return 0; // Skip under 25KB
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function run() {
  const imgDir = path.join(__dirname, '..', 'images');
  console.log(`Starting downloads for ${targets.length} targets...`);

  for (const t of targets) {
    console.log(`\n[${t.id}] Searching: ${t.q}`);
    try {
      const results = await searchDDG(t.q);
      console.log(`  Found ${results.length} results`);

      let saved = 0;
      for (let i = 0; i < results.length && saved < 3; i++) {
        const item = results[i];
        const dest = path.join(imgDir, `cand_${t.id}_${saved}.jpg`);
        const size = await tryDownload(item.image, dest);
        if (size > 0) {
          console.log(`  [OK] Saved cand_${t.id}_${saved}.jpg (${size} bytes) - ${item.title.slice(0, 50)}`);
          saved++;
        }
      }
      if (saved === 0) {
        console.warn(`  [WARN] No candidate downloaded for ${t.id}!`);
      }
    } catch (err) {
      console.error(`  Error for ${t.id}:`, err.message);
    }
    // Polite delay
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log('\n=== DOWNLOAD BATCH COMPLETE ===');
}

run();
