const fs = require('fs');

async function test() {
  const url = 'https://search.daum.net/search?w=img&q=' + encodeURIComponent('놀부부대찌개 간판');
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const html = await res.text();
  fs.writeFileSync('scripts/daum_sample.html', html);
  console.log('Saved daum_sample.html, length:', html.length);
  const matches = [...html.matchAll(/http[^"'\s<>]+\.(jpg|jpeg|png)/gi)].map(m => m[0]);
  console.log('Matches:', matches.length);
  matches.slice(0, 5).forEach(m => console.log(' ', m));
}

test();
