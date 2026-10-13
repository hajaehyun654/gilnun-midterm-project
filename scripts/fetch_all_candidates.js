const fs = require('fs');
const path = require('path');

const targets = [
  // Restaurants
  { id: 'res_007', q: '메가MGC커피 매장 외관 간판' },
  { id: 'res_008', q: '본죽 매장 외관 간판' },
  { id: 'res_009', q: '설빙 매장 외관 간판' },
  { id: 'res_010', q: '한우 숯불갈비 매장 간판' },
  { id: 'res_011', q: '조마루감자탕 매장 간판 외관' },
  { id: 'res_012', q: '놀부부대찌개 매장 간판 외관' },
  { id: 'res_013', q: '명동칼국수 매장 간판 외관' },
  { id: 'res_014', q: '홍콩반점0410 매장 간판 외관' },
  { id: 'res_017', q: '유가네닭갈비 매장 간판 외관' },
  { id: 'res_018', q: '원할머니보쌈 족발 매장 간판 외관' },

  // Emergency
  { id: 'eme_004', q: '치과의원 건물 간판 외관' },
  { id: 'eme_005', q: '이비인후과의원 건물 간판 외관' },
  { id: 'eme_006', q: '안과의원 건물 간판 외관' },
  { id: 'eme_007', q: '정형외과의원 건물 간판 외관' },
  { id: 'eme_008', q: '피부과의원 건물 간판 외관' },
  { id: 'eme_009', q: '한의원 건물 간판 외관' },

  // Shopping
  { id: 'shp_004', q: '다비치안경 매장 간판 외관' },
  { id: 'shp_005', q: '무인 아이스크림 할인점 매장 간판 외관' },
  { id: 'shp_006', q: '아트박스 매장 간판 외관' },
  { id: 'shp_009', q: '크린토피아 코인워시 빨래방 매장 간판 외관' },

  // Leisure
  { id: 'lei_005', q: '방탈출카페 매장 간판 외관' },
  { id: 'lei_006', q: '레드버튼 보드게임카페 매장 간판 외관' },
  { id: 'lei_007', q: '당구클럽 당구장 간판 외관' },
  { id: 'lei_008', q: '락볼링장 볼링장 간판 외관' },
  { id: 'lei_009', q: '짱오락실 오락실 매장 간판 외관' },
  { id: 'lei_010', q: '벌툰 만화카페 매장 간판 외관' }
];

async function getVqd(query) {
  const tokenUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(query);
  const res = await fetch(tokenUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  });
  const html = await res.text();
  const vqdMatch = html.match(/vqd=([0-9-]+)/) || html.match(/vqd=['"]([0-9-]+)['"]/);
  return vqdMatch ? vqdMatch[1] : null;
}

async function searchImages(query, vqd) {
  const imgUrl = `https://duckduckgo.com/i.js?l=wt-wt&o=json&q=${encodeURIComponent(query)}&vqd=${vqd}&f=,,,&p=1`;
  const imgRes = await fetch(imgUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  });
  const imgData = await imgRes.json();
  return imgData.results || [];
}

async function downloadUrl(url, dest) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      signal: AbortSignal.timeout(10000)
    });
    if (!res.ok) return false;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 10000) return false; // skip tiny icons
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return false;
  }
}

async function processAll() {
  const imgDir = path.join(__dirname, '..', 'images');
  console.log(`Starting candidate search for ${targets.length} signs...`);

  for (const t of targets) {
    console.log(`\nSearching for ${t.id}: ${t.q}...`);
    try {
      const vqd = await getVqd(t.q);
      if (!vqd) {
        console.warn(`  Failed to get VQD for ${t.id}`);
        continue;
      }
      const results = await searchImages(t.q, vqd);
      console.log(`  Found ${results.length} images`);

      let savedCount = 0;
      for (let i = 0; i < results.length && savedCount < 3; i++) {
        const item = results[i];
        const dest = path.join(imgDir, `cand_${t.id}_${savedCount}.jpg`);
        const size = await downloadUrl(item.image, dest);
        if (size) {
          console.log(`  [OK] Saved cand_${t.id}_${savedCount}.jpg (${size} bytes) - Title: ${item.title.slice(0, 50)}`);
          savedCount++;
        }
      }
    } catch (err) {
      console.error(`  Error processing ${t.id}:`, err.message);
    }
    await new Promise(r => setTimeout(r, 1000));
  }
  console.log('\nAll candidate downloads finished!');
}

processAll();
