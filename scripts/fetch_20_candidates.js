const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const imgDir = path.join(rootDir, 'images');
const scratchDir = 'C:\\Users\\wogus\\.gemini\\antigravity-cli\\brain\\c8cba5fa-0e3c-41e9-a0f8-7445b2f60dad\\scratch';
const candDir = path.join(scratchDir, 'cands');
if (!fs.existsSync(candDir)) fs.mkdirSync(candDir, { recursive: true });

// 1. Copy res_012.jpg (간장게장 round sign) -> res_036.jpg
fs.copyFileSync(path.join(imgDir, 'res_012.jpg'), path.join(imgDir, 'res_036.jpg'));
console.log('Copied res_012.jpg -> res_036.jpg (간장게장 sign)');

// 2. Copy test_tanghulu_0.jpg (왕가반점 Chinese restaurant sign) -> res_014.jpg
const tang0 = path.join(scratchDir, 'test_tanghulu_0.jpg');
if (fs.existsSync(tang0)) {
  fs.copyFileSync(tang0, path.join(imgDir, 'res_014.jpg'));
  console.log('Copied test_tanghulu_0.jpg -> res_014.jpg (왕가반점 중국집 sign)');
}

const TARGET_20 = [
  { id: 'res_012', q: '땅스부대찌개 매장 외관', kw: ['부대찌개'] },
  { id: 'res_029', q: '명랑핫도그 매장 외관 간판', kw: ['명랑', '핫도그'] },
  { id: 'res_031', q: '생활맥주 매장 외관 간판', kw: ['맥주'] },
  { id: 'eme_012', q: '주민센터 행정복지센터 입구 현판 외관', kw: ['주민센터', '행정복지'] },
  { id: 'eme_013', q: '우체국 건물 입구 간판 외관', kw: ['우체국'] },
  { id: 'eme_018', q: '출입국외국인청 건물 입구 현판', kw: ['출입국', '외국인'] },
  { id: 'shp_014', q: '철물점 열쇠 매장 외관 간판', kw: ['철물', '열쇠'] },
  { id: 'shp_019', q: 'KT플라자 T월드 유플러스 대리점 외관 간판', kw: ['대리점', '플라자', '유플러스', 'T월드', '통신'] },
  { id: 'shp_023', q: '공영주차장 입구 표지판 외관', kw: ['주차장'] },
  { id: 'res_042', q: '탕화쿵푸 마라탕 양꼬치 매장 외관 간판', kw: ['마라탕', '양꼬치'] },
  { id: 'res_043', q: '조개구이 조개창고 매장 외관 간판', kw: ['조개'] },
  { id: 'res_050', q: '무인카페 만월경 매장 외관', kw: ['만월경', '무인카페'] },
  { id: 'eme_021', q: '산부인과의원 여성의원 병원 간판 외관', kw: ['산부인과', '여성의원'] },
  { id: 'eme_023', q: '마취통증의학과의원 신경외과의원 간판 외관', kw: ['통증', '신경외과'] },
  { id: 'eme_024', q: '정신건강의학과의원 간판 외관', kw: ['정신건강'] },
  { id: 'eme_026', q: '보건소 건물 입구 간판 외관', kw: ['보건소'] },
  { id: 'shp_029', q: '막내딸건어물 건어물 가게 매장 외관', kw: ['건어물'] },
  { id: 'lei_027', q: '더풋샵 마사지 매장 외관 간판', kw: ['더풋샵', '풋샵', '마사지', '에스테틱'] },
  { id: 'lei_034', q: '경복궁 한복대여 매장 외관 간판', kw: ['한복'] },
  { id: 'lei_035', q: '모텔 숙박 간판 외관', kw: ['모텔', '숙박', '호텔'] }
];

async function fetchCandidates(item) {
  const urls = [
    'https://search.naver.com/search.naver?where=nexearch&query=' + encodeURIComponent(item.q),
    'https://m.search.naver.com/search.naver?where=m_view&sm=mtb_jum&query=' + encodeURIComponent(item.q)
  ];
  const list = [];
  const seen = new Set();

  for (const u of urls) {
    try {
      const res = await fetch(u, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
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
        if (!item.kw.some(k => alt.includes(k))) continue;

        const key = srcUrl.match(/src=([^&]+)/)?.[1] || srcUrl;
        if (seen.has(key)) continue;
        seen.add(key);

        const hiRes = srcUrl.includes('&type=') ? srcUrl.replace(/&type=[^&]+/, '&type=sc960_832') : (srcUrl + '&type=sc960_832');
        list.push({ url: hiRes, alt });
      }
      if (list.length >= 6) break;
    } catch (e) {}
  }
  return list;
}

async function run() {
  for (const item of TARGET_20) {
    const cands = await fetchCandidates(item);
    let saved = 0;
    for (let i = 0; i < cands.length && saved < 4; i++) {
      try {
        const r = await fetch(cands[i].url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        if (!r.ok) continue;
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length < 15000) continue;
        const isJpeg = buf[0] === 0xFF && buf[1] === 0xD8;
        const isPng = buf[0] === 0x89 && buf[1] === 0x50;
        if (!isJpeg && !isPng) continue;
        fs.writeFileSync(path.join(candDir, `${item.id}_${saved}.jpg`), buf);
        saved++;
      } catch (e) {}
    }
    console.log(`${item.id}: saved ${saved} candidates`);
    await new Promise(r => setTimeout(r, 250));
  }
}

run();
