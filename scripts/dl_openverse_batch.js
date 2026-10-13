const fs = require('fs');

async function dl(url, name) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) { console.error('Failed', name, res.status); return; }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync('images/' + name, buf);
    console.log('Saved', name, buf.length);
  } catch (e) {
    console.error('Error', name, e.message);
  }
}

async function run() {
  await dl('https://upload.wikimedia.org/wikipedia/commons/a/a3/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C_%EA%B0%95%EB%82%A8%EA%B5%AC_%EB%8F%84%EC%82%B0%EB%8C%80%EB%A1%9C49%EA%B8%B8_27_%EC%95%88%EA%B2%BD%EC%A0%90_%EB%A3%A9%EC%98%B5%ED%8B%B0%EC%BB%AC.jpg', 'temp_shp_004.jpg');
  await dl('https://live.staticflickr.com/90/233353649_66a9e75413_b.jpg', 'temp_shp_006.jpg');
  await dl('https://live.staticflickr.com/4605/28276641109_27b498143e_b.jpg', 'temp_shp_009.jpg');
  await dl('https://live.staticflickr.com/65535/51970245949_6b2a242db3_b.jpg', 'temp_lei_005.jpg');
  await dl('https://live.staticflickr.com/1453/24951158666_9ff3a62748_b.jpg', 'temp_lei_007.jpg');
  await dl('https://live.staticflickr.com/3757/19531039129_d14a2132c9_b.jpg', 'temp_lei_008.jpg');
  await dl('https://upload.wikimedia.org/wikipedia/commons/3/33/%EB%A7%8C%ED%99%94%EC%B9%B4%ED%8E%98.jpg', 'temp_lei_010.jpg');
}

run();
