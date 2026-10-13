const fs = require('fs');

async function dl(url, name) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return;
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync('images/' + name, buf);
    console.log('Saved', name, buf.length);
  } catch (e) {
    console.error(e.message);
  }
}

async function run() {
  const list = [
    { id: 'sns_1', url: 'https://live.staticflickr.com/65535/55487434138_bd007c6153_b.jpg' },
    { id: 'sns_2', url: 'https://live.staticflickr.com/65535/55487497139_df8c4f16c7_b.jpg' },
    { id: 'sns_4', url: 'https://live.staticflickr.com/65535/55487713180_ab348e8e9a_b.jpg' },
    { id: 'sns_a', url: 'https://live.staticflickr.com/65535/55487434163_94f2ae6f68_b.jpg' },
    { id: 'sns_b', url: 'https://live.staticflickr.com/65535/55487713195_edaf1070a9_b.jpg' },
    { id: 'sns_c', url: 'https://live.staticflickr.com/65535/55487497204_014d332e74_b.jpg' },
    { id: 'sns_d', url: 'https://live.staticflickr.com/65535/55489405594_7f1429e6ee_b.jpg' }
  ];
  for (const item of list) {
    await dl(item.url, `temp_${item.id}.jpg`);
  }
}

run();
