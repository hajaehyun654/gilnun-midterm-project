const fs = require('fs');
const path = require('path');

const targets = [
  { id: 'eme_004', q: '치과의원 간판 매장 외관' },
  { id: 'eme_005', q: '이비인후과의원 간판 매장 외관' },
  { id: 'eme_006', q: '안과의원 간판 매장 외관' },
  { id: 'eme_007', q: '정형외과의원 간판 매장 외관' },
  { id: 'eme_008', q: '피부과의원 간판 매장 외관' },
  { id: 'eme_009', q: '한의원 간판 건물 외관' }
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
    if (buf.length < 25000) return 0;
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function run() {
  const imgDir = path.join(__dirname, '..', 'images');
  console.log(`Starting emergency clinic downloads...`);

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
    } catch (err) {
      console.error(`  Error:`, err.message);
    }
    await new Promise(r => setTimeout(r, 4000));
  }
}

run();
