const fs = require('fs');
const path = require('path');

async function searchDDG(q) {
  try {
    const tokenUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(q) + '&t=h_&iax=images&ia=images';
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
    const imgUrl = `https://duckduckgo.com/i.js?l=wt-wt&o=json&q=${encodeURIComponent(q)}&vqd=${vqd}&f=,,,&p=1`;
    const imgRes = await fetch(imgUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Referer': 'https://duckduckgo.com/',
        'Accept': 'application/json, text/javascript, */*; q=0.01'
      }
    });
    const data = await imgRes.json();
    return data.results || [];
  } catch (e) {
    console.error('DDG Error:', e.message);
    return [];
  }
}

async function download(url, dest) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    if (!res.ok) return 0;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 15000) return 0;
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function run() {
  const imgDir = path.join(__dirname, '..', 'images');
  const targets = [
    { id: 'eme_007', q: '정형외과의원 간판' },
    { id: 'eme_008', q: '피부과의원 간판' },
    { id: 'lei_007', q: '당구클럽 간판' },
    { id: 'lei_009', q: '짱오락실 간판' },
    { id: 'lei_010', q: '만화카페 간판' }
  ];

  for (const t of targets) {
    console.log(`\nSearching DDG for ${t.id}: "${t.q}"...`);
    const results = await searchDDG(t.q);
    console.log(`Found ${results.length} results`);
    let count = 0;
    for (let i = 0; i < results.length && count < 3; i++) {
      const r = results[i];
      console.log(`  Title: ${r.title}`);
      console.log(`  Image: ${r.image}`);
      const ext = r.image.toLowerCase().endsWith('.png') ? '.png' : '.jpg';
      const dest = path.join(imgDir, `ddg_${t.id}_${count}${ext}`);
      const sz = await download(r.image, dest);
      if (sz > 0) {
        console.log(`  -> Saved ddg_${t.id}_${count}${ext} (${sz} bytes)`);
        count++;
      }
      await new Promise(res => setTimeout(res, 500));
    }
    await new Promise(res => setTimeout(res, 1500));
  }
  console.log('\n=== FINISHED DDG DOWNLOAD ===');
}

run();
