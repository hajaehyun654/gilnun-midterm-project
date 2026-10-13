const fs = require('fs');
const path = require('path');
const { NEW_50_SIGNS } = require('./new_50_signs_data');

const imgDir = path.join(__dirname, '..', 'images');
if (!fs.existsSync(imgDir)) {
  fs.mkdirSync(imgDir, { recursive: true });
}

async function searchBing(query) {
  try {
    const url = 'https://www.bing.com/images/search?q=' + encodeURIComponent(query) + '&first=1';
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7'
      },
      signal: AbortSignal.timeout(8000)
    });
    const html = await res.text();
    const murlMatches = [...html.matchAll(/murl&quot;:&quot;(https?:[^&]+)&quot;/g)];
    return murlMatches.map(m => m[1]);
  } catch (err) {
    return [];
  }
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
    if (buf.length < 20000) return 0; // Skip tiny images
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function main() {
  console.log(`=== Fast Image Downloader for 50 Signs (via Bing) ===\n`);
  let successCount = 0;
  let skipCount = 0;

  for (let idx = 0; idx < NEW_50_SIGNS.length; idx++) {
    const s = NEW_50_SIGNS[idx];
    const dest = path.join(imgDir, `${s.id}.jpg`);

    if (fs.existsSync(dest) && fs.statSync(dest).size >= 20000) {
      console.log(`[${idx + 1}/50] [SKIP] ${s.id} already exists (${fs.statSync(dest).size} bytes)`);
      skipCount++;
      continue;
    }

    console.log(`[${idx + 1}/50] [FETCHING] ${s.id} (${s.nameKorean})...`);
    const cleanName = s.nameKorean.split('(')[0].replace(/\//g, ' ').trim();
    const queries = [
      s.searchQuery,
      `${cleanName} 매장 간판 외관`,
      `${cleanName} 간판`
    ];

    let downloaded = false;
    for (const q of queries) {
      if (downloaded) break;
      const urls = await searchBing(q);
      for (const u of urls.slice(0, 8)) {
        const size = await tryDownload(u, dest);
        if (size >= 20000) {
          console.log(`  [OK] Saved ${s.id}.jpg (${size} bytes)`);
          downloaded = true;
          successCount++;
          break;
        }
      }
      if (!downloaded) {
        await new Promise(r => setTimeout(r, 400));
      }
    }

    if (!downloaded) {
      console.error(`  [WARN] Failed to find image for ${s.id}`);
    }

    // Polite delay
    await new Promise(r => setTimeout(r, 300));
  }

  console.log(`\n=== Image Download Complete! (Success: ${successCount}, Skipped: ${skipCount}) ===`);
}

main();
