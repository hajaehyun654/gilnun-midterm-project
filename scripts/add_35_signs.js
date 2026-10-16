const fs = require('fs');
const path = require('path');

const samplePath = path.join(__dirname, '..', '데이터', 'sample_signs.json');
const currentSigns = JSON.parse(fs.readFileSync(samplePath, 'utf8'));

console.log('Current signs count:', currentSigns.length);

const NEW_35_SIGNS = [
  // 1. 식당/카페 (13개)
  {
    id: "res_006",
    nameKorean: "포장마차",
    pronunciationRoman: "Pojangmacha",
    category: "restaurant",
    imageUrl: "images/res_006.jpg",
    summary: {
      ko: "길거리 포장마차 & 야외 간식 노점",
      en: "Street Food Cart & Snack Stall",
      zh: "街头布帐马车 / 户外小吃摊",
      ja: "ポジャンマチャ (屋台・立ち食い軽食)"
    },
    description: {
      ko: "길가 천막이나 노점에서 따뜻한 어묵, 떡볶이, 붕어빵, 순대를 서서 먹거나 포장하는 한국의 대표 길거리 음식점입니다.",
      en: "Outdoor street food tents where you stand to eat fish cakes, tteokbokki, bungeoppang (fish pastry), and hot broth.",
      zh: "路边红色帐篷或小吃车，站着享用热气腾腾的鱼糕串、辣炒年糕、鲫鱼饼和米肠的韩国特色街头文化。",
      ja: "屋外のテントや屋台で、温かいおでん、トッポッキ、たい焼きなどを立ち食いまたはテイクアウトする韓国の代表的な屋台です。"
    },
    visitTips: {
      ko: [
        "어묵 꼬치 옆의 종이컵으로 따뜻한 어묵 국물을 무료로 떠마실 수 있습니다",
        "주로 계좌이체나 현금 결제를 선호합니다"
      ],
      en: [
        "You can scoop hot fish cake broth for free using paper cups next to the pot",
        "Cash or bank transfer is preferred over credit cards"
      ],
      zh: [
        "用鱼糕锅旁的纸杯可以免费盛热乎乎的鱼糕汤喝",
        "大部分小摊更偏好现金支付或转账"
      ],
      ja: [
        "おでん鍋の横にある紙コップで温かいスープを無料で飲めます",
        "主に現金または口座送金が好まれます"
      ]
    },
    difficulty: "beginner",
    tags: ["길거리음식", "어묵", "붕어빵", "현금"]
  },
  {
    id: "res_007",
    nameKorean: "메가MGC커피",
    pronunciationRoman: "Mega MGC Coffee",
    category: "restaurant",
    imageUrl: "images/res_007.jpg",
    summary: {
      ko: "대용량 가성비 테이크아웃 카페",
      en: "Large-Size Budget Takeout Coffee",
      zh: "超大容量高性价比外带咖啡厅",
      ja: "大容量・コスパ抜群テイクアウトカフェ"
    },
    description: {
      ko: "대용량 아메리카노와 달콤한 프라페, 과일 음료를 2천원~3천원대 저렴한 가격에 테이크아웃할 수 있는 인기 프랜차이즈입니다.",
      en: "Popular franchise serving massive 24oz Americanos and creative sweet frappes for around 2,000 to 3,500 KRW.",
      zh: "以2000~3000韩元左右的超低价格提供超大杯冰美式、特色冰沙和水果饮品的韩国国民外带咖啡连锁店。",
      ja: "約2,000〜3,500ウォンという手頃な価格で巨大サイズのアメリカノや甘いフラッペを楽しめる人気のテイクアウトカフェです。"
    },
    visitTips: {
      ko: [
        "매장 외부 키오스크에서 주문 후 영수증 번호가 호출되면 픽업합니다",
        "테이크아웃 전용 가격이며 매장 이용 시 다회용 컵으로 제공됩니다"
      ],
      en: [
        "Order at the outdoor touchscreen kiosk and pick up when your order number is called",
        "Takeout prices apply; dine-in requires reusable plastic cups"
      ],
      zh: [
        "在店铺外侧的自助点餐机点单，屏幕叫号后凭小票取餐",
        "主打外带；如在店内堂食需使用店内环保杯"
      ],
      ja: [
        "店外のキオスク(タッチパネル)で注文後、レシートの番号が呼ばれたら受け取ります",
        "テイクアウトがメインで、店内利用時は専用カップで提供されます"
      ]
    },
    difficulty: "beginner",
    tags: ["카페", "아메리카노", "가성비", "키오스크"]
  },
  {
    id: "res_008",
    nameKorean: "본죽",
    pronunciationRoman: "Bonjuk",
    category: "restaurant",
    imageUrl: "images/res_008.jpg",
    summary: {
      ko: "한국식 건강 영양죽 전문점",
      en: "Traditional Korean Healthy Porridge",
      zh: "韩国传统养生营养粥专门店",
      ja: "韓国伝統のお粥専門店"
    },
    description: {
      ko: "전복죽, 소고기야채죽, 호박죽, 낙지김치죽 등 정갈하고 소화가 잘되는 따뜻한 죽을 정갈한 반찬과 함께 제공합니다.",
      en: "Specialty chain serving comforting hot Korean porridges like abalone porridge, beef vegetable porridge, and sweet pumpkin porridge.",
      zh: "提供鲍鱼粥、牛肉蔬菜粥、南瓜甜粥及辣章鱼泡菜粥等温润养胃的韩国传统粥品专门店。",
      ja: "アワビ粥、牛肉野菜粥、かぼちゃ粥など、胃に優しく栄養たっぷりの温かいお粥を上品なおかずと共に提供する専門店です。"
    },
    visitTips: {
      ko: [
        "양이 매우 많으므로 2개 또는 3개 소형 용기로 나누어 포장해달라고 요청할 수 있습니다",
        "함께 나오는 장조림과 오징어초무침 반찬이 별미입니다"
      ],
      en: [
        "Portions are very large; you can ask to split your takeout into 2 or 3 smaller containers",
        "The beef jangjorim and pickled squid side dishes are famous favorites"
      ],
      zh: [
        "单份分量非常大，外带时可以要求店员分装成2个或3个小盒子",
        "随餐附送的牛肉酱肉丝和凉拌鱿鱼碎小菜非常爽口美味"
      ],
      ja: [
        "1人前の量がとても多いため、テイクアウト時は2〜3個の小容器に分けて包装してもらうことができます",
        "添え物の牛肉の醤油煮(チャンジョリム)とイカの塩辛が絶品です"
      ]
    },
    difficulty: "intermediate",
    tags: ["죽", "건강식", "전복죽", "포장"]
  },
  {
    id: "res_009",
    nameKorean: "설빙",
    pronunciationRoman: "Sulbing",
    category: "restaurant",
    imageUrl: "images/res_009.jpg",
    summary: {
      ko: "한국식 우유 눈꽃 빙수 디저트 카페",
      en: "Korean Snow Flake Milk Bingsu Cafe",
      zh: "韩国正宗雪花牛奶刨冰甜品咖啡厅",
      ja: "韓国式ミルク雪氷(ピンス)デザートカフェ"
    },
    description: {
      ko: "부드러운 우유 얼음을 눈꽃처럼 갈아 고소한 콩가루, 떡, 생딸기, 망고 등을 듬뿍 올린 한국의 대표 빙수 카페입니다.",
      en: "Famous dessert cafe serving finely shaved milk ice (Bingsu) loaded with roasted soybean powder, mochi, strawberries, or mango.",
      zh: "将细腻的牛奶冰刨成雪花状，铺满香浓黄豆粉、年糕粒、新鲜草莓或芒果的韩国代表性甜品冰品店。",
      ja: "ふわふわのミルク氷を雪のように削り、香ばしいきな粉、お餅、生イチゴ、マンゴーなどをたっぷりトッピングした有名ピンス店です。"
    },
    visitTips: {
      ko: [
        "함께 나오는 연유 소스를 조금씩 뿌려가며 섞지 않고 위에서부터 떠먹어야 맛있습니다",
        "여름뿐만 아니라 겨울에도 인기 만점 디저트입니다"
      ],
      en: [
        "Pour the condensed milk gradually and scoop from the top without stirring everything together",
        "Extremely popular in winter too, especially during strawberry season"
      ],
      zh: [
        "将附带的炼乳分次淋在上面，不要全部搅碎，直接用勺子从上往下舀着吃最美味",
        "不仅夏天火爆，冬天的草莓限定季同样人气爆棚"
      ],
      ja: [
        "添えられた練乳を少しずつかけながら、混ぜずに上からすくって食べるのが本場の食べ方です",
        "夏だけでなく冬のイチゴシーズンも大人気です"
      ]
    },
    difficulty: "intermediate",
    tags: ["디저트", "빙수", "인절미", "딸기"]
  },
  {
    id: "res_010",
    nameKorean: "한우 / 숯불갈비",
    pronunciationRoman: "Hanwoo / Sutbul-galbi",
    category: "restaurant",
    imageUrl: "images/res_010.jpg",
    summary: {
      ko: "프리미엄 한우 & 양념 숯불갈비 구이",
      en: "Premium Korean Beef & Charcoal Ribs",
      zh: "顶级韩牛 & 炭火调味牛排骨烤肉",
      ja: "高級韓牛＆炭火牛カルビ焼肉店"
    },
    description: {
      ko: "테이블 중앙 숯불 화로에 최상급 한국산 소고기(한우)와 달콤짭조름한 양념갈비를 구워 먹는 전통 외식 공간입니다.",
      en: "Specialty barbecue restaurant grilling top-grade native Korean beef (Hanwoo) and marinated ribs over tabletop charcoal grills.",
      zh: "在餐桌中央的真炭火炉上现烤韩国顶级本土牛肉(韩牛)及特制秘汁调味排骨的高档传统烤肉餐厅。",
      ja: "テーブルの炭火で最高級の韓国産牛肉(韓牛)や甘辛いタレに漬け込んだ骨付きカルビを焼いて食べる伝統的な焼肉店です。"
    },
    visitTips: {
      ko: [
        "보통 2인분 이상부터 주문 가능하며, 직원분이 고기를 직접 구워주고 잘라주기도 합니다",
        "고기를 다 먹은 후 후식 냉면이나 된장찌개를 곁들이는 것이 정석 코스입니다"
      ],
      en: [
        "Minimum order of 2 servings is common; staff often grill and cut the meat for you at the table",
        "Finishing with cold naengmyeon noodles or doenjang-jjigae soup is the classic course"
      ],
      zh: [
        "通常同一种肉需2인분(两人份)起点，店员通常会在桌边亲自帮忙剪肉和烤肉",
        "烤肉吃完后加点后食冷面(후식냉면)或大酱汤是韩国人的经典吃法"
      ],
      ja: [
        "基本的に2人前からの注文となり、店員さんがテーブルで肉を焼いてハサミで切ってくれることが多いです",
        "お肉の後はシメの冷麺やテンジャンチゲを頼むのが定番コースです"
      ]
    },
    difficulty: "intermediate",
    tags: ["고깃집", "한우", "갈비", "숯불"]
  },
  {
    id: "res_011",
    nameKorean: "감자탕 / 뼈해장국",
    pronunciationRoman: "Gamjatang / Bpye-haejangguk",
    category: "restaurant",
    imageUrl: "images/res_011.jpg",
    summary: {
      ko: "돼지 등뼈 우거지 얼큰 뚝배기 탕",
      en: "Pork Back-Bone Stew with Cabbage",
      zh: "辣味土豆猪脊骨火锅 / 解酒醒酒汤",
      ja: "豚背骨とウゴジの辛口煮込み鍋"
    },
    description: {
      ko: "부드럽게 삶은 돼지 등뼈와 배추 우거지, 들깨가루를 넣고 얼큰하고 깊게 끓여낸 든든한 한국의 소울푸드입니다.",
      en: "Hearty soup simmered with tender pork back-bones, dried cabbage greens, perilla seeds, and rich savory broth.",
      zh: "将炖得酥烂多汁的大块猪脊骨、干白菜与香浓野芝麻粉一同熬煮，浓郁热辣暖胃的韩国灵魂炖汤。",
      ja: "柔らかく煮込んだ豚の背骨、白菜のウゴジ(干し葉)、エゴマ粉をたっぷり入れて煮込んだピリ辛でコク深いスープ料理です。"
    },
    visitTips: {
      ko: [
        "1인 혼밥 시에는 뚝배기에 1인분씩 나오는 '뼈해장국'을 주문하면 됩니다",
        "뼈에 붙은 살코기는 함께 제공되는 겨자 소스에 찍어 먹습니다"
      ],
      en: [
        "For solo dining, order 'Bpye-haejangguk' which is individual 1-portion gamjatang in an earthen bowl",
        "Dip the meat pulled off the bone into the tangy yellow mustard sauce"
      ],
      zh: [
        "一人独自用餐时，可以直接点一人份石锅装的'醒酒汤(뼈해장국)'",
        "将骨头上撕下的软烂瘦肉蘸随餐配的黄色芥末酱油食用极具风味"
      ],
      ja: [
        "1人ご飯の際は、土鍋に1人前で提供される「ピョヘジャンクク(骨付きヘジャンクク)」を注文してください",
        "骨から外したお肉は添え物のマスタードタレにつけて食べます"
      ]
    },
    difficulty: "intermediate",
    tags: ["감자탕", "해장국", "24시간", "혼밥"]
  },
  {
    id: "res_012",
    nameKorean: "부대찌개",
    pronunciationRoman: "Budae-jjigae",
    category: "restaurant",
    imageUrl: "images/res_012.jpg",
    summary: {
      ko: "스팸 햄·소시지 퓨전 매콤 찌개",
      en: "Army Base Stew (Spam & Sausage)",
      zh: "部队火锅 / 香肠火腿辣浓汤",
      ja: "プデチゲ (部隊鍋・ソーセージ辛口鍋)"
    },
    description: {
      ko: "스팸, 비엔나소시지, 베이크드 빈스, 김치, 떡, 치즈 등을 매콤한 육수에 끓여 라면사리와 함께 즐기는 K-퓨전 전골입니다.",
      en: "Spicy stew created around army bases combining Spam, sausages, baked beans, kimchi, tofu, cheese, and instant ramen noodles.",
      zh: "源于美军基地周边的特色火锅，加入午餐肉罐头、香肠、泡菜、焗豆、芝士片与辛拉面共同炖煮的浓郁部队锅。",
      ja: "スパム、ソーセージ、キムチ、ベイクドビーンズ、チーズなどをピリ辛スープで煮込み、ラーメンの麺を入れて楽しむフュージョン鍋です。"
    },
    visitTips: {
      ko: [
        "찌개가 끓기 시작하면 라면 사리를 넣어 꼬들꼬들할 때 건져 먹어야 맛있습니다",
        "공깃밥은 무한 리필되거나 찌개를 밥 위에 덜어 비벼 먹습니다"
      ],
      en: [
        "Add the ramen noodles once it starts boiling and eat them while still slightly chewy",
        "Ladle the stew and toppings directly over your bowl of white rice"
      ],
      zh: [
        "汤底煮开后立即放入拉面饼，面条劲道稍硬时捞出最好吃",
        "舀一勺汤料和香肠直接浇在米饭上拌着吃最地道"
      ],
      ja: [
        "スープが沸騰したらラーメンの乾麺を割り入れ、少し硬めのうちに食べるのが美味しいです",
        "ご飯の上にスープと具材をかけて混ぜながら食べます"
      ]
    },
    difficulty: "beginner",
    tags: ["찌개", "라면사리", "스팸", "가성비"]
  },
  {
    id: "res_013",
    nameKorean: "냉면 / 칼국수",
    pronunciationRoman: "Naengmyeon / Kalguksu",
    category: "restaurant",
    imageUrl: "images/res_013.jpg",
    summary: {
      ko: "시원한 물냉면 & 쫄깃한 손칼국수",
      en: "Cold Buckwheat & Handmade Knife Noodles",
      zh: "冰镇水冷面 & 手工热刀削汤面",
      ja: "冷麺 (ネンミョン) ＆ カルグクス (韓国手打ち麺)"
    },
    description: {
      ko: "살얼음 동동 띄운 시원한 메밀 면요리(냉면)와 멸치/바지락 육수에 손으로 썬 따뜻한 면요리(칼국수) 전문점입니다.",
      en: "Noodle specialty shops serving icy cold buckwheat noodles (naengmyeon) and steaming hot handmade knife-cut noodles (kalguksu).",
      zh: "夏日清凉带薄冰的高汤荞麦水冷面，与以浓郁海鲜蛤蜊高汤为底的手工手切刀削面专门餐厅。",
      ja: "シャリシャリの氷が浮かぶ冷たいそば粉麺(冷麺)と、アサリや煮干しダシの温かい手打ちうどん風麺(カルグクス)の専門店です。"
    },
    visitTips: {
      ko: [
        "냉면에는 테이블 위의 식초와 겨자를 취향껏 두 바퀴씩 둘러 드세요",
        "칼국수 집은 매장에서 직접 담근 매콤한 겉절이 김치가 가장 중요한 맛의 포인트입니다"
      ],
      en: [
        "For naengmyeon, circle vinegar and yellow mustard twice over the bowl before eating",
        "For kalguksu, the freshly made spicy geotjeori kimchi is the star accompaniment"
      ],
      zh: [
        "吃水冷面时根据个人喜好在汤中沿碗边淋两圈白醋和芥末油更提味",
        "刀削面馆的灵魂在于每天现腌的新鲜爽脆浅腌辛辣白菜泡菜(겉절이)"
      ],
      ja: [
        "冷麺には卓上のお酢とからしをお好みで2回しほどかけて味を調えます",
        "カルグクス店は毎日手作りされる浅漬け生キムチ(コッチョリ)の味が自慢です"
      ]
    },
    difficulty: "beginner",
    tags: ["면요리", "냉면", "칼국수", "김치"]
  },
  {
    id: "res_014",
    nameKorean: "중국집 (짜장면 / 짬뽕)",
    pronunciationRoman: "Jjajangmyeon / Jjamppong",
    category: "restaurant",
    imageUrl: "images/res_014.jpg",
    summary: {
      ko: "달콤한 검은 춘장 짜장면 & 얼큰 짬뽕",
      en: "Korean-Chinese Black Bean & Seafood Noodles",
      zh: "韩国式中华料理店 (黑炸酱面 / 辣海鲜面 / 糖醋肉)",
      ja: "韓国式中華料理店 (ジャージャー麺・チャンポン)"
    },
    description: {
      ko: "달콤한 볶음 춘장 면요리인 짜장면, 해물 가득 얼큰한 짬뽕, 바삭한 탕수육을 파는 한국 고유의 대중음식점입니다.",
      en: "Korean-Chinese eateries serving iconic sweet black bean noodles (jjajangmyeon), spicy seafood noodle soup (jjamppong), and sweet & sour pork (tangsuyuk).",
      zh: "与传统中国菜截然不同、风靡全韩的浓黑香甜炸酱面、红亮香辣海鲜汤面与酸甜酥脆糖醋肉专属餐厅。",
      ja: "甘い黒味噌ダレのジャージャー麺、海鮮たっぷりの激辛チャンポン、サクサクのタンスユク(韓国風酢豚)を味わう大衆中華店です。"
    },
    visitTips: {
      ko: [
        "노란 단무지와 양파를 춘장에 찍어 곁들여 먹습니다",
        "짜장과 짬뽕 둘 다 먹고 싶을 땐 반반 메뉴인 '짬짜면'을 시킬 수 있습니다"
      ],
      en: [
        "Eat with yellow pickled radish slices dipped into the black sweet paste",
        "If you cannot decide, order 'Jjamjjamyeon' which comes in a divided bowl with both"
      ],
      zh: [
        "金黄甜脆腌萝卜片与生洋葱块蘸春酱是固定标配解腻小菜",
        "纠结选择困难时可以点'双拼面(짬짜면)'，一个碗里一半炸酱一半海鲜面"
      ],
      ja: [
        "黄色いたくあんと生玉ねぎを黒味噌ダレにつけて箸休めにします",
        "両方食べたい時は真ん中で分かれた器の「チャンチャミョン(半々メニュー)」が頼めます"
      ]
    },
    difficulty: "beginner",
    tags: ["짜장면", "탕수육", "배달", "단무지"]
  },
  {
    id: "res_015",
    nameKorean: "곱창 / 막창",
    pronunciationRoman: "Gopchang / Makchang",
    category: "restaurant",
    imageUrl: "images/res_015.jpg",
    summary: {
      ko: "고소하고 쫄깃한 소·돼지 특수부위 구이",
      en: "Grilled Beef & Pork Intestines (Gopchang)",
      zh: "香浓有嚼劲的牛肥肠 / 猪烤肠专门店",
      ja: "ホルモン焼き・コプチャン・マクチャン"
    },
    description: {
      ko: "돌판이나 숯불에 곱이 꽉 찬 소 곱창, 대창, 막창과 부추를 노릇노릇하게 구워 소주와 함께 즐기는 인기 구이 전문점입니다.",
      en: "Popular night dining spot grilling seasoned beef small intestines and entrails with chives until sizzling crispy on hot stone plates.",
      zh: "在石板或炭火上将内脂爆汁的牛小肠、牛大肠、皱胃与韭菜烤至焦香金黄，搭配真露烧酒的最佳夜市美食。",
      ja: "熱々の鉄板で旨味の詰まった牛や豚のホルモン、マルチョウ、ニラをカリッと香ばしく焼き、ソジュと一緒に楽しむ人気店です。"
    },
    visitTips: {
      ko: [
        "양념 부추를 불판 가장자리에 함께 올려 기름에 숨이 죽도록 구워 싸먹습니다",
        "다 먹고 남은 기름에 볶아주는 날치알 볶음밥은 필수 마무리입니다"
      ],
      en: [
        "Grill the seasoned chives on the edge of the pan so they soak up the savory oil",
        "Always finish by ordering 'Bokkeumbap' (fried rice with flying fish roe) made directly on the pan"
      ],
      zh: [
        "把随赠的新鲜辣拌韭菜放在烤盘边缘吸收油脂烤软后夹着肥肠一起吃",
        "吃完烤肠后利用底油翻炒的飞鱼籽炒饭(날치알 볶음밥)是绝对不可错过的压轴"
      ],
      ja: [
        "味付けニラを鉄板の端に乗せてホルモンの脂で一緒に炒めて巻いて食べます",
        "残った旨味の脂で作るトビコ炒めご飯(ポックンパ)は必須の締め料理です"
      ]
    },
    difficulty: "advanced",
    tags: ["곱창", "볶음밥", "술안주", "야식"]
  },
  {
    id: "res_016",
    nameKorean: "이삭토스트",
    pronunciationRoman: "Isaac Toast",
    category: "restaurant",
    imageUrl: "images/res_016.jpg",
    summary: {
      ko: "달콤한 특제 키위 소스의 K-길거리 토스트",
      en: "Sweet Signature Sauce Korean Street Toast",
      zh: "秘制甜果酱经典铁板韩国吐司三明治",
      ja: "イサックトースト (韓国式甘いホットサンド)"
    },
    description: {
      ko: "버터 두른 철판에 바삭하게 구운 식빵 사이에 햄, 치즈, 양배추, 달걀지단과 달콤한 특제 과일소스를 바른 국민 간식점입니다.",
      en: "Beloved Korean street toast franchise serving butter-griddled bread stuffed with ham, egg, cheese, shredded cabbage, and sweet kiwi sauce.",
      zh: "在黄油滋滋作响的大铁板上现烘吐司，夹入火腿、芝士、甘蓝丝、鸡蛋与独家秘制微甜奇异果酱的国民早点店。",
      ja: "バターを引いた鉄板で香ばしく焼いたパンに、ハム、卵、キャベツ、チーズと甘い特製フルーツソースを挟んだ定番サンドイッチ店です。"
    },
    visitTips: {
      ko: [
        "가장 인기 있는 대표 메뉴는 '햄스페셜 토스트'입니다",
        "포장 후 바로 따뜻할 때 드셔야 바삭한 식감을 제대로 느낄 수 있습니다"
      ],
      en: [
        "The most iconic bestseller is the 'Ham Special Toast' packed with crunchy shredded cabbage",
        "Best enjoyed immediately while warm and crispy right after takeout"
      ],
      zh: [
        "点单率最高的招牌常青树是'特制火腿吐司(햄스페셜)'，内含满满爽脆甘蓝丝",
        "外带后趁热立刻食用才能品尝到外酥里嫩的最佳口感"
      ],
      ja: [
        "一番人気の代表メニューは千切りキャベツ入りの「ハムスペシャル」です",
        "テイクアウト後、パンが温かいうちにすぐ食べるとサクサク感が格別です"
      ]
    },
    difficulty: "beginner",
    tags: ["토스트", "아침식사", "가성비", "간식"]
  },
  {
    id: "res_017",
    nameKorean: "닭갈비",
    pronunciationRoman: "Dak-galbi",
    category: "restaurant",
    imageUrl: "images/res_017.jpg",
    summary: {
      ko: "매콤달콤 철판 양념 닭고기 볶음",
      en: "Spicy Stir-Fried Chicken with Rice Cakes",
      zh: "韩式铁板辣炒鸡排 (春川辣炒鸡)",
      ja: "タッカルビ (甘辛鉄板鶏肉炒め)"
    },
    description: {
      ko: "커다란 둥근 무쇠 철판에 매콤달콤한 고추장 양념 닭고기, 양배추, 떡, 고구마를 주걱으로 볶아 먹는 춘천식 대표 음식점입니다.",
      en: "Tabletop stir-fry of diced marinated chicken, spicy gochujang sauce, cabbage, sweet potatoes, and chewy rice cakes in a massive cast iron pan.",
      zh: "在大铸铁圆盘上，将腌好的鲜嫩鸡腿肉块与甘蓝、地瓜条、年糕及特调甜辣酱现场翻炒的热闹韩式铁板美食。",
      ja: "大きな丸い鉄板で、甘辛いコチュジャンタレに漬け込んだ鶏肉、キャベツ、トッポッキ、サツマイモを目の前で炒めて食べる人気店です。"
    },
    visitTips: {
      ko: [
        "중간에 '치즈 사리'나 '우동 사리'를 추가하면 매운맛을 중화하고 훨씬 맛있습니다",
        "고기를 조금 남겨두었을 때 볶음밥을 주문해야 고기와 함께 볶아줍니다"
      ],
      en: [
        "Add 'Cheese Sari' or 'Udon Sari' halfway through to melt rich mozzarella into the spicy sauce",
        "Leave a few pieces of chicken before ordering fried rice so they chop it into the rice"
      ],
      zh: [
        "加点'芝士碎(치즈 사리)'铺在中间形成芝士小溪裹着鸡肉吃是绝配",
        "吃到最后记得留几块鸡肉再点炒饭，阿姨会剪碎鸡肉一起翻炒"
      ],
      ja: [
        "途中で「チーズサリ」や「うどんサリ」を追加するとマイルドになりさらに美味しくなります",
        "お肉を少し残した状態でポックンパ(炒めご飯)を注文するのがコツです"
      ]
    },
    difficulty: "beginner",
    tags: ["닭갈비", "철판볶음", "치즈", "볶음밥"]
  },
  {
    id: "res_018",
    nameKorean: "족발 / 보쌈",
    pronunciationRoman: "Jokbal / Bossam",
    category: "restaurant",
    imageUrl: "images/res_018.jpg",
    summary: {
      ko: "쫄깃한 한약재 돼지 족발 & 담백한 수육 쌈",
      en: "Braised Pig's Trotters & Steamed Pork Wraps",
      zh: "卤制弹牙猪蹄 & 鲜嫩白切猪肉菜包肉",
      ja: "チョッパル (豚足) ＆ ポッサム (茹で豚包み)"
    },
    description: {
      ko: "한약재 육수에 삶아 얇게 썬 쫄깃한 돼지 족발과 부드러운 수육을 매콤한 무말랭이 김치, 쌈채소와 함께 싸 먹는 인기 메뉴입니다.",
      en: "Korean braised pig trotters cooked with soy sauce and spices, paired with tender boiled pork slices wrapped in crisp lettuce and spicy radish kimchi.",
      zh: "用草药秘汤经数小时慢熬至胶原蛋白满满的焦糖色弹牙猪蹄，搭配水煮五花肉、生菜包叶与爽口萝卜泡菜的奢华夜宵。",
      ja: "漢方や特製醤油ダレでじっくり煮込んだモチモチの豚足(チョッパル)と、柔らかく茹でた豚肉を新鮮なサンチュやキムチで巻いて食べる料理です。"
    },
    visitTips: {
      ko: [
        "상추 위에 족발 한 점, 쌈장, 마늘 한 조각, 새우젓을 올려 한입에 싸서 드세요",
        "새콤달콤한 비빔 막국수와 세트로 함께 시켜 싸 먹는 것이 정석입니다"
      ],
      en: [
        "Make a wrap: Place pork on a lettuce leaf with ssamjang sauce, garlic, and salted shrimp sauce",
        "Order the combo set with spicy chilled buckwheat makguksu noodles"
      ],
      zh: [
        "生菜叶上放一片猪蹄，加少许虾酱、特制包饭酱和一片大蒜，包成一口吃掉最正宗",
        "通常搭配酸甜清爽的拌冷荞麦面(막국수)套餐组合点单解腻"
      ],
      ja: [
        "サンチュの上に豚足、サムジャン、ニンニク、アミの塩辛を乗せて一口で包んで食べます",
        "甘酸っぱいビビンマッククス(混ぜ蕎麦)がセットで付くコースが定番です"
      ]
    },
    difficulty: "intermediate",
    tags: ["족발", "보쌈", "야식", "쌈밥"]
  },

  // 2. 응급/안전 (7개)
  {
    id: "eme_004",
    nameKorean: "치과 (치과의원)",
    pronunciationRoman: "Chigwa",
    category: "emergency",
    imageUrl: "images/eme_004.jpg",
    summary: {
      ko: "충치 치료 & 치통 긴급 진료 치과의원",
      en: "Dental Clinic & Toothache Care",
      zh: "牙科诊所 / 补牙拔牙紧急牙痛治疗",
      ja: "歯科医院 (虫歯・歯痛の治療)"
    },
    description: {
      ko: "갑작스러운 치통, 충치, 치아 깨짐 등을 치료하는 1차 치과 의원입니다.",
      en: "First-line dental clinic treating sudden toothaches, cavities, and chipped teeth.",
      zh: "接诊突发牙痛、龋齿修补、牙齿断裂等急性口腔问题的正规牙科诊所。",
      ja: "急な歯の痛み、虫歯、詰め物の脱落などを治療する一次歯科医院です。"
    },
    visitTips: {
      ko: [
        "외국인 여행자도 여권 지참 시 비보험 일반 진료를 받을 수 있습니다",
        "접수 시 아픈 부위를 가리키며 '이빨이 아파요'라고 말하면 됩니다"
      ],
      en: [
        "Foreign travelers can receive non-insured general treatment by presenting a passport",
        "Say 'Ippal-i apayo' (My tooth hurts) while pointing to the sore spot during reception"
      ],
      zh: [
        "持护照即可在挂号台登记接受自费诊疗，无需韩国国民医保卡",
        "登记时用手指着牙齿说'Ippal-i apayo(这里牙痛)'即可交流"
      ],
      ja: [
        "外国人旅行者もパスポートを持参すれば自由診療(保険外)で受診できます",
        "受付で痛い歯を指差して「イッパリ アパヨ(歯が痛いです)」と伝えてください"
      ]
    },
    difficulty: "intermediate",
    tags: ["치과", "병원", "치통", "여권"]
  },
  {
    id: "eme_005",
    nameKorean: "이비인후과",
    pronunciationRoman: "Ibi-inhugwa",
    category: "emergency",
    imageUrl: "images/eme_005.jpg",
    summary: {
      ko: "귀·코·목 감기 전문 이비인후과의원",
      en: "Ear, Nose & Throat (ENT) Clinic",
      zh: "耳鼻喉科诊所 / 咽喉疼痛及重感冒专科",
      ja: "耳鼻咽喉科医院 (喉・鼻・耳の風邪専門)"
    },
    description: {
      ko: "목 통증, 인후염, 기침, 콧물, 중이염 등 호흡기 및 이비인후 질환을 전문 치료하는 동네 의원입니다.",
      en: "Specialty clinic treating sore throats, severe colds, cough, sinus congestion, and ear infections.",
      zh: "专门诊治喉咙肿痛咽喉炎、剧烈咳嗽流涕、中耳炎等呼吸道及五官感染的常见社区诊所。",
      ja: "喉の激痛、咳、鼻水、中耳炎など呼吸器や耳鼻科疾患を専門に診察する街の医院です。"
    },
    visitTips: {
      ko: [
        "진료 후 바로 처방전을 발급받아 1층의 약국에서 약을 조제받습니다",
        "감기로 목이 심하게 부었을 때 내과보다 더 빠르게 호전될 수 있습니다"
      ],
      en: [
        "After consultation, take the paper prescription to the pharmacy on the 1st floor",
        "Often relieves severe throat pain faster than general internal medicine with specialized spray treatments"
      ],
      zh: [
        "就诊结束后拿着医生开具的纸质处方单(처방전)，下楼到一楼药店买药",
        "遇到喉咙肿痛发声困难的重感冒时，去耳鼻喉科雾化喷药见效比普通内科更快"
      ],
      ja: [
        "診察後は処方箋を受け取り、建物の1階にある薬局ですぐに薬を調剤してもらいます",
        "風邪で喉が激しく腫れている時は内科よりも耳鼻科の方が処置が早く楽になります"
      ]
    },
    difficulty: "intermediate",
    tags: ["이비인후과", "목감기", "처방전", "병원"]
  },
  {
    id: "eme_006",
    nameKorean: "안과",
    pronunciationRoman: "Angwa",
    category: "emergency",
    imageUrl: "images/eme_006.jpg",
    summary: {
      ko: "눈 충혈 & 다래끼 전문 안과의원",
      en: "Ophthalmology Clinic & Eye Care",
      zh: "眼科诊所 / 眼睛充血肿痛红眼麦粒肿治疗",
      ja: "眼科医院 (目の充血・ものもらい治療)"
    },
    description: {
      ko: "눈 충혈, 결막염, 다래끼, 이물질 제거 등 안구 질환을 전문적으로 검사하고 안약을 처방하는 병원입니다.",
      en: "Eye doctor treating red eyes, conjunctivitis, styes, foreign object removal, and prescribing medicated eye drops.",
      zh: "检查治疗眼睛红肿充血、结膜炎、麦粒肿针眼及异物入眼，开具专用处方眼药水的眼科。",
      ja: "目の充血、結膜炎、ものもらい、異物除去などを診察し、治療用目薬を処方する眼科医院です。"
    },
    visitTips: {
      ko: [
        "렌즈 착용 중 충혈이 심해지면 즉시 렌즈를 빼고 안과를 방문하세요",
        "시력 검사 및 일회용 점안액 처방이 빠르게 진행됩니다"
      ],
      en: [
        "If your eyes turn red while wearing contact lenses, remove them immediately and visit an eye clinic",
        "Vision tests and prescription antibacterial eye drops are provided swiftly"
      ],
      zh: [
        "佩戴隐形眼镜时若突发眼睛严重充血发红，请立即摘下镜片前往眼科",
        "验光检查与处方消炎抗菌眼药水配药非常迅速高效"
      ],
      ja: [
        "コンタクト装用中に目が充血したら直ちに外し、眼科を受診してください",
        "視力検査や医療用目薬の処方が非常にスピーディに行われます"
      ]
    },
    difficulty: "intermediate",
    tags: ["안과", "결막염", "안약", "렌즈"]
  },
  {
    id: "eme_007",
    nameKorean: "정형외과",
    pronunciationRoman: "Jeonghyeong-oegwa",
    category: "emergency",
    imageUrl: "images/eme_007.jpg",
    summary: {
      ko: "발목 삠·골절 & 물리치료 정형외과의원",
      en: "Orthopedics & Physical Therapy Clinic",
      zh: "骨科诊所 / 扭伤骨折石膏及物理治疗",
      ja: "整形外科医院 (捻挫・骨折・リハビリ)"
    },
    description: {
      ko: "발목을 삐거나 뼈를 다쳤을 때 엑스레이(X-ray) 촬영, 깁스 고정, 물리치료를 받을 수 있는 병원입니다.",
      en: "Specialty clinic for sprained ankles, joint pain, fractures, providing X-ray diagnostics, splints, and physical therapy.",
      zh: "旅行扭伤脚踝、关节肌肉挫伤、骨折时拍摄X光片、打石膏护具固定及进行红外微波理疗的专科医院。",
      ja: "足首の捻挫や骨の怪我の際にレントゲン撮影、ギプス固定、リハビリ電気治療を受ける専門医院です。"
    },
    visitTips: {
      ko: [
        "여행 중 발목을 접질렸을 때 참지 말고 '엑스레이' 촬영을 요청하세요",
        "진료 후 온찜질이나 전기 자극 등 물리치료실로 이동하여 치료를 받습니다"
      ],
      en: [
        "If you sprain your ankle while walking, don't walk through the pain; ask for an X-ray here",
        "After the doctor examines you, you are guided to the physical therapy room for ice/heat therapy"
      ],
      zh: [
        "走路不慎崴脚严重肿胀时切勿硬撑，直接就诊告知需要拍X光片(엑스레이)",
        "医生看诊后会引导至专门的物理治疗室做冰敷理疗消肿"
      ],
      ja: [
        "旅行中に足首をひねった時は我慢せず、レントゲン撮影を頼んでください",
        "診察後は併設のリハビリ室に案内され、温熱治療や電気治療を受けます"
      ]
    },
    difficulty: "advanced",
    tags: ["정형외과", "엑스레이", "발목", "물리치료"]
  },
  {
    id: "eme_008",
    nameKorean: "피부과",
    pronunciationRoman: "Pibugwa",
    category: "emergency",
    imageUrl: "images/eme_008.jpg",
    summary: {
      ko: "피부 질환 & K-뷰티 레이저 스킨클리닉",
      en: "Dermatology & K-Beauty Skin Clinic",
      zh: "皮肤科诊所 / 过敏皮炎及轻医美水光激光",
      ja: "皮膚科医院 (皮膚トラブル・美肌レーザー)"
    },
    description: {
      ko: "알레르기, 두드러기, 벌레 물림 등 급성 피부 질환 치료뿐만 아니라 레이저 토닝 등 K-뷰티 시술을 겸하는 의원입니다.",
      en: "Clinics treating rashes, hives, and allergies, as well as renowned K-beauty laser toning and skincare treatments.",
      zh: "既治疗突发皮肤过敏、荨麻疹、水土不服湿疹，也提供韩国顶尖轻医美光子嫩肤注射护理的综合皮肤科。",
      ja: "アレルギー、蕁麻疹、虫刺されなどの治療から、レーザー施術などのK-Beauty美肌治療まで行う医院です。"
    },
    visitTips: {
      ko: [
        "'질환 진료'를 하는 전통 피부과와 '미용 시술' 중심 클리닉이 있으니 간판의 세부 표기를 확인하세요",
        "급성 두드러기는 먹는 항히스타민제를 처방받으면 1시간 내에 가라앉습니다"
      ],
      en: [
        "Check whether the sign says general medical clinic (피부과의원) or aesthetic cosmetic surgery center",
        "Acute allergic hives subside within an hour with prescription oral antihistamines"
      ],
      zh: [
        "有些主要接待看病(질환 진료)，有些主要做面部美容护理，注意区分门头标识",
        "水土不服急性荨麻疹风疹块口服医生开具的抗过敏药后1小时内即可迅速消退"
      ],
      ja: [
        "一般皮膚科(保険診療)と美容専門クリニックがあるので、看板の表記を確認してください",
        "急性アレルギーによる蕁麻疹は内服薬を処方してもらうと1時間ほどで治まります"
      ]
    },
    difficulty: "advanced",
    tags: ["피부과", "알레르기", "미용", "클리닉"]
  },
  {
    id: "eme_009",
    nameKorean: "한의원",
    pronunciationRoman: "Han-ui-won",
    category: "emergency",
    imageUrl: "images/eme_009.jpg",
    summary: {
      ko: "침·뜸·부항 한국 전통 한방 의원",
      en: "Traditional Korean Oriental Medicine Clinic",
      zh: "韩医院 / 针灸拔罐推拿传统韩医诊所",
      ja: "韓医院 (ハニウォン・韓国伝統鍼灸院)"
    },
    description: {
      ko: "녹색 십자가나 한자 간판이 많으며, 손목이나 허리가 아플 때 침(鍼), 부항, 뜸, 첩약(한약)을 시술하는 전통 의료기관입니다.",
      en: "Traditional Korean medicine clinics using acupuncture, cupping, moxibustion, and herbal decoctions for pain relief.",
      zh: "挂有绿色十字标识的传统韩方诊所，运用针灸无痛细针、拔火罐、艾灸和中草药针对肌肉酸痛扭伤进行理疗。",
      ja: "緑の十字架が目印で、腰痛や関節痛の際に鍼(はり)、カッピング(吸い玉)、お灸を施術する伝統医療機関です。"
    },
    visitTips: {
      ko: [
        "오랜 도보 여행으로 종아리나 허리가 뭉쳤을 때 침과 부항 치료를 받으면 피로가 빠르게 풀립니다",
        "외국인도 간편하게 접수 후 따뜻한 물리치료 침대에 누워 시술받습니다"
      ],
      en: [
        "Ideal for soothing heavy sore legs or back strain after long walking tours in Seoul",
        "Lie down on the heated thermal examination bed while the licensed doctor applies sterile acupuncture"
      ],
      zh: [
        "长时间特种兵徒步旅行导致小腿胀痛腰酸背痛时，拔罐扎针消痛去湿气效果极佳",
        "挂号后躺在温热的红外理疗床上接受专业正规医师施针拔罐"
      ],
      ja: [
        "長時間の徒歩旅行で足や腰が疲れた際、鍼やカッピングを受けると疲労回復に効果的です",
        "温かい電気毛布付きベッドに横になり、リラックスして施術を受けられます"
      ]
    },
    difficulty: "advanced",
    tags: ["한의원", "침", "부항", "전통의학"]
  },
  {
    id: "eme_010",
    nameKorean: "응급실 / 종합병원",
    pronunciationRoman: "Eung-geupsil",
    category: "emergency",
    imageUrl: "images/eme_010.jpg",
    summary: {
      ko: "24시간 연중무휴 긴급 응급의료센터",
      en: "24-Hour Hospital Emergency Room (ER)",
      zh: "综合医院急诊室 / 24小时紧急救护中心",
      ja: "総合病院救急室 (24時間年中無休救急センター)"
    },
    description: {
      ko: "야간, 주말, 공휴일에 일반 병원이 문을 닫았을 때 고열, 급체, 부상 환자를 24시간 치료하는 대형 병원 응급실입니다.",
      en: "24/7 hospital emergency center treating sudden high fevers, severe injuries, and acute illnesses when regular clinics are closed.",
      zh: "夜间、周末及法定节假日普通门诊关门时，24小时接诊突发高烧、严重外伤和急性胃肠炎的急救中心。",
      ja: "夜間や休日に一般医院が閉まっている時、高熱や激しい腹痛、怪我を24時間治療する総合病院の救急外来です。"
    },
    visitTips: {
      ko: [
        "빨간색 글씨로 '응급의료센터' 또는 '응급실'이라고 크게 적힌 출입구로 바로 들어가세요",
        "여권과 해외여행자보험 증서를 챙겨가면 사후 보험금 청구 시 서류 발급이 용이합니다"
      ],
      en: [
        "Enter directly through the red-lit door marked '응급실' (Emergency Center)",
        "Bring your passport and travel insurance policy to request an English medical certificate for reimbursement"
      ],
      zh: [
        "认准写有醒目红色字样'응급의료센터(急救中心)'或'응급실'的专用夜间急诊通道进入",
        "记得带上护照，就诊后索取英文诊断书以便回国向境外旅游保险理赔申请报销"
      ],
      ja: [
        "赤い文字で大きく「응급의료센터(救急医療センター)」と書かれた専用入口から入ります",
        "パスポートを持参し、海外旅行保険請求用の英文診断書と領収書を発行してもらってください"
      ]
    },
    difficulty: "advanced",
    tags: ["응급실", "24시간", "병원", "여권"]
  },

  // 3. 쇼핑/생활편의 (8개)
  {
    id: "shp_004",
    nameKorean: "안경점",
    pronunciationRoman: "An-gyeong-jeom",
    category: "shopping",
    imageUrl: "images/shp_004.jpg",
    summary: {
      ko: "당일 20분 즉석 시력검사 & 안경 맞춤",
      en: "Speedy 20-Minute Optical & Eyewear Store",
      zh: "眼镜配镜店 / 当日20分钟立等可取验光配镜",
      ja: "メガネ・コンタクトレンズ専門店"
    },
    description: {
      ko: "최첨단 정밀 검안 기계로 즉석 시력을 측정하고, 20분~30분 만에 안경과 선글라스를 저렴하고 빠르게 맞춰주는 전문점입니다.",
      en: "High-tech optical shops offering free precision eye exams and crafting custom prescription eyeglasses in just 20 minutes.",
      zh: "配备高精密全自动验光仪，免费测视力并可在20~30分钟内极速现配防蓝光眼镜、近视镜和隐形眼镜的专业店铺。",
      ja: "最新の検眼機器で無料測定し、わずか20〜30分で高品質なメガネを安く即日仕上げてくれる専門店です。"
    },
    visitTips: {
      ko: [
        "기존에 쓰던 안경을 건네주면 렌즈 도수를 기계로 읽어 동일하게 바로 제작해 줍니다",
        "일회용 컬러 렌즈나 브랜드 선글라스도 면세 혜택과 함께 저렴하게 구매할 수 있습니다"
      ],
      en: [
        "Hand over your existing glasses and they scan your exact prescription in 10 seconds",
        "Daily color contact lenses and trendy sunglasses are available duty-free at budget prices"
      ],
      zh: [
        "将平时佩戴的旧眼镜递给店员，仪器几秒钟即可精准测出当前镜片度数并直接复刻",
        "各种日抛美瞳隐形眼镜和潮流太阳镜种类极全且支持现场退税免税"
      ],
      ja: [
        "普段使っているメガネを渡すと、レンズ度数を瞬時に読み取って同じ度数で作ってくれます",
        "使い捨てカラーコンタクトやサングラスも免税で格安に購入できます"
      ]
    },
    difficulty: "intermediate",
    tags: ["안경", "렌즈", "시력검사", "즉석제작"]
  },
  {
    id: "shp_005",
    nameKorean: "무인 아이스크림 할인점",
    pronunciationRoman: "Muin Ice Cream",
    category: "shopping",
    imageUrl: "images/shp_005.jpg",
    summary: {
      ko: "24시간 셀프 계산 간식 & 아이스크림점",
      en: "24H Unmanned Self-Checkout Ice Cream & Snacks",
      zh: "24小时无人值守雪糕冷饮零食折扣店",
      ja: "無人アイスクリーム・お菓子割引店 (24時間)"
    },
    description: {
      ko: "직원 없이 24시간 불이 켜져 있으며, 냉동고에서 막대 아이스크림과 과자를 골라 바코드 키오스크로 직접 결제하는 무인 매장입니다.",
      en: "Staff-free 24/7 self-service convenience stores selling ice cream bars and Korean snacks at 50% to 70% discounted prices.",
      zh: "店内无员工全天24小时亮灯营业，从冰柜自选雪糕冷饮与零食，在自助收银机扫条形码刷卡结账的特色便民店。",
      ja: "店員がおらず24時間オープンしており、冷凍庫からアイスやお菓子を選んでバーコード決済する無人店舗です。"
    },
    visitTips: {
      ko: [
        "막대 아이스크림이 500원~800원으로 편의점의 절반 이하 가격이라 가성비가 뛰어납니다",
        "결제 키오스크에 상품 바코드를 직접 스캔한 후 신용카드나 삼성페이로 결제합니다"
      ],
      en: [
        "Ice cream popsicles cost as little as 500 to 800 KRW, less than half the price of convenience stores",
        "Scan each product barcode at the kiosk and pay via credit card or T-money"
      ],
      zh: [
        "单只雪糕仅需500~800韩元左右，价格不到便利店的一半，性价比极高",
        "在屏幕前对准条形码嘀一下扫描，插入海外信用卡或感应Apple/Samsung Pay结账"
      ],
      ja: [
        "バーアイスが1本500〜800ウォンと、コンビニの半額以下で買えるのでコスパ抜群です",
        "自分でキオスクのバーコードリーダーにかざし、クレジットカードやT-moneyで決済します"
      ]
    },
    difficulty: "beginner",
    tags: ["무인매장", "아이스크림", "가성비", "키오스크"]
  },
  {
    id: "shp_006",
    nameKorean: "아트박스 (문구팬시점)",
    pronunciationRoman: "Artbox",
    category: "shopping",
    imageUrl: "images/shp_006.jpg",
    summary: {
      ko: "캐릭터 문구 팬시 & 아기자기한 선물샵",
      en: "Artbox Character Stationery & Gift Shop",
      zh: "ARTBOX文具杂货店 / 萌趣卡通周边与伴手礼",
      ja: "ARTBOX (キャラクター文具・雑貨ギフトショップ)"
    },
    description: {
      ko: "다양한 동물 캐릭터 학용품, 다이어리, 파우치, 텀블러, 여행용 미니 소품, 독특한 파티 용품을 파는 대형 문구 라이프스타일 샵입니다.",
      en: "Vibrant lifestyle stores packed with cute character stationery, journals, travel accessories, plushies, and creative Korean gifts.",
      zh: "汇集各种萌系原创卡通文具、手账胶带、高颜值收纳包、便携旅行生活好物与伴手礼的大型潮流杂货店。",
      ja: "可愛いキャラクター文房具、日記帳、ポーチ、旅行用小物、ユニークなギフトが揃う人気チェーン店です。"
    },
    visitTips: {
      ko: [
        "한국어 타이포그래피가 들어간 위트 있는 스티커와 키링은 최고의 여행 기념품입니다",
        "휴대폰 케이스, 충전 케이블, 여행용 미니 어댑터 등도 한곳에서 살 수 있습니다"
      ],
      en: [
        "Quirky stickers and keyrings featuring funny Korean Hangul typography make fantastic souvenirs",
        "Great place to pick up emergency phone cables, power banks, and travel pouches"
      ],
      zh: [
        "印有幽默有趣韩语字样的贴纸、钥匙扣和冰箱贴是送给朋友的最佳轻便伴手礼",
        "还能一站式买到应急充电线、转换插头、护照夹和便携分装瓶"
      ],
      ja: [
        "ハングル文字が入ったユニークなステッカーやキーリングはお土産に最適です",
        "スマホ充電コードや変換プラグ、ポーチなどの旅行便利グッズもここで揃います"
      ]
    },
    difficulty: "beginner",
    tags: ["문구", "기념품", "선물", "스티커"]
  },
  {
    id: "shp_007",
    nameKorean: "전통시장 / 재래시장",
    pronunciationRoman: "Jeontong Sijang",
    category: "shopping",
    imageUrl: "images/shp_007.jpg",
    summary: {
      ko: "활기찬 먹거리와 정이 넘치는 전통시장",
      en: "Traditional Korean Street Market",
      zh: "传统在来市场 / 充满烟火气的本土小吃大集",
      ja: "伝統市場 (在来市場・屋台グルメと活気あふれる市場)"
    },
    description: {
      ko: "광장시장, 남대문시장처럼 길게 이어진 골목에서 빈대떡, 마약김밥, 꽈배기, 과일, 건어물을 저렴하게 파는 한국의 유서 깊은 시장입니다.",
      en: "Historic open-air markets like Gwangjang Market where long alleys bustle with mung bean pancakes, street food, fruits, and crafts.",
      zh: "如广藏市场、南大门市场般充满烟火气，长街两旁摆满现烙绿豆煎饼、麻药小紫菜包饭、麻花与干货的水果市集。",
      ja: "広蔵市場や南大門市場のように、ピンデトック(緑豆チヂミ)、麻薬キンパ、揚げパンなどを売る活気あふれる市場です。"
    },
    visitTips: {
      ko: [
        "식사 매대에서는 현금이나 계좌이체가 기본이며, 온누리상품권도 사용 가능합니다",
        "시장의 중앙 먹거리 골목 의자에 앉아 즉석에서 부쳐주는 뜨거운 전을 맛보세요"
      ],
      en: [
        "Cash is king at food stalls, though major souvenir shops accept credit cards",
        "Sit on the heated bench along the central alley and enjoy sizzling mung bean pancakes made right in front of you"
      ],
      zh: [
        "小吃摊位大部分以现金或转账为主，部分支持韩国通用传统市场专用消费券",
        "直接坐在摊位前带电热毯的长条木凳上，品尝阿姨现烙的滚烫酥脆绿豆饼体验最纯正氛围"
      ],
      ja: [
        "屋台の食べ歩きは現金払いが基本なので、小銭や千ウォン札を用意しておきましょう",
        "市場の中央にある屋台のベンチに座り、目の前で焼いてくれるアツアツのチヂミを味わえます"
      ]
    },
    difficulty: "intermediate",
    tags: ["전통시장", "광장시장", "빈대떡", "현금"]
  },
  {
    id: "shp_008",
    nameKorean: "대형마트 (이마트 / 롯데마트)",
    pronunciationRoman: "Daehyeong Mart",
    category: "shopping",
    imageUrl: "images/shp_008.jpg",
    summary: {
      ko: "과자·라면 대량 쇼핑 & 즉석 델리 코너",
      en: "Hypermarket (E-Mart / Lotte Mart)",
      zh: "大型综合超级市场 (易买得 / 乐天玛特 / 佳施)",
      ja: "大型マート (Eマート / ロッテマート)"
    },
    description: {
      ko: "이마트, 롯데마트, 홈플러스처럼 신선식품, 한국 과자, 봉지 라면 묶음, 김, 화장품을 저렴하게 원스톱 대량 쇼핑하는 대형 유통 매장입니다.",
      en: "Mega supermarkets like E-Mart and Lotte Mart offering massive selections of instant noodles, seaweed, snacks, and ready-to-eat deli foods.",
      zh: "如易买得(E-Mart)、乐天玛特(Lotte Mart)等大型仓储连锁，是成箱大包扫货韩国辛拉面、海苔脆片、零食及熟食炸鸡的购物圣地。",
      ja: "Eマートやロッテマートなど、韓国のお菓子、袋ラーメンのまとめ買い、韓国海苔、お惣菜が揃う巨大スーパーです。"
    },
    visitTips: {
      ko: [
        "고객만족센터나 셀프 계산대에서 즉시 외국인 부가세 즉시환급(Tax Free) 혜택을 받을 수 있습니다",
        "매월 둘째·넷째 주 일요일은 유통법에 따라 정기 휴무일인 곳이 많으니 요일을 확인하세요"
      ],
      en: [
        "Get instant Tax-Refund discounts directly at the checkout register with your passport",
        "Most hypermarkets close on the 2nd and 4th Sunday of every month due to regulations"
      ],
      zh: [
        "结账时出示护照原件即可在收银台直接享受即时退税(Tax Free)立减优惠",
        "受韩国法律规定，多数大超市在每月第二、第四个周日统一公休歇业，请提前确认行程"
      ],
      ja: [
        "パスポートを提示するとレジでその場で即時免税(Tax Refund)割引が受けられます",
        "毎月第2・第4日曜日は法律により定休日の店舗が多いので営業日をチェックしましょう"
      ]
    },
    difficulty: "beginner",
    tags: ["마트", "라면", "김", "텍스프리"]
  },
  {
    id: "shp_009",
    nameKorean: "코인빨래방",
    pronunciationRoman: "Coin Laundry",
    category: "shopping",
    imageUrl: "images/shp_009.jpg",
    summary: {
      ko: "24시간 셀프 세탁 & 초고속 열풍 건조기",
      en: "24-Hour Self-Service Coin Laundromat",
      zh: "24小时自助投币洗衣房 / 大容量强力烘干",
      ja: "コインランドリー (24時間セルフ洗濯・乾燥)"
    },
    description: {
      ko: "여행 중 밀린 빨래를 대형 드럼 세탁기에 넣고 30분 만에 빨래와 초고속 고온 열풍 건조까지 뽀송뽀송하게 끝마치는 무인 빨래방입니다.",
      en: "24/7 automated laundromats equipped with massive industrial washers and high-heat tumblers that wash and dry clothes in under an hour.",
      zh: "旅行途中换洗衣物堆积时，使用超大容量工业滚筒洗衣机与高温热风烘干机，1小时内彻底洗净烘干香喷喷的自助洗衣店。",
      ja: "大型洗濯機と強力ガス乾燥機を備え、旅行中の洗濯物を約1時間でふわふわに洗い上げて乾かせる無人施設です。"
    },
    visitTips: {
      ko: [
        "세제와 섬유유연제는 세탁기에서 자동으로 투입되는 매장이 대부분입니다",
        "건조기 전용 정전기 방지 향기 시트(바운스)는 동전 자판기에서 500원에 구입할 수 있습니다"
      ],
      en: [
        "Detergent and fabric softener are automatically injected inside the machines in most modern branches",
        "Buy a scented anti-static dryer sheet ('Bounce') from the 500 KRW coin dispenser"
      ],
      zh: [
        "绝大多数现代洗衣机在启动时都会自动注入专业洗衣液和柔顺剂，无需自带",
        "烘干时可在店内投币机花500韩元买一张烘干专用防静电香氛柔顺纸(Bounce)一同放入"
      ],
      ja: [
        "洗剤と柔軟剤は洗濯機から自動投入される店舗がほとんどなので持参不要です",
        "乾燥機用の静電気防止ソフターシートは自販機にて500ウォンで購入できます"
      ]
    },
    difficulty: "intermediate",
    tags: ["빨래방", "세탁기", "건조기", "24시간"]
  },
  {
    id: "shp_010",
    nameKorean: "백화점",
    pronunciationRoman: "Baekhwajeom",
    category: "shopping",
    imageUrl: "images/shp_010.jpg",
    summary: {
      ko: "명품 패션·면세점 & 지하 미식 푸드코트",
      en: "Luxury Department Store & Gourmet Food Hall",
      zh: "精品百货商场 (乐天 / 现代 / 新世界 / 专门免税店)",
      ja: "デパート・百貨店 (ロッテ / 現代 / 新世界)"
    },
    description: {
      ko: "신세계, 롯데, 현대백화점처럼 고급 명품 패션, K-패션 팝업, 지하 프리미엄 푸드코트와 면세점 쇼핑을 한 번에 즐기는 쇼핑몰입니다.",
      en: "Prestigious stores like Shinsegae and Hyundai Department Store featuring luxury brands, trendy K-fashion pop-ups, and legendary basement gourmet food halls.",
      zh: "如乐天、新世界、现代百货(The Hyundai)，集结国际大牌名品、顶流K-Fashion快闪潮牌、地下一层网红高阶美食广场于一体的殿堂级商场。",
      ja: "新世界、ロッテ、現代百貨店のように、高級ブランド、話題のK-Fashionポップアップ、地下デパ地下グルメが一堂に会する大型商業施設です。"
    },
    visitTips: {
      ko: [
        "지하 1층(B1) 식품관에는 한국의 유명 디저트와 맛집들이 모여 있어 실내 식사하기에 최고입니다",
        "상층부의 텍스리펀드 데스크에서 여권을 제시하고 공항 세금 환급 도장을 받으세요"
      ],
      en: [
        "The Basement 1 (B1) Food Hall is the ultimate indoor foodie heaven gathering popular trendy desserts",
        "Visit the Tax-Refund Desk on upper floors with your passport for seamless customs paperwork"
      ],
      zh: [
        "地下一层(B1)的美食馆汇集了全韩最火爆的排队网红甜品与老字号餐厅，是室内避雨吹冷气聚餐最佳去处",
        "顶楼通常设有外国人专属退税服务中心(Tax Refund Lounge)，出示护照可办理预退税"
      ],
      ja: [
        "地下1階(B1)の「食品館(デパ地下)」には韓国中の有名スイーツや名店が集結しており、雨の日ランチに最高です",
        "上層階のタックスリファンドカウンターでパスポートを提示して免税手続きを行いましょう"
      ]
    },
    difficulty: "beginner",
    tags: ["백화점", "쇼핑", "푸드코트", "면세점"]
  },
  {
    id: "shp_011",
    nameKorean: "지하철역 출입구",
    pronunciationRoman: "Jihacheol-yeok",
    category: "shopping",
    imageUrl: "images/shp_011.jpg",
    summary: {
      ko: "노선 번호 & 출구 번호가 적힌 지하철 표지",
      en: "Subway Station Numbered Entrance Pillar",
      zh: "地铁站出入口标牌 / 线路色标与出口数字",
      ja: "地下鉄駅出入口 (路線番号・出口番号標識)"
    },
    description: {
      ko: "역 이름(한글/영문/한자), 노선 고유 색상 번호, 그리고 주변 약속 장소의 기준이 되는 출구 번호가 노란색 사각형으로 크게 적힌 기둥입니다.",
      en: "Color-coded station signposts showing station names in 4 languages, line numbers, and yellow rectangular exit numbers.",
      zh: "高耸在街道边的标志性立柱，标明站点四语名称、清晰地铁线路线路色块与硕大的黄色方形出口数字编号(1~12号)。",
      ja: "駅名(4カ国語表記)、路線カラーと番号、待ち合わせの目印となる黄色い出口番号が記された駅の出入口ポールです。"
    },
    visitTips: {
      ko: [
        "한국에서 길을 찾거나 만날 때는 항상 '몇 호선 무슨 역 몇 번 출구'를 기준으로 정합니다",
        "엘리베이터나 에스컬레이터 유무가 출구 번호 옆 픽토그램으로 친절히 안내되어 있습니다"
      ],
      en: [
        "In Korea, meetups are almost always coordinated by 'Line X, Station Name, Exit Number Y'",
        "Pictograms beside the exit number show whether that exit has escalators or elevators"
      ],
      zh: [
        "在韩国问路或朋友约见碰头时，最关键的地标永远是'几号线某某站几号出口'",
        "出口数字旁边画有无障碍直梯或自动扶梯小图标，带大行李箱时一定要优先选择对应出口"
      ],
      ja: [
        "韓国で待ち合わせをする時は必ず「〇号線〇〇駅〇番出口」を基準にします",
        "出口番号の横にエスカレーターやエレベーターのピクトグラムが描かれているか確認すると移動が楽です"
      ]
    },
    difficulty: "beginner",
    tags: ["지하철", "교통", "출구번호", "티머니"]
  },

  // 4. 놀거리/여가 (7개)
  {
    id: "lei_005",
    nameKorean: "방탈출카페",
    pronunciationRoman: "Bangtalchul Cafe",
    category: "leisure",
    imageUrl: "images/lei_005.jpg",
    summary: {
      ko: "60분 테마 추리 밀실 탈출 게임 카페",
      en: "60-Minute Themed Escape Room Game Cafe",
      zh: "密室逃脱咖啡厅 / 60分钟实景搜证解谜推理",
      ja: "リアル脱出ゲームカフェ (60分制限)"
    },
    description: {
      ko: "공포, 추리, SF, 판타지 등 영화 세트장 같은 밀실에 갇혀 60분 동안 자물쇠 암호와 전자 장치 단서를 풀어 탈출하는 실내 체험장입니다.",
      en: "Immersive entertainment rooms where teams are locked inside movie-like sets to solve locks, hidden devices, and riddles in 60 minutes.",
      zh: "团队被关在如同电影置景般的逼真主题密室中，利用限时60分钟寻找线索解开密码锁与机关逃出房间的年轻人超人气娱乐。",
      ja: "ホラーや推理などの映画セットのような密室に閉じ込められ、暗号や仕掛けを解いて60分以内に脱出する体験型カフェです。"
    },
    visitTips: {
      ko: [
        "주말에는 예약이 필수이며, 영어 지문(English Guide)을 지원하는 테마를 사전 확인하세요",
        "힌트가 필요할 땐 방 안에 비치된 스마트폰 인터폰으로 힌트 코드를 입력합니다"
      ],
      en: [
        "Advance online reservations are crucial; look for themes labeled 'English Supported'",
        "If stuck, use the provided smartphone walkie-talkie inside the room to request hints"
      ],
      zh: [
        "周末通常爆满必须提前在官网预约，建议提前咨询选择支持全英文线索提示(English Supported)的主题",
        "遇到瓶颈卡关时，可以使用房间内配备的专用手机对讲机输入代码获取提示"
      ],
      ja: [
        "週末は事前予約が必須です。英語対応(English Available)のテーマがあるか事前に確認しましょう",
        "行き詰まった時は部屋にある専用スマホでヒントコードを入力すると答えへの誘導が見られます"
      ]
    },
    difficulty: "advanced",
    tags: ["방탈출", "추리", "게임", "예약"]
  },
  {
    id: "lei_006",
    nameKorean: "보드게임카페",
    pronunciationRoman: "Board Game Cafe",
    category: "leisure",
    imageUrl: "images/lei_006.jpg",
    summary: {
      ko: "음료와 함께 수백 종 게임을 즐기는 라운지",
      en: "Board Game Lounge with Hundreds of Games",
      zh: "桌游咖啡厅 / 边喝奶茶边畅玩数百款经典桌游",
      ja: "ボードゲームカフェ (ドリンク＆ゲーム遊び放題)"
    },
    description: {
      ko: "시간당 요금을 내고 진열된 수백 종의 세계 보드게임을 자유롭게 가져와 음료, 떡볶이, 스낵을 먹으며 친구들과 즐기는 놀이 공간입니다.",
      en: "Social cafes where you pay an hourly rate to play hundreds of party, strategy, and card games while sipping iced tea and snacks.",
      zh: "按小时计费的休闲包厢，可自由拿取架上数百款正版益智/派对卡牌桌游，同时点冷饮小吃与朋友度过欢聚时光。",
      ja: "時間制の料金で、棚に並ぶ数百種類のボードゲームを自由に選んでドリンクや軽食と一緒に楽しめるプレイスペースです。"
    },
    visitTips: {
      ko: [
        "테이블마다 비치된 태블릿으로 게임 규칙 설명 영상을 한국어/영어로 볼 수 있습니다",
        "1인 1음료 주문이 필수 규칙인 곳이 많습니다"
      ],
      en: [
        "Tablets at each private booth play short tutorial videos explaining game rules clearly",
        "Ordering 1 beverage per person is a standard house policy"
      ],
      zh: [
        "每个独立卡座的桌上都配有一台平板电脑，可播放简短直观的各款桌游规则视频讲解",
        "通常规定每位进店顾客必须单独点一杯饮品(1인 1음료)"
      ],
      ja: [
        "各テーブルのタブレットでゲームのルール説明動画を見ることができます",
        "1人につき1ドリンクの注文が必須となっているお店がほとんどです"
      ]
    },
    difficulty: "intermediate",
    tags: ["보드게임", "카페", "루미큐브", "태블릿"]
  },
  {
    id: "lei_007",
    nameKorean: "당구장",
    pronunciationRoman: "Danggu-jang",
    category: "leisure",
    imageUrl: "images/lei_007.jpg",
    summary: {
      ko: "4구·3쿠션 & 포켓볼 당구 스포츠 클럽",
      en: "Billiards & Pocket Pool Hall",
      zh: "台球厅 / 4球开伦三颗星与美式九球",
      ja: "ビリヤード場 (韓国式4球＆ポケットビリヤード)"
    },
    description: {
      ko: "파란색 당구대에서 주황/하양 공으로 치는 한국 고유의 4구 경기와 포켓볼을 치며 자장면을 배달시켜 먹는 독특한 한국 레저 공간입니다.",
      en: "Korean pool halls famous for 4-ball carom billiards on pocketless tables and pocket pool, where customers traditionally order delivery jjajangmyeon.",
      zh: "布满专业台球桌的休闲球房，提供韩国独有的四球开伦对决与美式落袋台球，且有边打球边叫外卖炸酱面在球桌边吃喝的奇妙文化。",
      ja: "ポケットのない台で4つの玉を当てる韓国独特の「4球(サグ)」やポケットビリヤードを楽しみ、出前中華を取る文化がある場所です。"
    },
    visitTips: {
      ko: [
        "시간제 요금으로 계산되며 경기 후 카운터에서 이용 시간을 결제합니다",
        "경기 중 시원한 옥수수수염차나 캔음료가 무료 서비스로 제공되기도 합니다"
      ],
      en: [
        "Charged by the minute; you pay at the front counter when you wrap up your game",
        "Complimentary cold iced tea or canned coffee is often served to your table upon arrival"
      ],
      zh: [
        "按分钟计时收费，打完球后到前台收银处结账",
        "开台通常会免费为客人送上一整罐冰镇玉米须茶或罐装咖啡解渴"
      ],
      ja: [
        "分刻みの時間制料金で、ゲーム終了後にカウンターでプレイ代金を精算します",
        "着席すると冷たいコーン茶や缶コーヒーが無料でサービスされることが多いです"
      ]
    },
    difficulty: "advanced",
    tags: ["당구", "포켓볼", "짜장면배달", "시간제"]
  },
  {
    id: "lei_008",
    nameKorean: "볼링장 / 락볼링장",
    pronunciationRoman: "Bowling / Rock Bowling",
    category: "leisure",
    imageUrl: "images/lei_008.jpg",
    summary: {
      ko: "네온 조명 & K-POP 신나는 락볼링장",
      en: "Glow-in-the-Dark Rock Bowling Alley",
      zh: "保龄球馆 / 霓虹荧光暗夜K-POP摇滚保龄球",
      ja: "ロックボウリング場 (ネオン＆洋楽K-POP)"
    },
    description: {
      ko: "낮에는 일반 볼링을 치고, 밤에는 실내 조명이 어두워지며 화려한 네온 야광과 신나는 K-POP 음악 속에서 맥주와 함께 치는 볼링장입니다.",
      en: "Bowling alleys that transform at night into neon-lit party hubs with glowing lanes, loud K-pop dance tracks, and cold beer.",
      zh: "白天是标准运动保龄球馆，一到夜间瞬间调暗灯光切换为炫目荧光夜光赛道、播放动感K-POP电音且供应冰啤酒的潮玩胜地。",
      ja: "夜になると照明が落とされ、ネオンのブラックライトと大音量のK-POP、ビールと共にピンを倒すエキサイティングなボウリング場です。"
    },
    visitTips: {
      ko: [
        "카운터에서 발 사이즈에 맞는 전용 대여 볼링화로 갈아 신고 레인으로 입장하세요",
        "자신의 체중에 맞는 볼 무게(파운드)를 골라 사용합니다"
      ],
      en: [
        "Rent matching bowling shoes at the front desk before heading to your assigned lane",
        "Choose a ball weight (in lbs) that lets your thumb release smoothly without straining"
      ],
      zh: [
        "入场前先在前台告知鞋码租借专用保龄球鞋，并在球道专属座位区换好鞋",
        "球架上按磅数排列，女生通常选8~10磅，男生选11~13磅最为合适舒适"
      ],
      ja: [
        "受付で足のサイズに合った専用ボウリングシューズをレンタルして履き替えます",
        "自分の体重や指のサイズに合った重さ(ポンド)のボールを選びます"
      ]
    },
    difficulty: "intermediate",
    tags: ["볼링", "락볼링", "네온", "맥주"]
  },
  {
    id: "lei_009",
    nameKorean: "오락실 / 짱오락실",
    pronunciationRoman: "Arcade",
    category: "leisure",
    imageUrl: "images/lei_009.jpg",
    summary: {
      ko: "인형뽑기 & 펌프(DDR) 아케이드 오락실",
      en: "Multi-Floor Arcade & Claw Game Center",
      zh: "大型游乐街机游戏厅 (抓娃娃机 / 劲乐跳舞机)",
      ja: "ゲームセンター (アーケード・UFOキャッチャー・ポンプ)"
    },
    description: {
      ko: "홍대나 명동 중심가에 수층 규모로 위치하며, 최신 인형뽑기 크레인, 코나미 펌프 잇 업(발판 리듬게임), 레이싱, 에어하키를 즐기는 오락실입니다.",
      en: "Multi-story game centers packed with claw machines, rhythm dance pads (Pump It Up), driving simulators, and air hockey.",
      zh: "多层大型街机游戏厅，整层排列着正版毛绒玩偶娃娃机、韩国原创PUMP踩踏跳舞机、双人赛车、太鼓达人与投篮机。",
      ja: "弘大や明洞などにビル全体で展開する巨大ゲームセンターで、クレーンゲーム、ダンスゲーム、レースゲームなどが集まる場所です。"
    },
    visitTips: {
      ko: [
        "대부분의 최신 기계는 신용카드나 티머니 태그 결제를 지원합니다",
        "현금 지폐를 사용할 경우 매장 내 동전·지폐 교환기에서 500원짜리로 바꿉니다"
      ],
      en: [
        "Most modern arcade machines accept credit card and T-money contactless taps directly",
        "If using cash, exchange 1,000 KRW bills into 500 KRW coins at the change machines"
      ],
      zh: [
        "大部分最新机器都自带刷卡槽，支持信用卡感应或T-money交通卡直接挥卡刷费",
        "投币机支持将1000/5000韩元纸币投入自助兑币机换成500韩元硬币投掷"
      ],
      ja: [
        "最新のゲーム機はクレジットカードやT-moneyのタッチ決済に対応しています",
        "現金を使う場合は、店内の両替機で1,000ウォン札を500ウォン硬貨に両替します"
      ]
    },
    difficulty: "beginner",
    tags: ["오락실", "인형뽑기", "펌프", "게임"]
  },
  {
    id: "lei_010",
    nameKorean: "만화카페 (벌툰 / 놀숲)",
    pronunciationRoman: "Manhwa Cafe",
    category: "leisure",
    imageUrl: "images/lei_010.jpg",
    summary: {
      ko: "벌집 토굴방 & 라면 만화 힐링 카페",
      en: "Cozy Comic Book Lounge & Ramen Cafe",
      zh: "漫画治愈咖啡厅 (蜂窝式独立地暖榻榻米包厢)",
      ja: "漫画カフェ (個室カプセルブース＆ラーメン)"
    },
    description: {
      ko: "벌집 모양의 아늑한 개인 토굴방에 누워 수만 권의 만화책, 웹툰을 읽으며 음료, 짜파게티, 라면, 볶음밥을 먹는 한국의 실내 휴식처입니다.",
      en: "Relaxation lounges featuring private honeycomb sleeping cubicles where you read webtoons and eat comforting ramen on fluffy cushions.",
      zh: "由六边形蜂窝独立包厢构成的私密休闲圣地，窝在软垫靠枕上看最新实体漫画网漫，同时享用现煮辛拉面与炸酱炒饭。",
      ja: "蜂の巣状の可愛いカプセル個室に寝転がり、膨大な漫画やウェブトゥーンを読みながらラーメンやドリンクを楽しむ癒しの空間です。"
    },
    visitTips: {
      ko: [
        "입구 신발장에 신발을 넣고 실내화로 갈아 신은 뒤 신발장 키를 카운터에 맡깁니다",
        "후불 결제 카드로 매점에서 짜파게티나 떡볶이를 주문하고 퇴실할 때 한꺼번에 결제합니다"
      ],
      en: [
        "Swap outdoor shoes for slippers at the entrance lockers and hand the key to the reception",
        "Use your assigned barcode card to order hot ramen and pay everything when checking out"
      ],
      zh: [
        "进门先将鞋子锁入换鞋柜换上消毒拖鞋，将鞋柜钥匙交给前台领取专属消费计时卡",
        "在吧台刷计时卡点煮拉面或辣炒年糕，离店时统一结算房费与餐饮费用"
      ],
      ja: [
        "入口の下駄箱に靴を入れてスリッパに履き替え、下駄箱の鍵を受付に預けます",
        "渡されるバーコードカードでラーメンを注文し、帰りにまとめて後払いで精算します"
      ]
    },
    difficulty: "intermediate",
    tags: ["만화카페", "웹툰", "라면", "휴식"]
  },
  {
    id: "lei_011",
    nameKorean: "미용실 / 헤어샵",
    pronunciationRoman: "Miyongsil",
    category: "leisure",
    imageUrl: "images/lei_011.jpg",
    summary: {
      ko: "K-헤어 컷·펌·염색 & 두피 샴푸 살롱",
      en: "K-Beauty Hair Salon & Styling Studio",
      zh: "美发沙龙理发店 / 韩系潮流发型剪发染烫与头皮护理",
      ja: "ヘアサロン・美容室 (K-Styleカット・パーマ)"
    },
    description: {
      ko: "트렌디한 K-POP 아이돌 헤어 커트, 시스루 뱅, 펌, 컬러 염색과 시원한 두피 지압 샴푸 서비스를 제공하는 전문 미용실입니다.",
      en: "Trendsetting hair salons delivering iconic K-pop cuts, see-through bangs, Korean perms, and heavenly head massage shampoo services.",
      zh: "打造韩国爱豆同款发型、空气刘海、韩系纹理烫与高级流行发色，并提供超舒适头部穴位按摩洗发服务的美发工作室。",
      ja: "K-POPアイドルのような最新ヘアカット、シースルーバング、パーマ、カラーや丁寧なヘッドスパシャンプーを提供するヘアサロンです。"
    },
    visitTips: {
      ko: [
        "원하는 헤어스타일 사진을 캡처해 디자이너에게 보여주면 가장 정확하게 소통할 수 있습니다",
        "커트 전후에 제공되는 의자 샴푸와 두피 지압 서비스가 매우 시원합니다"
      ],
      en: [
        "Show photos of the exact hairstyle you want on your phone for crystal-clear communication",
        "The reclined shampoo bowl hair washing and neck massage included with cuts is heavenly"
      ],
      zh: [
        "把手机里保存的偶像发型或理想发型模特照片直接给发型总监看沟通最精准",
        "剪发前后附带的躺式自动洗发椅头部穴位按摩水疗极其舒服解乏"
      ],
      ja: [
        "なりたいヘアスタイルの写真をスマホで見せるのが一番スムーズで確実です",
        "カット前後のシャンプー台で行われる頭皮マッサージが非常に気持ちいいです"
      ]
    },
    difficulty: "intermediate",
    tags: ["미용실", "헤어", "커트", "샴푸"]
  }
];

const all50Signs = [...currentSigns, ...NEW_35_SIGNS];
console.log('Total merged signs count:', all50Signs.length);

fs.writeFileSync(samplePath, JSON.stringify(all50Signs, null, 2), 'utf8');
console.log('Successfully updated sample_signs.json to 50 signs!');
