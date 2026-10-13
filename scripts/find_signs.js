const fs = require('fs');
const path = require('path');

async function searchCommons(query, limit = 10) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=' + encodeURIComponent(query) + '&srnamespace=6&srlimit=' + limit + '&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  return (data.query?.search || []).map(s => s.title);
}

async function getImageUrl(title) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&titles=' + encodeURIComponent(title) + '&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  const p = Object.values(data.query.pages)[0];
  return p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url;
}

async function downloadFile(title, filename) {
  const imgUrl = await getImageUrl(title);
  if (!imgUrl) return false;
  const res = await fetch(imgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(__dirname, '..', 'images', filename);
  fs.writeFileSync(dest, buf);
  console.log(`Saved ${filename} (${buf.length} bytes) from ${title}`);
  return true;
}

module.exports = { searchCommons, getImageUrl, downloadFile };
