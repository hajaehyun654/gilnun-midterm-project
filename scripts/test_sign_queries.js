const fs = require('fs');

async function searchBing(query) {
  try {
    const url = 'https://www.bing.com/images/search?q=' + encodeURIComponent(query) + '&first=1';
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const murlMatches = [...html.matchAll(/murl&quot;:&quot;(https?:[^&]+)&quot;/g)].map(m => m[1]);
    return murlMatches;
  } catch (err) {
    return [];
  }
}

async function run() {
  const testQueries = [
    { key: '안과', q: '밝은눈안과 간판' },
    { key: '안과2', q: '안과 간판 시공' },
    { key: '정형외과', q: '정형외과 간판 시공' },
    { key: '피부과', q: '피부과 간판 시공' },
    { key: '당구장', q: '당구장 간판 시공' },
    { key: '오락실', q: '짱오락실 외관' },
    { key: '보드게임카페', q: '보드게임카페 레드버튼 외관' },
    { key: '만화카페', q: '만화카페 벌툰 외관' }
  ];

  for (const item of testQueries) {
    const urls = await searchBing(item.q);
    console.log(`\n=== ${item.key} ("${item.q}"): found ${urls.length} ===`);
    urls.slice(0, 3).forEach((u, i) => console.log(`  [${i}] ${u}`));
    await new Promise(r => setTimeout(r, 500));
  }
}

run();
