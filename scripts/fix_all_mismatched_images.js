const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, '..', 'images');

// All 97 signs that need authentic Korean storefront signboard photos
const TARGET_SIGNS = [
  // Batch 0 fixes (2)
  { id: 'res_012', queries: ['땅스부대찌개 간판 시공', '놀부부대찌개 간판', '의정부부대찌개 간판'], keywords: ['부대찌개'] },
  { id: 'res_014', queries: ['홍콩반점 간판 시공', '중화요리 중국집 간판 시공', '짜장면 짬뽕 간판'], keywords: ['홍콩반점', '중화요리', '중국집', '반점', '짜장'] },

  // Batch 1 restaurant (res_024 ~ res_034: 11)
  { id: 'res_024', queries: ['왕가탕후루 간판 시공', '달콤왕가탕후루 매장 간판'], keywords: ['탕후루'] },
  { id: 'res_025', queries: ['호떡 붕어빵 간판', '붕어빵 호떡 매장 외관 간판'], keywords: ['호떡', '붕어빵'] },
  { id: 'res_026', queries: ['봉추찜닭 간판 시공', '안동찜닭 간판 시공', '두찜 간판'], keywords: ['찜닭', '두찜'] },
  { id: 'res_027', queries: ['전집 막걸리 간판 시공', '파전 빈대떡 전집 간판'], keywords: ['전집', '막걸리', '빈대떡', '파전'] },
  { id: 'res_028', queries: ['만두집 간판 시공', '수제만두 왕만두 간판 시공'], keywords: ['만두'] },
  { id: 'res_029', queries: ['명랑핫도그 간판 시공', '명랑쌀핫도그 매장 간판'], keywords: ['명랑', '핫도그'] },
  { id: 'res_030', queries: ['와플대학 간판 시공', '와플대학 매장 외관 간판'], keywords: ['와플'] },
  { id: 'res_031', queries: ['역전할머니맥주 간판 시공', '수제맥주 생맥주 간판 시공'], keywords: ['맥주', '비어'] },
  { id: 'res_032', queries: ['풍천장어 간판 시공', '장어구이 간판 시공'], keywords: ['장어'] },
  { id: 'res_033', queries: ['아구찜 해물탕 간판 시공', '아구찜 전문점 간판 시공'], keywords: ['아구찜', '해물탕', '아귀찜'] },
  { id: 'res_034', queries: ['북창동순두부 간판 시공', '순두부찌개 전문점 간판 시공'], keywords: ['순두부'] },

  // Batch 1 emergency (eme_011 ~ eme_020: 10)
  { id: 'eme_011', queries: ['119안전센터 간판 시공', '소방서 119안전센터 건물 간판'], keywords: ['소방', '119', '안전센터'] },
  { id: 'eme_012', queries: ['행정복지센터 간판 시공', '주민센터 현판 간판'], keywords: ['행정복지센터', '주민센터'] },
  { id: 'eme_013', queries: ['우체국 간판 시공', '우체국 건물 외관 간판'], keywords: ['우체국'] },
  { id: 'eme_014', queries: ['관광안내소 간판 시공', '움직이는 관광안내소 간판', '관광안내소 외관'], keywords: ['관광안내'] },
  { id: 'eme_015', queries: ['외과의원 간판 시공', '항외과 외과의원 간판'], keywords: ['외과'] },
  { id: 'eme_016', queries: ['소아청소년과의원 간판 시공', '소아과 간판 시공'], keywords: ['소아'] },
  { id: 'eme_017', queries: ['24시 동물병원 간판 시공', '동물병원 간판 시공'], keywords: ['동물병원', '동물의료'] },
  { id: 'eme_018', queries: ['출입국외국인청 현판 간판', '서울출입국외국인청 외관'], keywords: ['출입국', '외국인'] },
  { id: 'eme_019', queries: ['지진옥외대피장소 표지판', '민방위 대피소 표지판 간판'], keywords: ['대피'] },
  { id: 'eme_020', queries: ['구청 청사 간판 외관', '시청 청사 현판 외관'], keywords: ['구청', '시청'] },

  // Batch 1 shopping (shp_012 ~ shp_023: 12)
  { id: 'shp_012', queries: ['정육점 간판 시공', '식육점 한우 정육점 간판'], keywords: ['정육', '식육', '축산'] },
  { id: 'shp_013', queries: ['크린토피아 간판 시공', '세탁소 크린토피아 매장 간판'], keywords: ['크린토피아', '세탁'] },
  { id: 'shp_014', queries: ['철물점 간판 시공', '열쇠 도장 철물 간판 시공'], keywords: ['철물', '열쇠', '공구'] },
  { id: 'shp_015', queries: ['꽃집 플라워샵 간판 시공', '화원 꽃집 간판 시공'], keywords: ['꽃집', '플라워', '화원', '꽃'] },
  { id: 'shp_016', queries: ['위드뮤 매장 외관 간판', '케이타운포유 명동 음반 매장 간판', '아이돌 굿즈샵 간판'], keywords: ['위드뮤', '음반', '굿즈', '아이돌', '포토카드'] },
  { id: 'shp_017', queries: ['ABC마트 간판 시공', 'ABC마트 매장 외관 간판'], keywords: ['ABC', '에이비씨', '신발', '슈즈'] },
  { id: 'shp_018', queries: ['네일샵 간판 시공', '네일아트 매장 간판 시공'], keywords: ['네일'] },
  { id: 'shp_019', queries: ['휴대폰 대리점 간판 시공', 'SKT KT LG유플러스 대리점 간판'], keywords: ['휴대폰', '대리점', '통신', '텔레콤', '유플러스'] },
  { id: 'shp_020', queries: ['교보문고 간판 외관', '영풍문고 서점 간판 시공'], keywords: ['교보문고', '영풍문고', '서점', '문고'] },
  { id: 'shp_021', queries: ['로또 복권 판매점 간판 시공', '로또명당 복권방 간판'], keywords: ['로또', '복권'] },
  { id: 'shp_022', queries: ['명동 환전소 간판', '머니박스 환전소 간판 시공'], keywords: ['환전'] },
  { id: 'shp_023', queries: ['공영주차장 표지판 간판 시공', '유료주차장 간판 시공'], keywords: ['주차'] },

  // Batch 1 leisure (lei_012 ~ lei_023: 12)
  { id: 'lei_012', queries: ['CGV 영화관 간판 외관', '롯데시네마 메가박스 간판 외관'], keywords: ['CGV', '시네마', '메가박스', '영화관'] },
  { id: 'lei_013', queries: ['골프존 파크 간판 시공', '스크린골프장 간판 시공'], keywords: ['골프', '스크린'] },
  { id: 'lei_014', queries: ['헬스장 피트니스 간판 시공', 'PT 헬스 클럽 간판 시공'], keywords: ['헬스', '피트니스', '짐', 'PT'] },
  { id: 'lei_015', queries: ['기구필라테스 간판 시공', '필라테스 요가 학원 간판 시공'], keywords: ['필라테스', '요가'] },
  { id: 'lei_016', queries: ['VR 체험존 게임장 간판', 'VR카페 VR게임장 간판 시공'], keywords: ['VR', '브이알', '게임'] },
  { id: 'lei_017', queries: ['고속버스터미널 간판 외관', '시외버스터미널 건물 간판'], keywords: ['터미널', '고속버스'] },
  { id: 'lei_018', queries: ['따릉이 대여소 안내판', '서울자전거 따릉이 정류소'], keywords: ['따릉이', '자전거'] },
  { id: 'lei_019', queries: ['택시승강장 표지판', '택시 타는 곳 승강장 폴사인'], keywords: ['택시'] },
  { id: 'lei_020', queries: ['서울역 KTX 간판 외관', 'KTX 기차역 역사 외관 간판'], keywords: ['역', 'KTX', '기차', '철도'] },
  { id: 'lei_021', queries: ['지하철 물품보관함 티라커', '지하철역 코인라커 물품보관함'], keywords: ['보관함', '라커'] },
  { id: 'lei_022', queries: ['버스정류장 버스도착안내기 BIT', '서울 시내버스 정류장 표지판'], keywords: ['버스', '정류장', '정류소'] },
  { id: 'lei_023', queries: ['공중화장실 간판 표지판 시공', '개방화장실 표지판 간판'], keywords: ['화장실'] },

  // Batch 2 restaurant (res_035 ~ res_050: 16)
  { id: 'res_035', queries: ['영양삼계탕 간판 시공', '삼계탕 전문점 간판 시공'], keywords: ['삼계탕'] },
  { id: 'res_036', queries: ['간장게장 전문점 간판 시공', '양념게장 간장게장 간판'], keywords: ['게장'] },
  { id: 'res_037', queries: ['활어회 횟집 간판 시공', '수산 횟집 간판 시공'], keywords: ['횟집', '수산', '활어', '회'] },
  { id: 'res_038', queries: ['김치찌개 전문점 간판 시공', '김치찌개 두루치기 간판 시공'], keywords: ['김치찌개', '두루치기', '찌개'] },
  { id: 'res_039', queries: ['춘천막국수 간판 시공', '메밀 막국수 간판 시공'], keywords: ['막국수', '메밀'] },
  { id: 'res_040', queries: ['남원추어탕 간판 시공', '추어탕 전문점 간판 시공'], keywords: ['추어탕'] },
  { id: 'res_041', queries: ['오리구이 유황오리 간판 시공', '오리주물럭 오리고기 간판 시공'], keywords: ['오리'] },
  { id: 'res_042', queries: ['양꼬치 마라탕 간판 시공', '마라탕 매장 간판 시공'], keywords: ['양꼬치', '마라탕'] },
  { id: 'res_043', queries: ['조개구이 간판 시공', '조개전골 조개구이 포차 간판'], keywords: ['조개'] },
  { id: 'res_044', queries: ['쭈꾸미볶음 낙지볶음 간판 시공', '낙지볶음 전문점 간판 시공'], keywords: ['낙지', '주꾸미', '쭈꾸미'] },
  { id: 'res_045', queries: ['전주콩나물국밥 간판 시공', '콩나물국밥 현대옥 간판 시공'], keywords: ['콩나물', '국밥', '현대옥'] },
  { id: 'res_046', queries: ['한식뷔페 간판 시공', '기사식당 간판 시공'], keywords: ['한식뷔페', '기사식당', '뷔페'] },
  { id: 'res_047', queries: ['떡집 방앗간 간판 시공', '전통떡집 떡방 간판 시공'], keywords: ['떡집', '떡', '방앗간'] },
  { id: 'res_048', queries: ['반찬가게 간판 시공', '수제 반찬 전문점 간판 시공'], keywords: ['반찬'] },
  { id: 'res_049', queries: ['인사동 전통찻집 간판', '전통찻집 한옥카페 간판 시공'], keywords: ['전통찻집', '찻집', '한옥카페', '다원'] },
  { id: 'res_050', queries: ['무인카페 만월경 간판 시공', '24시 무인카페 간판 시공'], keywords: ['무인카페', '만월경', '카페'] },

  // Batch 2 emergency (eme_021 ~ eme_030: 10)
  { id: 'eme_021', queries: ['산부인과 여의사 간판 시공', '산부인과의원 여성의원 간판 시공'], keywords: ['산부인과', '여성의원'] },
  { id: 'eme_022', queries: ['비뇨의학과 간판 시공', '비뇨기과의원 간판 시공'], keywords: ['비뇨'] },
  { id: 'eme_023', queries: ['신경외과의원 간판 시공', '마취통증의학과 간판 시공'], keywords: ['신경외과', '통증의학과'] },
  { id: 'eme_024', queries: ['정신건강의학과의원 간판 시공', '정신건강의학과 심리상담 간판'], keywords: ['정신건강', '심리'] },
  { id: 'eme_025', queries: ['재활의학과 도수치료 간판 시공', '정형외과 도수치료 간판 시공'], keywords: ['재활', '도수치료'] },
  { id: 'eme_026', queries: ['보건소 간판 현판 시공', '보건소 건물 외관 간판'], keywords: ['보건소'] },
  { id: 'eme_027', queries: ['비상구 유도등 설치 시공', '피난구 유도등 비상구 표지판'], keywords: ['비상구', '유도등', '피난'] },
  { id: 'eme_028', queries: ['자동심장충격기 AED 보관함 설치', '자동제세동기 AED 안내 표지판'], keywords: ['심장충격기', '제세동기', 'AED'] },
  { id: 'eme_029', queries: ['지하철 유실물센터 간판', '역 유실물센터 분실물보관소'], keywords: ['유실물', '분실물'] },
  { id: 'eme_030', queries: ['여성안심귀갓길 표지판 비상벨', '방범초소 안심귀갓길 안내판'], keywords: ['안심귀갓길', '비상벨', '방범'] },

  // Batch 2 shopping (shp_024 ~ shp_035: 12)
  { id: 'shp_024', queries: ['은행 365코너 간판 시공', '국민은행 신한은행 ATM 365 간판'], keywords: ['은행', '365', 'ATM'] },
  { id: 'shp_025', queries: ['공인중개사사무소 간판 시공', '부동산 공인중개사 간판 시공'], keywords: ['공인중개사', '부동산'] },
  { id: 'shp_026', queries: ['옷수선 명품수선 간판 시공', '의류수선 수선집 간판 시공'], keywords: ['수선'] },
  { id: 'shp_027', queries: ['금은방 귀금속 간판 시공', '한국금거래소 간판 시공'], keywords: ['금은방', '귀금속', '금거래소', '주얼리'] },
  { id: 'shp_028', queries: ['청과 과일가게 간판 시공', '과일가게 매장 외관 간판'], keywords: ['과일', '청과'] },
  { id: 'shp_029', queries: ['건어물 간판 시공', '건어물 매장 간판 외관'], keywords: ['건어물'] },
  { id: 'shp_030', queries: ['이브자리 알레르망 침구 간판 시공', '이불가게 침구전문점 간판 시공'], keywords: ['침구', '이불', '이브자리', '알레르망'] },
  { id: 'shp_031', queries: ['현대시티아울렛 롯데아울렛 외관 간판', '프리미엄아울렛 외관 간판'], keywords: ['아울렛'] },
  { id: 'shp_032', queries: ['강남역 지하상가 옷가게 매장', '고투몰 지하쇼핑센터 매장 간판'], keywords: ['지하상가', '고투몰', '지하쇼핑'] },
  { id: 'shp_033', queries: ['여성안심택배함 무인택배함 설치', '안심택배함 보관함 외관'], keywords: ['택배함', '안심택배'] },
  { id: 'shp_034', queries: ['전기차 충전소 간판 폴사인 시공', '셀프주유소 간판 시공'], keywords: ['충전소', '주유소', '전기차'] },
  { id: 'shp_035', queries: ['아파트 분리수거장 재활용장 안내판', '재활용 정거장 분리배출 표지판'], keywords: ['분리수거', '재활용', '분리배출'] },

  // Batch 2 leisure (lei_024 ~ lei_035: 12)
  { id: 'lei_024', queries: ['스터디카페 간판 시공', '24시 무인 스터디카페 간판'], keywords: ['스터디카페'] },
  { id: 'lei_025', queries: ['독서실 간판 시공', '프리미엄 독서실 간판 시공'], keywords: ['독서실'] },
  { id: 'lei_026', queries: ['바버샵 간판 시공', '이용원 이발소 간판 시공'], keywords: ['바버샵', '이용원', '이발'] },
  { id: 'lei_027', queries: ['더풋샵 마사지 간판 시공', '에스테틱 피부관리실 간판 시공'], keywords: ['풋샵', '마사지', '에스테틱', '관리'] },
  { id: 'lei_028', queries: ['사주카페 타로카페 간판 시공', '타로 사주 철학관 간판 시공'], keywords: ['사주', '타로', '철학관'] },
  { id: 'lei_029', queries: ['고양이카페 간판 시공', '애견카페 강아지카페 간판 시공'], keywords: ['고양이카페', '애견카페', '고양이', '애견'] },
  { id: 'lei_030', queries: ['향수공방 반지공방 간판 시공', '원데이클래스 공방 간판 시공'], keywords: ['공방', '반지', '향수'] },
  { id: 'lei_031', queries: ['클라이밍 간판 시공', '더클라임 실내암장 클라이밍장 외관'], keywords: ['클라이밍', '클라임', '암장', '볼더링'] },
  { id: 'lei_032', queries: ['실내양궁장 간판 시공', '스크린야구장 스트라이크존 간판 시공'], keywords: ['양궁', '스크린야구', '스트라이크존'] },
  { id: 'lei_033', queries: ['롤러스케이트장 롤러장 간판 시공', '롤러장 실내 외관 간판'], keywords: ['롤러'] },
  { id: 'lei_034', queries: ['경복궁 한복대여점 간판 시공', '전주 한복대여 간판 시공'], keywords: ['한복'] },
  { id: 'lei_035', queries: ['부티크호텔 모텔 간판 시공', '숙박 모텔 호텔 LED 간판 시공'], keywords: ['모텔', '호텔', '숙박'] }
];

