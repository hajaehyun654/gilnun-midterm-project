const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const audioDir = path.join(rootDir, 'audio');
const samplePath = path.join(rootDir, '데이터', 'sample_signs.json');
const indexHtmlPath = path.join(rootDir, 'index.html');

// Load Typecast API Key
let API_KEY = process.env.TYPECAST_API_KEY;
const keyFilePath = path.join(rootDir, '각종 api 및 아이디비번', '타입캐스트 api.txt');
if (!API_KEY && fs.existsSync(keyFilePath)) {
  API_KEY = fs.readFileSync(keyFilePath, 'utf8').trim();
}
const VOICE_ID = 'tc_68257f68bc6e3c161ab5078d'; // 필재
const MODEL = 'ssfm-v30';
const USER_AGENT = 'typecast-direct/1 fetch typecast-integration/1 (source=api-page; generated_by=antigravity)';

const REPLACED_5_SIGNS = [
  {
    id: 'shp_014',
    nameKorean: '소품샵 / 기프트샵 (오브젝트 / 문구소품)',
    spokenText: '소품샵, 기프트샵',
    pronunciation: 'Sopumsyap / Gipeuteusyap',
    category: 'shopping',
    difficulty: 'easy',
    emoji: '🎁',
    imageUrl: 'images/shp_014.jpg',
    audioUrl: 'audio/shp_014.mp3',
    summary: {
      ko: '귀여운 캐릭터 문구류, 엽서, 키링, 인테리어 소품 등을 판매하는 감성 디자인 편집샵입니다.',
      en: 'Trendy Korean design & indie gift shop selling cute stationery, postcards, keyrings, and lifestyle goods.',
      zh: '销售可爱角色文具、明信片、钥匙扣及室内装饰小物的感性设计杂货店。',
      ja: 'かわいいキャラクター文具やポストカード、キー링、インテリア雑貨などを販売する韓国雑貨ショップです。'
    },
    description: {
      ko: '홍대, 연남동, 성수동, 망원동 등 젊은 층이 모이는 골목마다 자리 잡은 감성 소품 편집샵입니다. 한국 일러스트레이터들이 직접 제작한 스티커(다꾸 용품), 귀여운 인형 키링, 엽서, 머그컵 등 특별하고 아기자기한 한국 여행 기념품을 구매하기에 가장 좋은 장소입니다.',
      en: 'Found in trendy neighborhoods like Hongdae, Yeonnam-dong, Seongsu, and Mangwon, these curated gift shops feature goods made by independent Korean illustrators and designers. They are a paradise for stickers, plush keyrings, postcards, and unique souvenirs.',
      zh: '遍布弘大、延南洞、圣水洞、望远洞等年轻人聚集街区的感性杂货编辑店。汇集了韩国插画师制作的贴纸（手账用品）、可爱玩偶钥匙扣、明信片等，是购买特色韩国伴手礼的最佳去处。',
      ja: '弘大、延南洞、聖水洞、望遠洞などの人気エリアにあるセレクト雑貨店です。韓国のイラストレーターが制作したステッカー（ダイアリーデコ用品）、ぬいぐるみキーリング、ポストカードなど、特別なお土産探しに最適です。'
    },
    visitTips: {
      ko: '내부 사진 촬영 시 작가의 저작권 보호를 위해 근접 촬영이 제한될 수 있으며, 좁은 통로에서 가방이 진열대 상품을 치지 않도록 주의하세요.',
      en: 'Be careful with large backpacks in narrow aisles, and check signs before taking close-up photos of independent artists\' merchandise.',
      zh: '店内通道较窄，请注意背包不要碰落展品；为保护创作者版权，部分区域可能限制近距离拍照。',
      ja: '狭い通路ではリュックが商品に当たらないよう注意し、作家の著作権保護のため商品の接写が制限されている場合は案内表示に従ってください。'
    },
    tags: ['소품샵', '기프트샵', '오브젝트', '다꾸', '기념품', 'GiftShop', 'Souvenir']
  },
  {
    id: 'shp_033',
    nameKorean: '사후면세점 / 택스리펀드 (즉시환급 매장)',
    spokenText: '사후면세점, 택스리펀드 매장',
    pronunciation: 'Sahumyeonsejeom / Taekseuripeondeu',
    category: 'shopping',
    difficulty: 'medium',
    emoji: '🧾',
    imageUrl: 'images/shp_033.jpg',
    audioUrl: 'audio/shp_033.mp3',
    summary: {
      ko: '외국인 관광객이 물품 구매 시 부가세(VAT)를 즉시 할인받거나 공항에서 환급받을 수 있는 매장 표지입니다.',
      en: 'Tax-Free / Tax Refund store sign indicating that foreign tourists can get instant VAT discounts or airport tax refunds.',
      zh: '外国游客购物时可当场享受增值税（VAT）减免或在机场办理退税的退税商店标志。',
      ja: '外国人観光客が買い物をする際、付加価値税（VAT）の即時割引や空港での還付を受けられる免税・タックスリファンド加盟店の標識です。'
    },
    description: {
      ko: '매장 입구나 계산대에 "사후면세점(Tax Free)" 또는 "즉시환급(Immediate Tax Refund)" 표지가 붙어 있다면 외국인 여행객이 건당 15,000원 이상 구매 시 세금 환급 혜택을 받을 수 있습니다. 즉시환급 매장은 계산할 때 여권을 제시하면 세금이 차감된 금액으로 바로 결제되며, 일반 사후면세점은 영수증(환급전표)을 받아 출국 시 공항 키오스크에서 환급받습니다.',
      en: 'When you see a "사후면세점" (Tax-Free) or "즉시환급" (Immediate Refund) sign at a store entrance or cashier, foreign visitors spending 15,000 KRW or more qualify for VAT refunds. Present your physical passport at checkout for an instant discount, or collect a tax refund slip to claim at the airport kiosk before departure.',
      zh: '门店入口或收银台贴有“사후면세점（事后免税店）”或“즉시환급（即时退税）”标志时，外国游客单笔消费满15,000韩元即可享受退税。在即时退税店结账时出示护照可直接按免税价付款；普通退税店则提供退税单供在机场自助机办理。',
      ja: '店舗の入口やレジに「사후면세점（事後免税店）」や「즉시환급（即時還付）」の表示がある場合、1回15,000ウォン以上の購入で免税特典が受けられます。会計時にパスポートを提示するとその場で税金分が差し引かれるか、空港で払い戻し用の伝票を受け取れます。'
    },
    visitTips: {
      ko: '즉시환급 및 면세 전표 발급을 위해서는 반드시 실물 여권(또는 공식 모바일 여권 인증 앱)을 지참해야 합니다.',
      en: 'Always carry your physical passport when shopping, as stores require passport scanning to process instant tax-free discounts or issue refund slips.',
      zh: '办理即时退税或开具退税单时必须出示实体护照，外出购物请务必随身携带护照。',
      ja: '即時還付や免税伝票の発行には必ず実物のパスポートが必要ですので、ショッピングの際は忘れずに携帯してください。'
    },
    tags: ['사후면세점', '택스리펀드', '즉시환급', '면세', '쇼핑', 'TaxFree', 'TaxRefund']
  },
  {
    id: 'shp_035',
    nameKorean: '흡연부스 / 금연구역 표지판',
    spokenText: '흡연부스, 금연구역',
    pronunciation: 'Heubyeonbuseu / Geumyeonguyeok',
    category: 'shopping',
    difficulty: 'easy',
    emoji: '🚭',
    imageUrl: 'images/shp_035.jpg',
    audioUrl: 'audio/shp_035.mp3',
    summary: {
      ko: '길거리 금연구역 안내 표지판 및 합법적으로 담배를 피울 수 있는 지정 흡연부스 안내 간판입니다.',
      en: 'Designated Smoking Booth & No-Smoking Zone sign guiding where smoking is strictly prohibited or legally permitted.',
      zh: '街道禁烟区指示牌及允许合法吸烟的指定吸烟亭（흡연부스）标志。',
      ja: '路上の禁煙区域案内標識、および合法的に喫煙できる指定喫煙ブース（흡연부스）の看板です。'
    },
    description: {
      ko: '한국의 주요 번화가(강남대로, 명동, 홍대, 인사동 등), 지하철역 출입구 반경 10m 이내, 버스정류장 및 모든 실내 다중이용시설은 법적 금연구역(금연구역)입니다. 금연구역에서 흡연(전자담배 포함) 시 10만 원의 과태료가 부과되므로, 반드시 "흡연부스" 또는 "흡연구역"이라고 적힌 지정 부스 안에서만 흡연해야 합니다.',
      en: 'Major streets in Korea (Myeongdong, Gangnam, Hongdae), areas within 10 meters of subway exits, bus stops, and all indoor public spaces are strict No-Smoking Zones ("금연구역"). Smoking or vaping in a No-Smoking Zone carries a 100,000 KRW fine, so always look for a designated "흡연부스" (Smoking Booth).',
      zh: '韩国主要商业街（明洞、江南、弘大等）、地铁口10米范围内、公交车站及所有室内公共场所均为法定禁烟区（금연구역）。在禁烟区吸烟（含电子烟）将被处以10万韩元罚款，请务必前往标有“흡연부스（吸烟亭）”的指定区域吸烟。',
      ja: '韓国の主要繁華街（明洞、江南、弘大など）、地下鉄出口から10m以内、バス停、およびすべての屋内施設は禁煙区域（금연구역）です。違反すると（電子タバコ含む）10万ウォンの過料が科されるため、必ず「흡연부스（喫煙ブース）」と記された指定場所を利用してください。'
    },
    visitTips: {
      ko: '일반 궐련 담배뿐만 아니라 아이코스·액상형 등 모든 전자담배도 금연구역 흡연 단속 및 과태료 부과 대상입니다.',
      en: 'Both regular cigarettes and e-cigarettes/vapes are subject to the exact same 100,000 KRW fine in No-Smoking Zones.',
      zh: '不仅普通香烟，加热不燃烧及液态电子烟在禁烟区同样属于违规并会被处以罚款。',
      ja: '紙巻きたばこだけでなく、加熱式・液状タイプなどすべての電子タバコも禁煙区域での取締り・過料の対象となります。'
    },
    tags: ['흡연부스', '금연구역', '흡연구역', '생활법규', '길거리', 'SmokingBooth', 'NoSmoking']
  },
  {
    id: 'eme_019',
    nameKorean: '공공심야약국 / 365심야약국',
    spokenText: '공공심야약국, 삼육오 심야약국',
    pronunciation: 'Gonggongsimyayakguk / Samyugo Simyayakguk',
    category: 'emergency',
    difficulty: 'medium',
    emoji: '🌙',
    imageUrl: 'images/eme_019.jpg',
    audioUrl: 'audio/eme_019.mp3',
    summary: {
      ko: '밤늦은 시간(밤 10시~새벽 1시 이후)이나 휴일에도 전문 약사에게 의약품을 구입할 수 있는 심야 운영 약국입니다.',
      en: 'Late-Night Public Pharmacy open past 10 PM (until 1 AM or 365 days) where you can buy medicine from a licensed pharmacist.',
      zh: '深夜时段（晚10点至凌晨1点以后）及节假日也能向专业药师购买药品的公共深夜药店。',
      ja: '夜間（夜10時〜深夜1時以降）や休日でも薬剤師から医薬品を購入できる公共深夜薬局・365日薬局です。'
    },
    description: {
      ko: '한국의 일반 약국은 보통 저녁 7~8시면 문을 닫지만, "공공심야약국"이나 "365심야약국" 간판이 달린 곳은 지자체 지정 등을 통해 밤 10시 이후부터 새벽 1시(곳에 따라 24시간)까지 연중무휴로 운영됩니다. 여행 중 밤늦게 갑작스러운 고열, 배탈, 알레르기, 두통 등이 발생해 편의점 상비약만으로 부족할 때 약사와 상담하여 약을 살 수 있는 필수 의료 거점입니다.',
      en: 'While standard Korean pharmacies close around 7–8 PM, pharmacies with a "공공심야약국" (Public Late-Night Pharmacy) or "365심야약국" sign stay open until 1 AM or later, 365 days a year. They are lifesavers when travelers suffer sudden fever, stomachache, or allergies late at night and need stronger medication than convenience store remedies.',
      zh: '韩国普通药店通常晚7~8点关门，而挂有“공공심야약국（公共深夜药店）”或“365심야약국”招牌的药店营业至凌晨1点甚至更晚，全年无休。旅行途中若在深夜突发高烧、腹痛或过敏，可在此咨询药师购买专业药品。',
      ja: '韓国の一般薬局は夜7〜8時頃に閉まりますが、「공공심야약국（公共深夜薬局）」や「365심야약국」の看板がある薬局は深夜1時以降まで年中無休で営業しています。旅行中の夜間に急な発熱や腹痛、アレルギーが出た際、薬剤師に相談して薬を買える心強いスポットです。'
    },
    visitTips: {
      ko: '증상을 한국어로 설명하기 어렵다면 번역 앱으로 증상과 복용 중인 약, 알레르기 유무를 보여주면 약사가 알맞은 약을 추천해 줍니다.',
      en: 'Show your symptoms and any drug allergies on a translation app so the pharmacist can recommend the right over-the-counter medicine.',
      zh: '若难以用韩语描述症状，可使用翻译软件出示症状及药物过敏史，药师会为您推荐合适的非处方药。',
      ja: '症状を韓国語で伝えにくい場合は、翻訳アプリで症状やアレルギーの有無を見せれば薬剤師が適切な薬を選んでくれます。'
    },
    tags: ['공공심야약국', '심야약국', '365약국', '야간약국', '응급의료', 'LateNightPharmacy']
  },
  {
    id: 'res_048',
    nameKorean: '호두과자 / 계란빵 (길거리 간식 매장)',
    spokenText: '호두과자, 계란빵',
    pronunciation: 'Hodugwaja / Gyeranppang',
    category: 'restaurant',
    difficulty: 'easy',
    emoji: '🥮',
    imageUrl: 'images/res_048.jpg',
    audioUrl: 'audio/res_048.mp3',
    summary: {
      ko: '달콤한 팥앙금과 고소한 호두가 들어간 호두과자, 통계란이 들어간 따뜻한 계란빵 등을 파는 한국 대표 간식 매장입니다.',
      en: 'Popular Korean street snack shop selling warm walnut pastries filled with sweet red bean paste (Hodugwaja) and whole-egg bread (Gyeranppang).',
      zh: '销售内含香甜红豆沙与核桃仁的核桃菓子（호두과자）、以及加入整颗鸡蛋的鸡蛋面包（계란빵）的韩国代表性街头小吃店。',
      ja: '甘いあんことクルミが入った「くるみ饅頭（ホドゥグァジャ）」や、卵が丸ごと入った「ケランパン（卵パン）」などを販売する韓国の定番おやつ専門店です。'
    },
    description: {
      ko: '기차역, 고속버스터미널, 지하철역 근처나 명동·홍대 같은 관광지 거리에서 고소하고 달콤한 빵 굽는 냄새로 발길을 붙잡는 간식 매장입니다. 호두 모양 틀에 팥앙금이나 슈크림, 앙버터를 넣어 구운 "호두과자"와 달콤짭짤한 빵 반죽 위에 계란 하나를 통째로 올려 구운 "계란빵"은 외국인 여행객들에게 가장 사랑받는 한국 길거리 간식입니다.',
      en: 'Found near train stations, bus terminals, subway corridors, and lively shopping streets like Myeongdong and Hongdae, these shops draw crowds with the sweet aroma of freshly baked batter. "Hodugwaja" (walnut-shaped cakes stuffed with red bean paste, custard, or butter) and "Gyeranppang" (fluffy sweet-savory bread baked with a whole egg inside) are iconic Korean snacks.',
      zh: '常见于火车站、高速巴士客运站、地铁站通道及明洞、弘大等旅游街区，烘焙的香甜气息令人驻足。“호두과자（核桃菓子）”内有红豆沙、奶油或黄油红豆馅，“계란빵（鸡蛋面包）”则在微甜松软的面糊上打入整颗鸡蛋烤制，是极受外国游客欢迎的韩式小吃。',
      ja: '駅やバスターミナル、地下鉄構内、明洞・弘大などの観光通りで甘い香りを漂わせる人気スナック店です。あんこやカスタード、あんバターが入った「ホドゥグァジャ（くるみ饅頭）」と、ほんのり甘い生地に卵を丸ごと落として焼き上げた「ケランパン」は食べ歩きや手土産に大人気です。'
    },
    visitTips: {
      ko: '호두과자는 소량 종이봉투(간식용)와 선물용 박스 포장이 구분되어 있으니 바로 먹을지 선물할지 선택해 주문하세요. 갓 구운 과자는 속앙금이 매우 뜨거우니 화상에 주의하세요.',
      en: 'Choose between a small paper bag for immediate snacking ("간식용") or a gift box ("선물용"). Be careful—freshly baked fillings are piping hot!',
      zh: '核桃菓子通常分为小份纸袋装（간식용，现吃）和礼盒装（선물용），点单时可按需选择；刚出炉的内馅非常烫口，请小心食用。',
      ja: 'くるみ饅頭は食べ歩き用の小袋（간식용）と箱入り（선물용）から選べます。焼きたては中のあんこが非常に熱いので火傷に注意してください。'
    },
    tags: ['호두과자', '계란빵', '길거리간식', '땅콩과자', '한국간식', 'Hodugwaja', 'Gyeranppang']
  }
];

