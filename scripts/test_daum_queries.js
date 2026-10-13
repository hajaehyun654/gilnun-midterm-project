const fs = require('fs');

async function searchDaum(query) {
  try {
    const url = 'https://search.daum.net/search?w=img&q=' + encodeURIComponent(query);
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    // Daum has thumb-url in data-src or src or in JSON
    const urls = [...html.matchAll(/https?:\/\/[^"'\s<>]+\.(?:jpg|jpeg|png)(?:\?[^"'\s<>]*)?/gi)]
      .map(m => m[0])
      .filter(u => u.includes('daumcdn.net') || u.includes('tistory') || u.includes('kakaocdn.net'));
    return [...new Set(urls)];
  } catch (err) {
    return [];
  }
}

async function run() {
  const queries = [
    '안과의원 간판',
    '정형외과 간판',
    '피부과 간판',
    '보드게임카페 간판',
    '당구장 간판',
    '짱오락실 간판',
    '만화카페 간판'
  ];
  for (const q of queries) {
    const urls = await searchDaum(q);
    console.log(`Daum "${q}": found ${urls.length} images`);
    urls.slice(0, 3).forEach((u, i) => console.log(`  [${i}] ${u}`));
    await new Promise(r => setTimeout(r, 400));
  }
}

run();
