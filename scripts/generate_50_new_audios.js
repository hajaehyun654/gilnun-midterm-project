/**
 * Typecast AI Voice Generator for 50 New Signs (SignKo)
 * Model: 필재 (Piljae) - ssfm-v30
 */

const fs = require('fs');
const path = require('path');
const { NEW_50_SIGNS } = require('./new_50_signs_data');

let API_KEY = process.env.TYPECAST_API_KEY;
const keyFilePath = path.join(__dirname, '..', '각종 api 및 아이디비번', '타입캐스트 api.txt');
if (!API_KEY && fs.existsSync(keyFilePath)) {
  API_KEY = fs.readFileSync(keyFilePath, 'utf8').trim();
}

const VOICE_ID = 'tc_68257f68bc6e3c161ab5078d'; // 필재
const MODEL = 'ssfm-v30';
const USER_AGENT = 'typecast-direct/1 fetch typecast-integration/1 (source=api-page; generated_by=antigravity)';

const outputDir = path.join(__dirname, '..', 'audio');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Pronunciation map for natural Korean phonetics
const SPOKEN_MAP = {
  res_019: "떡볶이 전문점",
  res_020: "설렁탕, 곰탕",
  res_021: "샤브샤브, 훠궈",
  res_022: "가정식 백반, 솥밥",
  res_023: "돈까스 전문점",
  res_024: "탕후루",
  res_025: "호떡, 붕어빵",
  res_026: "찜닭, 안동찜닭",
  res_027: "전집, 빈대떡, 파전",
  res_028: "만두집, 수제만두",
  res_029: "명랑핫도그, 핫도그",
  res_030: "와플, 크로플 디저트 카페",
  res_031: "수제맥주 펍",
  res_032: "장어구이, 풍천장어",
  res_033: "해물탕, 아구찜",
  res_034: "순두부찌개 전문점",

  eme_011: "소방서, 일일구 안전센터",
  eme_012: "주민센터, 행정복지센터",
  eme_013: "우체국, 우정사업본부",
  eme_014: "관광안내소",
  eme_015: "외과의원",
  eme_016: "소아청소년과, 소아과",
  eme_017: "이십사시 동물병원",
  eme_018: "출입국 외국인청",
  eme_019: "지진 대피소, 민방위 대피소",
  eme_020: "구청, 시청",

  shp_012: "정육점, 식육점",
  shp_013: "세탁소, 크린토피아",
  shp_014: "철물점, 열쇠 도장",
  shp_015: "꽃집, 플라워샵",
  shp_016: "케이팝 굿즈, 음반 매장",
  shp_017: "신발 매장, 에이비씨마트",
  shp_018: "네일샵, 네일아트",
  shp_019: "휴대폰 대리점",
  shp_020: "교보문고, 대형서점",
  shp_021: "로또 복권 판매점",
  shp_022: "사설 환전소, 머니박스",
  shp_023: "공영주차장, 유료주차장",

  lei_012: "영화관, 씨지브이",
  lei_013: "스크린골프장, 골프존",
  lei_014: "헬스장, 피트니스",
  lei_015: "기구 필라테스, 요가원",
  lei_016: "브이알 체험존",
  lei_017: "고속버스터미널, 시외버스터미널",
  lei_018: "서울자전거 따릉이 대여소",
  lei_019: "택시 승강장",
  lei_020: "기차역, 케이티엑스",
  lei_021: "지하철 물품보관함, 티라커",
  lei_022: "버스정류장, 버스도착안내기",
  lei_023: "공중화장실, 개방화장실"
};

async function synthesizeText(text, outputFilename) {
  const filePath = path.join(outputDir, outputFilename);
  if (fs.existsSync(filePath) && fs.statSync(filePath).size >= 5000) {
    console.log(`[SKIP] Already exists: ${outputFilename}`);
    return true;
  }

  console.log(`[SYNTHESIZING] "${text}" -> ${outputFilename}...`);
  const response = await fetch('https://api.typecast.ai/v1/text-to-speech', {
    method: 'POST',
    headers: {
      'X-API-KEY': API_KEY,
      'User-Agent': USER_AGENT,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: MODEL,
      voice_id: VOICE_ID,
      text: text,
      language: 'kor',
      prompt: { emotion_type: 'smart' },
      output: { audio_format: 'mp3' }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Typecast Error (${response.status}): ${errorText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  fs.writeFileSync(filePath, Buffer.from(arrayBuffer));
  console.log(`  [OK] Saved ${outputFilename} (${arrayBuffer.byteLength} bytes)`);
  return true;
}

async function run() {
  console.log('=== Synthesizing Typecast AI Audio for 50 New Signs ===');
  let successCount = 0;

  for (let i = 0; i < NEW_50_SIGNS.length; i++) {
    const sign = NEW_50_SIGNS[i];
    const textToSpeak = SPOKEN_MAP[sign.id] || sign.nameKorean;
    const filename = `${sign.id}.mp3`;

    try {
      await synthesizeText(textToSpeak, filename);
      successCount++;
      await new Promise(r => setTimeout(r, 350));
    } catch (err) {
      console.error(`  [FAIL] ${sign.id}:`, err.message);
    }
  }

  console.log(`\n=== Audio Generation Complete: ${successCount}/${NEW_50_SIGNS.length} ===`);
}

run();
