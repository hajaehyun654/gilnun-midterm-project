const fs = require('fs');
const path = require('path');

async function testFlickr(q) {
  try {
    const res = await fetch('https://www.flickr.com/search/?text=' + encodeURIComponent(q), {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const html = await res.text();
    const ids = [...html.matchAll(/"id":"([0-9]{9,12})"/g)].map(m => m[1]);
    return [...new Set(ids)];
  } catch(e) { return []; }
}

async function testCommons(q) {
  try {
    const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=' + encodeURIComponent(q) + '&srnamespace=6&srlimit=5&format=json';
    const res = await fetch(url, { headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' } });
    const data = await res.json();
    return (data.query?.search || []).map(s => s.title);
  } catch(e) { return []; }
}

async function run() {
  const queries = [
    '안과의원', '밝은안과', '김안과', '안과 간판',
    '정형외과 의원', '정형외과 간판', '힘찬병원',
    '피부과의원', '피부과 간판', '오라클피부과',
    '다비치안경', '안경원', '안경점 간판',
    '아이스크림 할인점', '무인 아이스크림',
    '보드게임카페', '레드버튼',
    '당구장 간판', '당구클럽',
    '볼링장 간판', '볼링센터',
    '짱오락실', '오락실 간판',
    '만화카페', '놀숲 간판'
  ];
  for (const q of queries) {
    const flickrIds = await testFlickr(q);
    const commonsTitles = await testCommons(q);
    console.log(`${q} -> Flickr: ${flickrIds.length}, Commons: ${commonsTitles.length}`);
    if (commonsTitles.length > 0) {
      console.log(`   Commons:`, commonsTitles.slice(0, 2));
    }
    await new Promise(r => setTimeout(r, 300));
  }
}
run();
