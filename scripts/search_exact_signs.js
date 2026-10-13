const fs = require('fs');

async function searchFlickr(text) {
  try {
    const url = 'https://www.flickr.com/search/?text=' + encodeURIComponent(text);
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } });
    const html = await res.text();
    const ids = [...html.matchAll(/"id":"([0-9]{9,12})"/g)].map(m => m[1]);
    return [...new Set(ids)];
  } catch (e) {
    return [];
  }
}

async function run() {
  const queries = [
    '정형외과 간판',
    '정형외과의원',
    '피부과 간판',
    '피부과의원',
    '당구장 간판',
    '당구장',
    '만화카페 간판',
    '만화카페',
    '짱오락실'
  ];
  for (const q of queries) {
    const ids = await searchFlickr(q);
    console.log(`Query "${q}" => ${ids.length} results: ${ids.slice(0, 5).join(', ')}`);
  }
}

run();
