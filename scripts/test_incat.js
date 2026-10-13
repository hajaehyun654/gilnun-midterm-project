const { searchCommons } = require('./find_signs');

async function testIncategory() {
  const queries = [
    'incategory:"Shops in South Korea"',
    'incategory:"Street scenes in Seoul"',
    'incategory:"Streets in Seoul"',
    'incategory:"Signs in South Korea"',
    'incategory:"Restaurants in South Korea"',
    'incategory:"Food in South Korea" sign'
  ];

  for (const q of queries) {
    const res = await searchCommons(q, 10);
    console.log(`=== ${q} (${res.length}) ===`);
    res.forEach(r => console.log('  ', r));
  }
}

testIncategory();
