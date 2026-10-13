const { searchCommons, downloadFile } = require('./find_signs');

async function getCategoryMembers(cat, limit = 50) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=' + encodeURIComponent('Category:' + cat) + '&cmlimit=' + limit + '&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  return (data.query?.categorymembers || []).map(m => ({ title: m.title, ns: m.ns }));
}

async function run() {
  const cats = [
    'Streets in Seoul',
    'Night in Seoul',
    'Neon signs in South Korea',
    'Myeong-dong',
    'Hongdae',
    'Insadong',
    'Jongno-gu, Seoul',
    'Restaurants in Seoul',
    'Shops in Seoul'
  ];
  for (const c of cats) {
    const list = await getCategoryMembers(c, 20);
    console.log(`=== Category:${c} (${list.length}) ===`);
    list.slice(0, 10).forEach(l => console.log('  ', l.ns === 14 ? '[CAT]' : '[FILE]', l.title));
  }
}

run();
