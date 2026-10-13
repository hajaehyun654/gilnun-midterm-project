const fs = require('fs');

async function searchFlickr(query) {
  try {
    const url = 'https://www.flickr.com/search/?text=' + encodeURIComponent(query);
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const html = await res.text();
    const matches = [...html.matchAll(/"id":"([0-9]{9,12})","title":"([^"]*)"/g)];
    return matches.map(m => ({ id: m[1], title: m[2] }));
  } catch(e) {
    return [];
  }
}

async function run() {
  const queries = [
    '당구장', '당구 서울', 'billiards seoul', '당구 간판',
    '짱오락실', '오락실 seoul', 'arcade seoul', 'arcade korea',
    '만화카페', '놀숲', '벌툰', 'manhwa cafe',
    '피부과 seoul', '피부과의원', 'dermatology seoul', 'skin clinic seoul',
    '정형외과', '정형외과의원', 'orthopedics seoul'
  ];

  for (const q of queries) {
    const results = await searchFlickr(q);
    console.log(`\nFlickr "${q}": found ${results.length}`);
    results.slice(0, 5).forEach(r => console.log(`  id: ${r.id} | title: "${r.title}"`));
    await new Promise(r => setTimeout(r, 400));
  }
}

run();