async function synthesizeAudio(sign) {
  const filePath = path.join(audioDir, `${sign.id}.mp3`);
  const textToSpeak = sign.spokenText;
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
      text: textToSpeak,
      language: 'kor',
      prompt: { emotion_type: 'smart' },
      output: { audio_format: 'mp3' }
    })
  });
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errText}`);
  }
  const buf = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(filePath, buf);
  console.log(`  [AUDIO UPDATED] ${sign.id}.mp3 ("${textToSpeak}", ${buf.length} bytes)`);
}

async function main() {
  console.log('=== [ACTION 2] Replacing 5 Resident-Oriented Signs with Tourist-Essential Signs ===');
  for (const s of REPLACED_5_SIGNS) {
    await synthesizeAudio(s);
    await new Promise(r => setTimeout(r, 250));
  }

  const allSigns = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
  const replacementMap = new Map(REPLACED_5_SIGNS.map(s => {
    const { spokenText, ...cleanSign } = s;
    return [cleanSign.id, cleanSign];
  }));

  const updatedSigns = allSigns.map(s => replacementMap.has(s.id) ? replacementMap.get(s.id) : s);
  fs.writeFileSync(samplePath, JSON.stringify(updatedSigns, null, 2), 'utf8');
  console.log('Updated 데이터/sample_signs.json with 5 new tourist signs!');

  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  const signsDataRegex = /const\s+SIGNS_DATA\s*=\s*\[[\s\S]*?\n\s*\];/;
  const replacement = `const SIGNS_DATA = ${JSON.stringify(updatedSigns, null, 2)};`;
  if (!signsDataRegex.test(html)) {
    throw new Error('Could not find SIGNS_DATA in index.html');
  }
  html = html.replace(signsDataRegex, replacement);
  fs.writeFileSync(indexHtmlPath, html, 'utf8');
  console.log('Updated index.html with 5 new tourist signs!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
