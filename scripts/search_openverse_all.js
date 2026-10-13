const fs = require('fs');
const path = require('path');

const targets = [
  { id: 'eme_005', queries: ['이비인후과', 'ENT clinic Seoul', '이비인후과의원'] },
  { id: 'eme_006', queries: ['안과', '안과의원', 'eye clinic Seoul'] },
  { id: 'eme_007', queries: ['정형외과', '정형외과의원', 'orthopedic clinic Seoul'] },
  { id: 'eme_008', queries: ['피부과', '피부과의원', 'dermatology Seoul'] },
  { id: 'eme_009', queries: ['한의원', '경희한의원', 'Korean traditional medicine clinic'] },

  { id: 'shp_004', queries: ['안경점', '안경원', '다비치안경', 'optical shop Seoul'] },
  { id: 'shp_005', queries: ['아이스크림 할인', '무인 아이스크림', '아이스크림 가게'] },
  { id: 'shp_006', queries: ['아트박스', 'ARTBOX Seoul', '문구점'] },
  { id: 'shp_009', queries: ['빨래방', '코인빨래방', 'laundromat Seoul', '코인워시'] },

  { id: 'lei_005', queries: ['방탈출', '방탈출카페', 'escape room Seoul'] },
  { id: 'lei_006', queries: ['보드게임', '보드게임카페', 'board game cafe Seoul'] },
  { id: 'lei_007', queries: ['당구장', '당구클럽', 'billiards Seoul'] },
  { id: 'lei_008', queries: ['볼링장', '락볼링장', 'bowling alley Seoul'] },
  { id: 'lei_009', queries: ['오락실', '짱오락실', 'arcade Seoul'] },
  { id: 'lei_010', queries: ['만화카페', '만화방', 'manga cafe Seoul', '놀숲'] }
];

async function searchOpenverse(q) {
  try {
    const url = 'https://api.openverse.org/v1/images/?q=' + encodeURIComponent(q) + '&page_size=10';
    const res = await fetch(url, {
      headers: { 'User-Agent': 'SignKoBot/1.0 (contact@example.com)' }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.results || [];
  } catch (e) {
    return [];
  }
}

async function run() {
  for (const t of targets) {
    console.log(`\n=== Target: ${t.id} ===`);
    let found = false;
    for (const q of t.queries) {
      const results = await searchOpenverse(q);
      if (results.length > 0) {
        console.log(`  Query "${q}" returned ${results.length} results:`);
        results.slice(0, 3).forEach((r, idx) => {
          console.log(`    [${idx}] ${r.title} --> ${r.url}`);
        });
        found = true;
        break;
      }
      await new Promise(r => setTimeout(r, 500));
    }
    if (!found) {
      console.log(`  No results found for ${t.id}`);
    }
  }
}

run();
