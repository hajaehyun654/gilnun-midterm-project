const fs = require('fs');

async function getPhotoUrl(id) {
  try {
    const res = await fetch(`https://www.flickr.com/photo.gne?id=${id}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const html = await res.text();
    const og = html.match(/property="og:image" content="([^"]+)"/);
    if (og) return og[1].replace('_b.jpg', '_b.jpg');
    const direct = html.match(/(https:\/\/live\.staticflickr\.com\/[0-9]+\/[0-9]+_[a-f0-9]+)_b\.jpg/);
    if (direct) return direct[0];
    return null;
  } catch (e) {
    return null;
  }
}

async function test() {
  const id = '20624666356';
  const img = await getPhotoUrl(id);
  console.log('Result for ID', id, ':', img);
}

test();
