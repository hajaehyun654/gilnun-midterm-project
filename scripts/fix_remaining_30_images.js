const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, '..', 'images');

// 30 failed items + 14 items that used generic fallback in previous run = 44 items
const STRICT_TARGETS = [
  { id: 'res_012', queries: ['부대찌개 간판 시공', '의정부부대찌개 간판', '부대찌개 매장 외관'], keywords: ['부대찌개'] },
  { id: 'res_028', queries: ['만두집 간판 시공', '왕만두 수제만두 간판', '만두 매장 외관 간판'], keywords: ['만두'] },
  { id: 'res_031', queries: ['수제맥주 간판 시공', '생맥주 호프 간판 시공', '크래프트비어 간판'], keywords: ['맥주', '비어', '호프'] },
  { id: 'res_034', queries: ['순두부 간판 시공', '북창동순두부 매장 외관', '순두부찌개 맛집 외관'], keywords: ['순두부'] },
  { id: 'eme_014', queries: ['관광안내소 간판', '관광안내소 외관', '관광안내센터 현판'], keywords: ['관광안내'] },
  { id: 'eme_015', queries: ['외과의원 간판 시공', '항외과 외과의원 간판', '외과 병원 간판'], keywords: ['외과의원', '항외과', '외과'] },
  { id: 'eme_020', queries: ['구청 청사 외관', '시청 청사 현판', '구청 간판 시공'], keywords: ['구청', '시청'] },
  { id: 'shp_016', queries: ['위드뮤 매장', '케이타운포유 매장', '음반매장 아이돌 굿즈샵'], keywords: ['위드뮤', '케이타운', '음반', '굿즈'] },
  { id: 'shp_017', queries: ['ABC마트 간판', 'ABC마트 매장 외관', '신발매장 간판 시공'], keywords: ['ABC마트', '에이비씨마트', '신발'] },
  { id: 'lei_012', queries: ['CGV 간판 시공', '메가박스 롯데시네마 간판', '영화관 CGV 외관'], keywords: ['CGV', '메가박스', '롯데시네마', '영화관'] },
  { id: 'lei_016', queries: ['VR게임장 간판', 'VR체험존 매장', 'VR카페 간판'], keywords: ['VR', '브이알'] },
  { id: 'lei_020', queries: ['서울역 KTX 역사 외관', '기차역 KTX 간판', '철도역 역사 간판'], keywords: ['서울역', '기차역', 'KTX', '역사'] },

  // Batch 2 items needing strict keyword match
  { id: 'res_035', queries: ['삼계탕 간판 시공', '토속촌 삼계탕 외관', '영양삼계탕 간판'], keywords: ['삼계탕'] },
  { id: 'res_037', queries: ['횟집 간판 시공', '활어회 수산 간판 시공'], keywords: ['횟집', '수산', '활어회'] },
  { id: 'res_038', queries: ['김치찌개 간판 시공', '두루치기 김치찌개 전문점 외관'], keywords: ['김치찌개', '두루치기'] },
  { id: 'res_040', queries: ['추어탕 간판 시공', '남원추어탕 간판 외관'], keywords: ['추어탕'] },
  { id: 'res_041', queries: ['오리구이 간판 시공', '유황오리 오리주물럭 간판'], keywords: ['오리'] },
  { id: 'res_043', queries: ['조개구이 간판 시공', '조개구이 매장 외관'], keywords: ['조개'] },
  { id: 'res_044', queries: ['낙지볶음 간판 시공', '쭈꾸미볶음 주꾸미 간판 시공'], keywords: ['낙지', '쭈꾸미', '주꾸미'] },
  { id: 'res_050', queries: ['무인카페 간판 시공', '24시 무인카페 만월경 외관'], keywords: ['무인카페', '만월경'] },
  { id: 'eme_021', queries: ['산부인과 간판 시공', '여성의원 산부인과의원 간판'], keywords: ['산부인과', '여성의원'] },
  { id: 'eme_022', queries: ['비뇨의학과 간판 시공', '비뇨기과 간판 시공'], keywords: ['비뇨'] },
  { id: 'eme_025', queries: ['재활의학과 간판 시공', '도수치료 정형외과 간판 시공'], keywords: ['재활의학과', '도수치료'] },
  { id: 'shp_026', queries: ['옷수선 간판 시공', '명품수선 수선집 간판'], keywords: ['수선'] },
  { id: 'shp_028', queries: ['과일가게 간판 시공', '청과 과일 매장 간판'], keywords: ['과일', '청과'] },
  { id: 'shp_029', queries: ['건어물 간판 시공', '건어물 매장 외관'], keywords: ['건어물'] },
  { id: 'shp_030', queries: ['이불가게 침구 간판 시공', '이브자리 알레르망 매장 간판'], keywords: ['이불', '침구', '이브자리', '알레르망'] },
  { id: 'shp_031', queries: ['현대시티아울렛 외관', '롯데아울렛 신세계아울렛 외관 간판'], keywords: ['아울렛'] },
  { id: 'shp_032', queries: ['고투몰 지하상가 매장', '강남역 지하쇼핑센터 옷가게'], keywords: ['지하상가', '고투몰', '지하쇼핑'] },
  { id: 'shp_033', queries: ['여성안심택배함 설치', '무인택배함 안심택배함'], keywords: ['택배함', '안심택배'] },
  { id: 'shp_034', queries: ['전기차 충전소 표지판 설치', '셀프주유소 간판 시공'], keywords: ['충전소', '주유소', '전기차'] },
  { id: 'shp_035', queries: ['분리수거장 안내판 설치', '재활용 정거장 분리배출장'], keywords: ['분리수거', '재활용', '분리배출'] },
  { id: 'lei_024', queries: ['스터디카페 간판 시공', '24시 스터디카페 외관 간판'], keywords: ['스터디카페'] },
  { id: 'lei_025', queries: ['독서실 간판 시공', '프리미엄 독서실 간판'], keywords: ['독서실'] },
  { id: 'lei_026', queries: ['바버샵 간판 시공', '이용원 이발소 간판'], keywords: ['바버샵', '이용원', '이발소'] },
  { id: 'lei_027', queries: ['더풋샵 마사지 간판 시공', '에스테틱 피부관리 간판 시공'], keywords: ['풋샵', '마사지', '에스테틱', '피부관리'] },
  { id: 'lei_028', queries: ['사주카페 타로 간판 시공', '타로카페 철학관 간판'], keywords: ['사주', '타로', '철학관'] },
  { id: 'lei_029', queries: ['고양이카페 간판 시공', '애견카페 간판 시공'], keywords: ['고양이카페', '애견카페', '고양이', '애견'] },
  { id: 'lei_030', queries: ['향수공방 반지공방 간판 시공', '공방 원데이클래스 간판 시공'], keywords: ['공방', '반지대학'] },
  { id: 'lei_031', queries: ['클라이밍 간판 시공', '더클라임 실내클라이밍 암장'], keywords: ['클라이밍', '더클라임', '암장'] },
  { id: 'lei_032', queries: ['실내양궁장 간판 시공', '스트라이크존 스크린야구장 간판'], keywords: ['양궁', '스크린야구', '스트라이크존'] },
  { id: 'lei_033', queries: ['롤러장 롤러스케이트장 간판', '롤러스케이트장 매장'], keywords: ['롤러'] },
  { id: 'lei_034', queries: ['한복대여 간판 시공', '경복궁 한복대여점 외관'], keywords: ['한복'] },
  { id: 'lei_035', queries: ['모텔 호텔 간판 시공', '숙박 부티크호텔 간판 시공'], keywords: ['모텔', '호텔', '숙박'] }
];

