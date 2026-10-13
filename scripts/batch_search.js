const { searchCommons, downloadFile } = require('./find_signs');

async function main() {
  const targets = [
    { cat: '이마트', q: 'E-mart branch' },
    { cat: '백화점', q: 'Lotte Department store Changwon' },
    { cat: '치과', q: 'dental clinic Korea' },
    { cat: '한의원', q: 'Korean medicine clinic' },
    { cat: '안과', q: 'eye clinic Korea' },
    { cat: '병원', q: 'Hospital Seoul building entrance' },
    { cat: '전통시장', q: 'Traditional market Korea entrance' },
    { cat: '토스트', q: 'Isaac Toast' },
    { cat: '식당간판', q: 'korean restaurant sign seoul' },
    { cat: '치킨호프', q: 'hof seoul sign' },
    { cat: '노래방', q: 'noraebang sign' },
    { cat: '당구장', q: 'billiards seoul' },
    { cat: '오락실', q: 'arcade seoul' },
    { cat: '미용실', q: 'hair salon seoul sign' }
  ];

  for (const t of targets) {
    const list = await searchCommons(t.q, 5);
    console.log(`=== ${t.cat} (${t.q}) ===`);
    list.forEach(l => console.log('  ', l));
  }
}

main();
