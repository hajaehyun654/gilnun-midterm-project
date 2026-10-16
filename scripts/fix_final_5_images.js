const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, '..', 'images');

const FINAL_5 = [
  { id: 'eme_015', queries: ['항외과의원 간판', '외과의원 간판 시공', '유방외과 갑상선외과 간판'], keywords: ['외과'], exclude: ['정형외과', '성형외과', '신경외과'] },
  { id: 'res_044', queries: ['쭈꾸미 간판 시공', '낙지 간판 시공', '주꾸미볶음 맛집 외관', '낙지볶음 맛집 외관'], keywords: ['쭈꾸미', '주꾸미', '낙지'], exclude: [] },
  { id: 'eme_022', queries: ['비뇨기과 간판', '비뇨의학과 간판', '비뇨기과의원 외관'], keywords: ['비뇨'], exclude: [] },
  { id: 'eme_025', queries: ['도수치료 간판', '재활의학과 간판', '통증 재활 의원 간판'], keywords: ['도수', '재활'], exclude: [] },
  { id: 'shp_030', queries: ['이브자리 간판', '알레르망 간판', '침구 간판 시공', '이불 간판'], keywords: ['이브자리', '알레르망', '침구', '이불'], exclude: [] }
];

async function searchAllNaver(query, keywords, exclude) {
  const urls = [
    'https://search.naver.com/search.naver?where=nexearch&query=' + encodeURIComponent(query),
    'https://search.naver.com/search.naver?where=view&sm=tab_jum&query=' + encodeURIComponent(query),
    'https://m.search.naver.com/search.naver?where=m_view&sm=mtb_jum&query=' + encodeURIComponent(query)
  ];
  const matched = [];
  const seen = new Set();

  for (const u of urls) {
    try {
      const res = await fetch(u, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36' },
        signal: AbortSignal.timeout(8000)
      });
      const html = await res.text();
      const imgTagRegex = /<img[^>]+src="(https?:\/\/search\.pstatic\.net\/common\/\?src=[^"]+)"[^>]*>/gi;
      for (const m of html.matchAll(imgTagRegex)) {
        const fullTag = m[0];
        const srcUrl = m[1].replace(/&amp;/g, '&');
        if (srcUrl.includes('blogpfthumb') || srcUrl.includes('f54_54') || srcUrl.includes('f40_40')) continue;
        if (!srcUrl.includes('blogfiles.naver.net') && !srcUrl.includes('postfiles.pstatic.net') && !srcUrl.includes('ldb-phinf.pstatic.net')) continue;
        const alt = fullTag.match(/alt="([^"]*)"/i)?.[1] || '';
        if (!alt || alt === '플레이스 이미지') continue;
        if (exclude.some(ex => alt.includes(ex))) continue;
        if (!keywords.some(kw => alt.includes(kw))) continue;

        const key = srcUrl.match(/src=([^&]+)/)?.[1] || srcUrl;
        if (seen.has(key)) continue;
        seen.add(key);

        const hiRes = srcUrl.includes('&type=') ? srcUrl.replace(/&type=[^&]+/, '&type=sc960_832') : (srcUrl + '&type=sc960_832');
        matched.push({ url: hiRes, alt });
      }
      if (matched.length >= 3) break;
    } catch (e) {}
  }
  return matched;
}

async function run() {
  for (const item of FINAL_5) {
    const dest = path.join(imgDir, `${item.id}.jpg`);
    let saved = false;
    for (const q of item.queries) {
      if (saved) break;
      const cands = await searchAllNaver(q, item.keywords, item.exclude);
      for (const c of cands.slice(0, 5)) {
        try {
          const r = await fetch(c.url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
          if (!r.ok) continue;
          const buf = Buffer.from(await r.arrayBuffer());
          if (buf.length < 15000) continue;
          fs.writeFileSync(dest, buf);
          console.log(`[OK] ${item.id} (${buf.length}B) <- "${c.alt.slice(0, 50)}"`);
          saved = true;
          break;
        } catch (e) {}
      }
      await new Promise(r => setTimeout(r, 300));
    }
    if (!saved) console.log(`[WARN] Still missing ${item.id}`);
  }
}

run();