async function searchEndpoints(query, keywords) {
  const endpoints = [
    {
      url: 'https://m.search.naver.com/search.naver?where=m_view&sm=mtb_jum&query=' + encodeURIComponent(query),
      ua: 'Mozilla/5.0 (Linux; Android 14; SM-S928N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Mobile Safari/537.36'
    },
    {
      url: 'https://search.naver.com/search.naver?where=view&sm=tab_jum&query=' + encodeURIComponent(query),
      ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
    }
  ];

  const matched = [];
  const seen = new Set();

  for (const ep of endpoints) {
    try {
      const res = await fetch(ep.url, {
        headers: { 'User-Agent': ep.ua },
        signal: AbortSignal.timeout(8000)
      });
      const html = await res.text();
      const imgTagRegex = /<img[^>]+src="(https?:\/\/search\.pstatic\.net\/common\/\?src=[^"]+)"[^>]*>/gi;

      for (const m of html.matchAll(imgTagRegex)) {
        const fullTag = m[0];
        const srcUrl = m[1].replace(/&amp;/g, '&');
        if (
          srcUrl.includes('blogpfthumb') ||
          srcUrl.includes('f54_54') ||
          srcUrl.includes('f40_40') ||
          (!srcUrl.includes('blogfiles.naver.net') &&
           !srcUrl.includes('postfiles.pstatic.net') &&
           !srcUrl.includes('ldb-phinf.pstatic.net') &&
           !srcUrl.includes('pup-review-phinf.pstatic.net'))
        ) {
          continue;
        }

        const altMatch = fullTag.match(/alt="([^"]*)"/i);
        const altText = altMatch ? altMatch[1] : '';
        if (!altText || altText === '플레이스 이미지' || altText.includes('성형외과')) continue;

        const hasKeyword = keywords.some(kw => altText.toLowerCase().includes(kw.toLowerCase()));
        if (!hasKeyword) continue;

        const key = srcUrl.match(/src=([^&]+)/)?.[1] || srcUrl;
        if (seen.has(key)) continue;
        seen.add(key);

        const hiRes = srcUrl.includes('&type=')
          ? srcUrl.replace(/&type=[^&]+/, '&type=sc960_832')
          : (srcUrl + '&type=sc960_832');

        const hasSignWord = altText.includes('간판') || altText.includes('외관') || altText.includes('표지판') || altText.includes('시공');
        if (hasSignWord) {
          matched.unshift({ url: hiRes, alt: altText });
        } else {
          matched.push({ url: hiRes, alt: altText });
        }
      }
      if (matched.length >= 3) break;
    } catch (e) {
      // continue to next endpoint
    }
  }
  return matched;
}

