const fs = require('fs');
const path = require('path');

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

async function getCommonsUrl(title) {
  try {
    const url = 'https://commons.wikimedia.org/w/api.php?action=query&titles=' + encodeURIComponent(title) + '&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json';
    const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
    const data = await res.json();
    const p = Object.values(data.query.pages)[0];
    return p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url;
  } catch(e) {
    return null;
  }
}

async function download(url, dest) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return 0;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 10000) return 0;
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function searchFlickr(q) {
  try {
    const res = await fetch('https://www.flickr.com/search/?text=' + encodeURIComponent(q), {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const html = await res.text();
    const ids = [...html.matchAll(/"id":"([0-9]{9,12})"/g)].map(m => m[1]);
    return [...new Set(ids)];
  } catch(e) { return []; }
}

async function run() {
  const imgDir = path.join(__dirname, '..', 'images');

  // 1. Ice cream from commons
  const iceFiles = [
    'File:더조은 아이스크림 할인점(강원도 홍천군 홍천읍 갈마로 8)IMG 3908.jpg',
    'File:2020-03-31 12.45.03 횡성군 횡성읍 아이스크림 할인점.jpg'
  ];
  for (let i = 0; i < iceFiles.length; i++) {
    const u = await getCommonsUrl(iceFiles[i]);
    if (u) {
      const dest = path.join(imgDir, `cand_icecream_${i}.jpg`);
      const sz = await download(u, dest);
      console.log(`Saved ice cream ${i}: ${sz} bytes`);
    }
  }

  // 2. Himchan Hospital (정형외과)
  const himchanUrl = await getCommonsUrl('File:Himchan Hospital.jpg');
  if (himchanUrl) {
    const sz = await download(himchanUrl, path.join(imgDir, 'cand_himchan.jpg'));
    console.log(`Saved Himchan Hospital: ${sz} bytes`);
  }

  // 3. Eye clinic (김안과, 밝은안과)
  const eyeIds = await searchFlickr('김안과');
  for (let i = 0; i < Math.min(eyeIds.length, 3); i++) {
    const u = await getPhotoUrl(eyeIds[i]);
    if (u) {
      const sz = await download(u, path.join(imgDir, `cand_eye_${i}.jpg`));
      console.log(`Saved Eye ${i}: ${sz} bytes`);
    }
    await new Promise(r => setTimeout(r, 400));
  }

  // 4. Optical shop (다비치안경, 안경원)
  const optIds = await searchFlickr('다비치안경');
  for (let i = 0; i < Math.min(optIds.length, 3); i++) {
    const u = await getPhotoUrl(optIds[i]);
    if (u) {
      const sz = await download(u, path.join(imgDir, `cand_opt_${i}.jpg`));
      console.log(`Saved Opt ${i}: ${sz} bytes`);
    }
    await new Promise(r => setTimeout(r, 400));
  }

  // 5. Billiards (당구장 간판, 당구클럽)
  const bilIds = await searchFlickr('당구클럽');
  for (let i = 0; i < Math.min(bilIds.length, 3); i++) {
    const u = await getPhotoUrl(bilIds[i]);
    if (u) {
      const sz = await download(u, path.join(imgDir, `cand_bil_${i}.jpg`));
      console.log(`Saved Billiards ${i}: ${sz} bytes`);
    }
    await new Promise(r => setTimeout(r, 400));
  }

  // 6. Bowling (볼링센터)
  const bowlIds = await searchFlickr('볼링센터');
  for (let i = 0; i < Math.min(bowlIds.length, 3); i++) {
    const u = await getPhotoUrl(bowlIds[i]);
    if (u) {
      const sz = await download(u, path.join(imgDir, `cand_bowl_${i}.jpg`));
      console.log(`Saved Bowling ${i}: ${sz} bytes`);
    }
    await new Promise(r => setTimeout(r, 400));
  }

  // 7. Arcade (짱오락실)
  const arcIds = await searchFlickr('짱오락실');
  for (let i = 0; i < Math.min(arcIds.length, 3); i++) {
    const u = await getPhotoUrl(arcIds[i]);
    if (u) {
      const sz = await download(u, path.join(imgDir, `cand_arc_${i}.jpg`));
      console.log(`Saved Arcade ${i}: ${sz} bytes`);
    }
    await new Promise(r => setTimeout(r, 400));
  }

  // 8. Board game (보드게임카페)
  const bgIds = await searchFlickr('보드게임카페');
  for (let i = 0; i < Math.min(bgIds.length, 2); i++) {
    const u = await getPhotoUrl(bgIds[i]);
    if (u) {
      const sz = await download(u, path.join(imgDir, `cand_bg_${i}.jpg`));
      console.log(`Saved BoardGame ${i}: ${sz} bytes`);
    }
    await new Promise(r => setTimeout(r, 400));
  }

  // 9. Comic cafe (만화카페)
  const comicIds = await searchFlickr('만화카페');
  for (let i = 0; i < Math.min(comicIds.length, 3); i++) {
    const u = await getPhotoUrl(comicIds[i]);
    if (u) {
      const sz = await download(u, path.join(imgDir, `cand_comic_${i}.jpg`));
      console.log(`Saved Comic ${i}: ${sz} bytes`);
    }
    await new Promise(r => setTimeout(r, 400));
  }
}

run();
