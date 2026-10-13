const { searchCommons } = require('./find_signs');

async function getSubcats(cat) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=' + encodeURIComponent('Category:' + cat) + '&cmtype=subcat&cmlimit=100&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  return (data.query?.categorymembers || []).map(m => m.title.replace('Category:', ''));
}

async function run() {
  const cats = [
    'Restaurants in South Korea by type',
    'Shops in South Korea by type',
    'Signs in South Korea by subject',
    'Signs in South Korea by type',
    'Healthcare in South Korea',
    'Hospitals in South Korea by city'
  ];
  for (const c of cats) {
    const list = await getSubcats(c);
    console.log(`=== Category:${c} (${list.length}) ===`);
    console.log(list);
  }
}

run();