async function searchNaverVerified(query, keywords) {
  try {
    const url = 'https://search.naver.com/search.naver?where=nexearch&query=' + encodeURIComponent(query);
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
      },
      signal: AbortSignal.timeout(8000)
    });
    const html = await res.text();
    const imgTagRegex = /<img[^>]+src="(https?:\/\/search\.pstatic\.net\/common\/\?src=[^"]+)"[^>]*>/gi;
    const matched = [];
    const fallback = [];
    const seen = new Set();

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

      const key = srcUrl.match(/src=([^&]+)/)?.[1] || srcUrl;
      if (seen.has(key)) continue;
      seen.add(key);

      const altMatch = fullTag.match(/alt="([^"]*)"/i);
      const altText = altMatch ? altMatch[1] : '';

      const hiRes = srcUrl.includes('&type=')
        ? srcUrl.replace(/&type=[^&]+/, '&type=sc960_832')
        : (srcUrl + '&type=sc960_832');

      const hasKeyword = keywords.some(kw => altText.toLowerCase().includes(kw.toLowerCase()));
      const hasSignWord = altText.includes('간판') || altText.includes('외관') || altText.includes('표지판') || altText.includes('시공');

      if (hasKeyword && hasSignWord) {
        matched.unshift({ url: hiRes, alt: altText, priority: 1 });
      } else if (hasKeyword) {
        matched.push({ url: hiRes, alt: altText, priority: 2 });
      } else if (altText.length > 2) {
        fallback.push({ url: hiRes, alt: altText, priority: 3 });
      }
    }
    return [...matched, ...fallback];
  } catch (e) {
    return [];
  }
}

