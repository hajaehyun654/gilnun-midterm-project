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

const REPLACED_6_SIGNS = [
  {
    id: 'shp_030',
    nameKorean: '빈티지샵 / 구제샵 (구제옷가게)',
    spokenText: '빈티지샵, 구제샵',
    pronunciation: 'Bintijisyap / Gujesyap',
    category: 'shopping',
    difficulty: 'easy',
    emoji: '🧥',
    imageUrl: 'images/shp_030.jpg',
    audioUrl: 'audio/shp_030.mp3',
    summary: {
      ko: '독특한 중고 브랜드 의류, 레트로 패션 아이템, 리워크 의류 등을 판매하는 빈티지·구제 의류 매장입니다.',
      en: 'Vintage & secondhand clothing shop selling curated retro fashion, pre-loved brand apparel, and reworked streetwear.',
      ch: '销售独特二手品牌服饰、复古时尚单品及改造服饰的复古（Vintage）二手服装店。',
      ja: 'ユニークな古着ブランド衣類やレトロファッション、リメイク衣類などを販売するヴィンテージ・古着ショップです。'
    },
    description: {
      ko: '홍대, 성수동, 연남동, 동묘 구제시장 골목 등에서 흔히 볼 수 있는 패션 매장입니다. 한국에서는 중고·빈티지 의류를 "구제(구제옷)"라고 부르며, "빈티지샵" 또는 "구제샵" 간판이 걸려 있습니다. 세상에 하나뿐인 레트로 의류나 해외 유명 스트릿·명품 브랜드의 빈티지 제품을 합리적인 가격에 보물찾기하듯 쇼핑할 수 있어 외국인 여행객들에게 인기가 높습니다.',
      en: 'Found throughout trendy streets in Hongdae, Seongsu, Yeonnam, and the famous Dongmyo Flea Market, these shops carry signs reading "빈티지샵" (Vintage Shop) or "구제샵" (Secondhand Shop—in Korea, "Guje" refers to pre-owned/vintage clothes). They are a favorite among travelers hunting for one-of-a-kind streetwear and retro fashion.',
      ch: '常见于弘大、圣水洞、延南洞及东庙市场街区。在韩国，二手复古服装被称为“구제（救济衣/二手衣）”，招牌通常写有“빈티지샵”或“구제샵”。游客可以在此以实惠价格淘到独一无二的复古服饰与潮流品牌单品。',
      ja: '弘大、聖水洞、延南洞、東廟（トンミョ）市場などでよく見かける人気ショップです。韓国では古着のことを「구제（クジェ）」と呼び、「빈티지샵（ヴィンテージショップ）」や「구제샵（古着屋）」という看板が掲げられています。一点物のレトロ服やブランド古着を宝探し感覚で楽しめます。'
    },
    visitTips: {
      ko: '빈티지(구제) 상품 특성상 구매 후 단순 변심에 의한 교환·환불이 불가능한 매장이 대부분이므로, 결제 전에 오염이나 손상 여부, 사이즈를 꼼꼼히 확인하세요.',
      en: 'Because vintage items are pre-owned and one-of-a-kind, almost all shops have a strict "No Exchange / No Refund" policy—inspect sizing and condition carefully before buying.',
      ch: '由于二手复古商品的特殊性，绝大多数门店售出后不支持退换，结账前请务必仔细检查尺码及是否有污渍或破损。',
      ja: '古着商品の特性上、購入後の返品・交換が不可の店舗がほとんどですので、会計前にサイズや状態（汚れ・ダメージ）をしっかり確認しましょう。'
    },
    tags: ['빈티지샵', '구제샵', '구제옷', '동묘', '홍대쇼핑', 'VintageShop', 'ThriftStore']
  },
  {
    id: 'lei_025',
    nameKorean: '고궁 / 문화재 매표소 (경복궁·창덕궁)',
    spokenText: '고궁 매표소, 문화재 매표소',
    pronunciation: 'Gogung Maepyoso / Munhwajae Maepyoso',
    category: 'leisure',
    difficulty: 'medium',
    emoji: '🏯',
    imageUrl: 'images/lei_025.jpg',
    audioUrl: 'audio/lei_025.mp3',
    summary: {
      ko: '경복궁, 창덕궁, 덕수궁 등 한국의 전통 궁궐과 문화유산 입장권을 구매하거나 발권하는 매표소입니다.',
      en: 'Ticket office ("매표소") at Korean royal palaces (Gyeongbokgung, Changdeokgung, etc.) and cultural heritage sites.',
      ch: '景福宫、昌德宫、德寿宫等韩国传统宫殿及文化遗产景区的售票处（매표소）。',
      ja: '景福宮、昌徳宮、徳寿宮などの韓国の伝統宮殿や文化遺産で入場券を購入・発券するチケット売り場（매표소）です。'
    },
    description: {
      ko: '한국의 주요 궁궐(경복궁, 창덕궁, 창경궁, 덕수궁)이나 왕릉, 유적지 입구에 있는 "매표소(Ticket Office)" 간판입니다. 많은 궁궐에서 내국인용과 외국인용 창구(또는 무인발권기)를 구분해 운영하며, 전통 한복을 착용한 관람객은 매표소에서 별도로 표를 살 필요 없이 무료로 바로 입장할 수 있습니다.',
      en: 'Located at the entrance of major royal palaces and heritage sites, a "매표소" is where you buy admission tickets. Many palaces have dedicated ticket windows or kiosks for foreign visitors. If you are wearing a traditional Korean Hanbok, admission to Seoul\'s major royal palaces is completely free!',
      ch: '位于韩国主要宫殿（景福宫、昌德宫、德寿宫等）及古迹入口的“매표소（售票处）”招牌。许多宫殿设有外国人专用窗口或自助售票机；若身穿传统韩服，无需购票即可免费入场参观。',
      ja: '韓国の主要宮殿（景福宮、昌徳宮、徳寿宮など）や史跡の入口にある「매표소（切符売り場）」の看板です。外国人専用窓口や多言語券売機が設置されていることが多く、伝統衣装の韓服（ハンボク）を着用している場合は無料で入場できます。'
    },
    visitTips: {
      ko: '궁궐마다 정기 휴궁일(예: 경복궁은 화요일, 창덕궁·덕수궁은 월요일)이 다르니 방문 전 휴무일을 확인하세요. 창덕궁 후원(비원)은 온라인 사전 예약이 필수입니다.',
      en: 'Check closing days before visiting (e.g., Gyeongbokgung closes on Tuesdays; Changdeokgung and Deoksugung close on Mondays). Changdeokgung\'s Secret Garden requires advance online booking.',
      ch: '各宫殿的定期闭馆日不同（如景福宫周二闭馆，昌德宫、德寿宫周一闭馆），出行前请先确认；昌德宫后苑需提前在网上预约。',
      ja: '宮殿ごとに休궁日（例：景福宮は火曜、昌徳宮・徳寿宮は月曜）が異なるため事前確認が必要です。また昌徳宮の「後苑（秘苑）」は事前オンライン予約が必須です。'
    },
    tags: ['매표소', '경복궁', '창덕궁', '고궁', '한복무료입장', 'PalaceTicket', 'Gyeongbokgung']
  },
  {
    id: 'shp_034',
    nameKorean: '무인환전 / 와우패스 키오스크 (WOWPASS)',
    spokenText: '무인환전, 와우패스 키오스크',
    pronunciation: 'Muinhwanjeon / Waupaeseu Kioseukeu',
    category: 'shopping',
    difficulty: 'easy',
    emoji: '💳',
    imageUrl: 'images/shp_034.jpg',
    audioUrl: 'audio/shp_034.mp3',
    summary: {
      ko: '외국인 여행객이 외화를 원화로 즉시 환전하거나 선불 체크카드·교통카드(T-money)를 발급·충전할 수 있는 무인 키오스크입니다.',
      en: 'Unmanned currency exchange & all-in-one prepaid/transit card kiosk (such as WOWPASS) for foreign travelers in Korea.',
      ch: '供外国游客将外币即时兑换为韩元，或办理、充值预付借记卡与交通卡（T-money）的自助服务机（如WOWPASS）。',
      ja: '外国人旅行者が外貨をウォンに即時両替したり、プリペイド決済・交通カード（WOWPASSなど）を発行・チャージできる無人キオスクです。'
    },
    description: {
      ko: '주요 지하철역, 호텔 로비, 공항, 명동·홍대·성수 등 관광 상권에 설치된 외국인 전용 무인환전 및 올인원 선불카드 키오스크(대표적으로 주황색 "와우패스 WOWPASS", "머니박스 무인환전" 등)입니다. 달러·엔·위안·유로 등 외화 지폐를 넣으면 한국 어디서나 결제 가능한 선불 체크카드(교통카드 기능 포함)로 바로 충전하거나 원화 현금으로 출금할 수 있어 방한 외국인의 필수 수단으로 꼽힙니다.',
      en: 'Installed in major subway stations, hotels, airports, and shopping districts, orange "WOWPASS" or "무인환전" (Unmanned Exchange) kiosks let foreign tourists insert foreign banknotes (USD, JPY, CNY, EUR, etc.) to issue and top up a Korean prepaid payment card (with built-in T-money transit card) or withdraw KRW cash on the spot.',
      ch: '遍布主要地铁站、酒店大堂、机场及明洞、弘大商圈的外国人专用自助换钱与预付卡终端机（如橙色的“와우패스 WOWPASS”）。支持直接投入外币纸币，即时充值可在全韩刷卡消费的预付卡（兼交通卡功能）或提取韩元现金。',
      ja: '主要な地下鉄駅やホテル、空港、明洞・弘大などに設置されている外国人専用の無人両替＆プリペイドカード機（オレンジ色の「와우패스 WOWPASS」など）です。日本円などの外貨紙幣を入れるだけで、韓国全土で決済できるプリペイドカード（T-money機能付）へのチャージやウォン現金の引き出しが可能です。'
    },
    visitTips: {
      ko: '신규 카드 발급 및 환전을 위해 반드시 실물 여권을 지참해야 하며, 키오스크 화면에서 한국어·영어·중국어·일본어 안내를 선택할 수 있습니다.',
      en: 'You must scan your physical passport to issue a card or exchange currency. The touchscreen supports English, Chinese, Japanese, and Korean.',
      ch: '发卡与换汇时必须扫描实体护照，请随身携带护照；机器屏幕提供中、英、日、韩多语种向导。',
      ja: 'カードの新規発行や両替には実物のパスポート読み取りが必要です。画面は日本語・英語・中国語・韓国語に対応しています。'
    },
    tags: ['무인환전', '와우패스', '환전키오스크', '선불카드', '교통카드', 'WOWPASS', 'CurrencyExchange']
  },
  {
    id: 'shp_028',
    nameKorean: '팝업스토어 (성수·홍대 브랜드 팝업)',
    spokenText: '팝업스토어',
    pronunciation: 'Pabeopseutoeo',
    category: 'shopping',
    difficulty: 'easy',
    emoji: '🎪',
    imageUrl: 'images/shp_028.jpg',
    audioUrl: 'audio/shp_028.mp3',
    summary: {
      ko: 'K-뷰티, 패션, K-POP 아이돌, 인기 캐릭터 브랜드가 일정 기간 동안만 특별 운영하는 체험형 임시 매장입니다.',
      en: 'Limited-time experiential Pop-up Store ("팝업스토어") run by K-beauty, fashion, K-pop, or character brands.',
      ch: 'K-Beauty美妆、时尚潮牌、K-POP偶像或人气IP在特定期间内限时开设的体验式快闪店（팝업스토어）。',
      ja: 'K-ビューティー、ファッション、K-POPアイドル、人気キャラクターなどが期間限定でオープンする体験型ポップアップストア（팝업스토어）です。'
    },
    description: {
      ko: '성수동, 더현대 서울, 홍대, 연남동, 잠실 등에서 가장 활발하게 열리는 한국 특유의 트렌드 문화 공간입니다. "팝업스토어(Pop-up Store)" 간판이 걸린 곳에서는 신제품 체험 이벤트, 포토존 촬영, 한정판 굿즈 판매, 무료 샘플 증정 등이 진행되어 한국 젊은 세대와 외국인 여행객들이 줄을 서서 방문합니다.',
      en: 'Seongsu-dong, The Hyundai Seoul, and Hongdae are famous as Korea\'s "Pop-up Store capitals." Spaces with a "팝업스토어" sign host elaborate photo zones, interactive games, free sample giveaways, and exclusive limited-edition merch for a few days or weeks.',
      ch: '圣水洞、首尔现代百货（The Hyundai Seoul）、弘大等地是韩国快闪店文化的中心。挂有“팝업스토어”招牌的空间通常会举办新品互动体验、拍照打卡、限定周边发售及免费小样派发活动。',
      ja: '聖水洞（ソンスドン）やザ・現代ソウル、弘大などで盛んに開催される韓国トレンドの中心スポットです。「팝업스토어（ポップアップストア）」では、フォトゾーンや体験イベント、限定グッズ販売、無料サンプル配布などが行われます。'
    },
    visitTips: {
      ko: '인기 팝업스토어는 입구 태블릿(캐치테이블·나우웨이팅 등)에 현장 웨이팅을 등록해야 입장할 수 있으며, 한국 전화번호가 없다면 현장 스태프에게 이메일 등록 또는 외국인 입장을 요청하세요.',
      en: 'Popular pop-ups use tablet waiting systems (like CatchTable) at the entrance. If you don\'t have a Korean phone number, ask the staff for email registration or foreign visitor check-in.',
      ch: '热门快闪店通常需在入口平板电脑上登记排队（Waiting）。若没有韩国手机号，可向现场工作人员询问邮箱登记或外国游客入场方式。',
      ja: '人気のポップアップストアは入口のタブレットで順番待ち（ウェイティング）登録が必要です。韓国の電話番号がない場合は、スタッフに声をかけてメールアドレス登録などで案内してもらいましょう。'
    },
    tags: ['팝업스토어', '성수동팝업', '브랜드팝업', '한정판굿즈', '핫플레이스', 'PopupStore', 'Seongsu']
  },
  {
    id: 'res_041',
    nameKorean: '닭강정 전문점 (시장·길거리 닭강정)',
    spokenText: '닭강정 전문점',
    pronunciation: 'Dakgangjeong Jeonmunjeom',
    category: 'restaurant',
    difficulty: 'easy',
    emoji: '🍗',
    imageUrl: 'images/res_041.jpg',
    audioUrl: 'audio/res_041.mp3',
    summary: {
      ko: '바삭하게 튀긴 순살 닭고기에 달콤매콤하고 끈적한 특제 양념 소스를 버무려 내는 한국식 치킨 간식 매장입니다.',
      en: 'Sweet and crispy glazed boneless Korean fried chicken ("Dakgangjeong") shop, famous in markets and shopping streets.',
      ch: '将炸至酥脆的无骨鸡块裹上香甜微辣秘制浓稠酱汁的韩式炸鸡块（닭강정，辣炸鸡丁）专门店。',
      ja: 'カリッと揚げた骨なしチキンに甘辛く濃厚な特製ダレを絡めた韓国風から揚げ「タッカンジョン（닭강정）」の専門店です。'
    },
    description: {
      ko: '전통시장(광장시장, 망원시장, 남대문시장 등)이나 번화가 거리에서 흔히 만날 수 있는 "닭강정" 간판입니다. 일반 양념치킨과 달리 물엿과 조청을 넣어 졸인 소스로 코팅하기 때문에 식어도 바삭함이 오래 유지되며, 땅콩 분태나 떡 사리가 함께 들어 있어 호텔 야식이나 길거리 간식으로 외국인 여행객들에게 폭발적인 인기를 끌고 있습니다.',
      en: 'Found in traditional markets (like Mangwon, Gwangjang, and Myeongdong) and busy streets, "닭강정" (Dakgangjeong) is bite-sized boneless fried chicken tossed in a sticky, sweet-and-spicy syrup glaze topped with crushed peanuts and rice cakes. Unlike regular fried chicken, it stays crispy even after cooling down, making it the ultimate street snack or hotel late-night treat.',
      ch: '常见于传统市场（望远市场、广藏市场等）及商业街。“닭강정（辣炸鸡丁）”采用加入麦芽糖熬制的酱汁裹匀，即使放凉后依然酥脆可口，常配有花生碎和炸年糕，是极受外国游客欢迎的街头小吃与酒店夜宵。',
      ja: '伝統市場（望遠市場、広蔵市場など）や繁華街でよく見かける「닭강정（タッカンジョン）」の看板です。水あめを使った特製ソースでコーティングされているため冷めてもカリッとした食感が続き、食べ歩き用のカップから持ち帰り用の箱まで選べます。'
    },
    visitTips: {
      ko: '길거리에서 바로 먹을 수 있는 작은 "컵(Cup)" 사이즈부터 숙소에서 나눠 먹는 "박스(중·대)" 사이즈까지 선택할 수 있으며, 매운맛 단계(달콤한맛/매콤한맛)를 고를 수 있습니다.',
      en: 'You can order a small "Cup" size to eat while walking or a "Box" size for your hotel room, and choose your spice level (Sweet/Mild vs. Spicy).',
      ch: '提供适合边走边吃的“纸杯装（컵）”以及适合带回酒店分享的“盒装（박스）”，点单时还可选择甜味（不辣）或微辣口味。',
      ja: '食べ歩きに便利な「カップ（컵）」サイズからホテルへの持ち帰り用の「ボックス（박스）」サイズまで選べ、辛さ（甘口・辛口など）も選択できます。'
    },
    tags: ['닭강정', '시장닭강정', '순살치킨', '길거리음식', '한국치킨', 'Dakgangjeong', 'KoreanFriedChicken']
  },
  {
    id: 'eme_022',
    nameKorean: '관광경찰대 (TOURIST POLICE / 안내초소)',
    spokenText: '관광경찰대',
    pronunciation: 'Gwangwanggyeongchaldae',
    category: 'emergency',
    difficulty: 'easy',
    emoji: '👮',
    imageUrl: 'images/eme_022.jpg',
    audioUrl: 'audio/eme_022.mp3',
    summary: {
      ko: '외국인 관광객의 안전 보호, 통역 지원, 바가지요금·불법택시 신고 및 분실물 상담을 전담하는 대한민국 관광경찰 센터입니다.',
      en: 'Korea Tourist Police Center providing multilingual assistance, scam/overcharging mediation, and safety support for foreign visitors.',
      ch: '专为外国游客提供安全保护、多语种翻译、宰客及非法出租车投诉受理与失物求助的韩国观光警察队（관광경찰대）。',
      ja: '外国人観光客の安全保護、多言語通訳、ぼったくり・違法タクシーの 신고、遺失物相談などを専担する韓国観光警察隊（관광경찰대）です。'
    },
    description: {
      ko: '명동, 홍대, 이태원, 동대문, 인사동 등 외국인 관광객이 집중되는 지역에 배치된 "관광경찰(TOURIST POLICE)" 센터 및 안내초소입니다. 영어·중국어·일본어 등 외국어에 능통한 경찰관들이 상주하며, 여행 중 여권·지갑 분실, 택시나 상점의 부당요금(바가지요금) 피해, 긴급 범죄 피해 등이 발생했을 때 가장 빠르고 정확하게 도움을 받을 수 있는 기관입니다.',
      en: 'Stationed in major tourist hubs like Myeongdong, Hongdae, Itaewon, Dongdaemun, and Insadong, "관광경찰" (Tourist Police) officers wear distinctive uniforms and speak English, Chinese, and Japanese. They handle lost passports/wallets, taxi or merchant overcharging disputes, and emergency safety assistance for foreign travelers.',
      ch: '驻扎在明洞、弘大、梨泰院、东大门、仁寺洞等主要旅游区的“관광경찰（观光警察）”中心。警员精通中、英、日等外语，若在旅途中遇到护照钱包遗失、出租车或商家宰客纠纷及紧急安全问题，均可直接前往求助。',
      ja: '明洞、弘大、梨泰院、東大門、仁寺洞などの主要観光地に設置されている「관광경찰（観光警察）」センターです。日本語・英語・中国語が話せる警察官が常駐しており、パスポートの紛失や不当料金トラブル、緊急時の相談に親身に対応してくれます。'
    },
    visitTips: {
      ko: '근처에 관광경찰 초소가 보이지 않을 때는 국번 없이 "1330(관광통역안내전화)" 또는 "112(경찰)"로 전화해 "Tourist Police"나 통역 연결을 요청하면 24시간 도움을 받을 수 있습니다.',
      en: 'If you are not near a Tourist Police booth, dial 1330 (24/7 Korea Travel Helpline) or 112 (Police) and ask for "Tourist Police" or an interpreter.',
      ch: '若附近没有观光警察岗亭，可随时拨打“1330（韩国旅游咨询热线）”或“112（报警电话）”请求连接观光警察或中文翻译服务。',
      ja: '近くに観光警察のブースがない場合は、局番なしの「1330（観光通訳案内電話）」または「112（警察）」に電話すると24時間日本語通訳サービスを受けられます。'
    },
    tags: ['관광경찰대', '관광경찰', '외국인도움', '불편신고', '안전여행', 'TouristPolice', 'EmergencyHelp']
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
  console.log('=== [ROUND 2 TOPIC UPGRADE] Replacing 6 Signs with High-Demand Tourist Signs ===');
  for (const s of REPLACED_6_SIGNS) {
    await synthesizeAudio(s);
    await new Promise(r => setTimeout(r, 250));
  }

  const allSigns = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
  const replacementMap = new Map(REPLACED_6_SIGNS.map(s => {
    const { spokenText, ...cleanSign } = s;
    return [cleanSign.id, cleanSign];
  }));

  const updatedSigns = allSigns.map(s => replacementMap.has(s.id) ? replacementMap.get(s.id) : s);
  fs.writeFileSync(samplePath, JSON.stringify(updatedSigns, null, 2), 'utf8');
  console.log('Updated 데이터/sample_signs.json with 6 new tourist signs!');

  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  const signsDataRegex = /const\s+SIGNS_DATA\s*=\s*\[[\s\S]*?\n\s*\];/;
  const replacement = `const SIGNS_DATA = ${JSON.stringify(updatedSigns, null, 2)};`;
  if (!signsDataRegex.test(html)) {
    throw new Error('Could not find SIGNS_DATA in index.html');
  }
  html = html.replace(signsDataRegex, replacement);
  fs.writeFileSync(indexHtmlPath, html, 'utf8');
  console.log('Updated index.html with 6 new tourist signs!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
