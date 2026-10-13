const fs = require('fs');

async function searchCommons(q) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srnamespace=6&srlimit=15&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  return (data.query?.search || []).map(s => s.title);
}

async function searchCategory(cat) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:${encodeURIComponent(cat)}&cmnamespace=6&cmlimit=30&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  return (data.query?.categorymembers || []).map(s => s.title);
}

async function run() {
  const queries = [
    '의원 간판', '병원 간판', 'clinic Seoul', 'ophthalmology Seoul', 'dermatology Seoul',
    '피부과', '안과', '정형외과', '당구장', '오락실', '만화방', 'game center Seoul'
  ];
  for (const q of queries) {
    const titles = await searchCommons(q);
    console.log(`\nQuery "${q}": ${titles.length} results`);
    titles.slice(0, 5).forEach(t => console.log('  ', t));
  }
}

run();