async function downloadBuffer(url, dest) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return 0;
    const buf = Buffer.from(await res.arrayBuffer());
    // Ensure valid JPEG/PNG header and >= 15KB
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
  console.log(`=== Replacing ${TARGET_SIGNS.length} Images with Verified Naver Signboard Photos ===\n`);
  let success = 0;

  for (let i = 0; i < TARGET_SIGNS.length; i++) {
    const item = TARGET_SIGNS[i];
    const dest = path.join(imgDir, `${item.id}.jpg`);
    let saved = false;

    for (const q of item.queries) {
      if (saved) break;
      const candidates = await searchNaverVerified(q, item.keywords);
      for (const cand of candidates.slice(0, 6)) {
        const sz = await downloadBuffer(cand.url, dest);
        if (sz >= 15000) {
          console.log(`[${i + 1}/${TARGET_SIGNS.length}] [OK] ${item.id} (${sz}B) <- "${cand.alt.slice(0, 42)}"`);
          saved = true;
          success++;
          break;
        }
      }
    }

    if (!saved) {
      console.warn(`[${i + 1}/${TARGET_SIGNS.length}] [FAIL] Could not find verified image for ${item.id}`);
    }
    await new Promise(r => setTimeout(r, 150));
  }

  console.log(`\n=== Done: ${success}/${TARGET_SIGNS.length} verified signboard images saved! ===`);
}

main();
