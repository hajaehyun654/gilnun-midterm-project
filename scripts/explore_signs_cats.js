const { searchCommons } = require('./find_signs');

async function getCategoryMembers(cat, limit = 50) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=' + encodeURIComponent('Category:' + cat) + '&cmlimit=' + limit + '&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  return (data.query?.categorymembers || []).map(m => ({ title: m.title, ns: m.ns }));
}

async function run() {
  const cats = [
    'Shop signs in South Korea by type',
    'Food and drink signs in South Korea',
    'Medical buildings in South Korea',
    'Traditional medicine in South Korea',
    'Stationers in South Korea'
  ];
  for (const c of cats) {
    const list = await getCategoryMembers(c, 30);
    console.log(`=== Category:${c} (${list.length}) ===`);
    list.forEach(l => console.log('  ', l.ns === 14 ? '[CAT]' : '[FILE]', l.title));
  }
}

run();
