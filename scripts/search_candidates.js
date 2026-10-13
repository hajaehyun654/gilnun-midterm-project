const fs = require('fs');

async function searchCommons(query) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=' + encodeURIComponent(query) + '&srnamespace=6&srlimit=10&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
  const data = await res.json();
  return (data.query?.search || []).map(s => s.title);
}

async function run() {
  const queries = [
    'Gangnam Station exit',
    'Hongik Univ Station exit',
    'Lotte Department Store',
    'Shinsegae Department Store',
    'E-mart store',
    'Gwangjang Market entrance',
    'Namdaemun Market gate',
    '안양 올림픽 치과',
    '한의원',
    '안과의원',
    '정형외과',
    '이비인후과',
    '피부과'
  ];
  for (const q of queries) {
    const list = await searchCommons(q);
    console.log(q, '=>', list.slice(0, 4));
  }
}
run();