async function downloadBuffer(url, dest) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return 0;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 15000) return 0;
    const isJpeg = buf[0] === 0xFF && buf[1] === 0xD8;
    const isPng = buf[0] === 0x89 && buf[1] === 0x50;
    if (!isJpeg && !isPng) return 0;
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function main() {
  console.log(`=== Strictly Verifying & Downloading ${STRICT_TARGETS.length} Signboard Images ===\n`);
  let ok = 0;

  for (let i = 0; i < STRICT_TARGETS.length; i++) {
    const t = STRICT_TARGETS[i];
    const dest = path.join(imgDir, `${t.id}.jpg`);
    let saved = false;

    for (const q of t.queries) {
      if (saved) break;
      const candidates = await searchEndpoints(q, t.keywords);
      for (const c of candidates.slice(0, 5)) {
        const sz = await downloadBuffer(c.url, dest);
        if (sz >= 15000) {
          console.log(`[${i + 1}/${STRICT_TARGETS.length}] [OK] ${t.id} (${sz}B) <- "${c.alt.slice(0, 48)}"`);
          saved = true;
          ok++;
          break;
        }
      }
      await new Promise(r => setTimeout(r, 350));
    }

    if (!saved) {
      console.warn(`[${i + 1}/${STRICT_TARGETS.length}] [FAIL] ${t.id}`);
    }
  }

  console.log(`\n=== Completed: ${ok}/${STRICT_TARGETS.length} strictly matched! ===`);
}

main();
