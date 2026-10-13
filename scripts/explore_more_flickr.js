const fs = require('fs');
const path = require('path');

async function getPhotoIds(query) {
  try {
    const res = await fetch('https://www.flickr.com/search/?text=' + encodeURIComponent(query), {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const html = await res.text();
    const photoIds = [...html.matchAll(/"id":"([0-9]{9,12})"/g)].map(m => m[1]);
    return [...new Set(photoIds)];
  } catch (e) {
    return [];
  }
}

async function getPhotoUrl(id) {
  try {
    const res = await fetch(`https://www.flickr.com/photo.gne?id=${id}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const html = await res.text();
    const og = html.match(/property="og:image" content="([^"]+)"/);
    if (og) return og[1].replace(/_[a-z]\.jpg$/, '_b.jpg');
    return null;
  } catch (e) {
    return null;
  }
}

async function run() {
  const queries = ['짱오락실', '만화카페', '당구', '피부과', '정형외과'];
  for (const q of queries) {
    const ids = await getPhotoIds(q);
    console.log(`\nQuery "${q}": found ${ids.length} photo IDs`);
    console.log('IDs:', ids.slice(0, 10));
  }
}

run();
