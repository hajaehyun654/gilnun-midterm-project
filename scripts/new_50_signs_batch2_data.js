/**
 * 50 New Unique Korean Signboards Dataset - Batch 2 (101~150)
 * Categories:
 *   - restaurant: 16 items (res_035 ~ res_050) -> Total 50
 *   - emergency: 10 items (eme_021 ~ eme_030) -> Total 30
 *   - shopping: 12 items (shp_024 ~ shp_035) -> Total 35
 *   - leisure: 12 items (lei_024 ~ lei_035) -> Total 35
 * High-quality multilingual translations (KO, EN, zh, JA)
 */

const NEW_50_SIGNS_BATCH2 = [
  // ==========================================
  // 1. 식당 / 카페 (16개: res_035 ~ res_050)
  // ==========================================
  {
    id: "res_035",
    nameKorean: "삼계탕 (토속촌 / 영양삼계탕)",
    pronunciationRoman: "Samgyetang",
    category: "restaurant",
    imageUrl: "images/res_035.jpg",
    searchQuery: "삼계탕 영양삼계탕 매장 간판 외관",
    spokenText: "삼계탕, 영양삼계탕",
    summary: {
      ko: "인삼·찹쌀 한국 전통 보양 닭백숙 전문점",
      en: "Ginseng Chicken Soup (Samgyetang) Restaurant",
      zh: "韩式人参鸡汤传统滋补专门店",
      ja: "高麗人参・もち米入り参鶏湯（サムゲタン）専門店"
    },
    description: {
      ko: "어린 닭의 배 속에 찹쌀, 인삼, 대추, 마늘을 채워 뚝배기에 푹 고아낸 한국의 대표적인 여름철 원기회복 보양식 식당입니다.",
      en: "A traditional Korean nourishing soup restaurant serving whole young chicken stuffed with glutinous rice, ginseng, jujube, and garlic in boiling stone pots.",
      zh: "将童子鸡腹中塞满糯米、高丽参、红枣与大蒜，在石锅中慢火炖煮的韩国代表性传统滋补养生餐厅。",
      ja: "若鶏のお腹にもち米、高麗人参、ナツメ、ニンニクを詰めて石鍋でじっくり煮込んだ韓国伝統の滋養強壮スープ専門店です。"
    },
    visitTips: {
      ko: [
        "소금과 후추를 작은 종지에 덜어 닭고기를 찍어 먹습니다",
        "닭 배 속의 찹쌀밥을 국물에 풀어 죽처럼 즐기세요",
        "식전 또는 식후에 작은 잔으로 제공되는 인삼주를 맛볼 수 있습니다"
      ],
      en: [
        "Dip the tender chicken meat into a small dish of salt and black pepper",
        "Mix the glutinous rice inside the chicken with the broth like savory porridge",
        "Many places serve a complimentary shot of ginseng liquor (Insamju) with the meal"
      ],
      zh: [
        "在小碟中倒入粗盐与黑胡椒，蘸着鲜嫩鸡肉食用",
        "将鸡肚里的糯米饭拌入浓汤中像粥一样享用",
        "许多老店会随餐附赠一小杯传统人参酒助兴"
      ],
      ja: [
        "小皿に塩とコショウを入れて、鶏肉をつけながら食べます",
        "鶏のお腹に詰まったもち米をスープにほぐして雑炊のように楽しめます",
        "お店によっては食前酒として小さなグラスの高麗人参酒が提供されます"
      ]
    },
    difficulty: "beginner",
    tags: ["삼계탕", "보양식", "인삼", "한식"]
  },
  {
    id: "res_036",
    nameKorean: "간장게장 / 양념게장",
    pronunciationRoman: "Ganjang-gejang / Yangnyeom-gejang",
    category: "restaurant",
    imageUrl: "images/res_036.jpg",
    searchQuery: "간장게장 양념게장 전문점 매장 간판 외관",
    spokenText: "간장게장, 양념게장",
    summary: {
      ko: "'밥도둑' 간장·매콤 양념 숙성 꽃게장 전문점",
      en: "Soy & Spicy Marinated Raw Crab (Gejang) Diner",
      zh: "韩式酱油蟹与辣酱蟹专门店",
      ja: "カンジャンケジャン（ワタリガニの醤油漬け）専門店"
    },
    description: {
      ko: "신선한 생꽃게를 비법 간장 달인 물이나 매콤한 고추장 양념에 숙성시켜 먹는 한국 고유의 별미로, 밥 한 공기를 금세 비우게 해 '밥도둑'이라 불립니다.",
      en: "A specialty restaurant serving fresh raw crabs marinated in savory soy sauce or spicy chili sauce—nicknamed 'Rice Thief' in Korea for its addictive umami.",
      zh: "将新鲜生梭子蟹浸泡在秘制酱油或甜辣酱中腌制熟成的韩国特色美食，因极其下饭而在韩国被称为“偷饭贼”。",
      ja: "新鮮な生のワタリガニを秘伝の醤油ダレや甘辛ヤンニョムに漬け込んだ韓国ならではの絶品料理で、「ご飯泥棒」と呼ばれる人気店です。"
    },
    visitTips: {
      ko: [
        "비닐장갑을 끼고 게 몸통을 눌러 살을 짜내어 먹습니다",
        "게딱지 내장에 따뜻한 흰쌀밥과 참기름, 김가루를 비벼 먹는 것이 하이라이트입니다",
        "갑각류 알레르기가 있는 분은 섭취에 주의하세요"
      ],
      en: [
        "Put on plastic gloves and squeeze the crab legs and body to extract the jelly-like meat",
        "Mix warm white rice and sesame oil directly inside the crab shell (Geddakji) with the roe",
        "Note that the crab is uncooked (marinated raw), so check for shellfish allergies"
      ],
      zh: [
        "戴上一次性塑料手套，轻轻挤压蟹身即可挤出鲜甜果冻般的蟹肉",
        "把热腾腾的白米饭、香油和海苔碎拌进蟹壳黄里吃是灵魂吃法",
        "生腌蟹属于生鲜甲壳类料理，海鲜过敏者请谨慎食用"
      ],
      ja: [
        "ビニール手袋をはめてカニの身を押し出しながら食べます",
        "カニの甲羅（カニ味噌）に温かいご飯とごま油、韓国海苔を混ぜて食べるのが最高です",
        "生のカニを熟成させた料理のため、甲殻類アレルギーの方はご注意ください"
      ]
    },
    difficulty: "intermediate",
    tags: ["간장게장", "양념게장", "밥도둑", "꽃게"]
  },
  {
    id: "res_037",
    nameKorean: "횟집 / 활어회 (수산)",
    pronunciationRoman: "Hoetjip / Hwareohoe (Susan)",
    category: "restaurant",
    imageUrl: "images/res_037.jpg",
    searchQuery: "횟집 수산 활어회 매장 간판 외관",
    spokenText: "횟집, 활어회 수산",
    summary: {
      ko: "수조 속 살아있는 생선 즉석 활어회 & 매운탕 식당",
      en: "Live Sliced Raw Fish (Hoe) & Seafood Restaurant",
      zh: "韩式活鱼生鱼片与海鲜水产餐厅",
      ja: "韓国式活魚刺し身（フェ）＆海鮮料理店"
    },
    description: {
      ko: "가게 앞 파란 수조에 헤엄치는 광어, 우럭, 연어 등을 주문 즉시 잡아 썰어주며, 푸짐한 밑반찬(스끼다시)과 얼큰한 매운탕을 함께 즐기는 해산물 식당입니다.",
      en: "Easily spotted by blue fish tanks outside, these restaurants slice live flounder or rockfish to order, served with abundant side dishes and spicy fish stew.",
      zh: "门口摆放着蓝色水族箱的海鲜餐厅，现捞现切比目鱼、石斑鱼等活鱼刺身，并附赠丰盛小菜与鲜辣鱼汤。",
      ja: "店先の青い水槽が目印の海鮮食堂。ヒラメやクロソイなどを注文後にさばき、多彩な突き出しやピリ辛のアラ鍋（メウンタン）と一緒に楽しめます。"
    },
    visitTips: {
      ko: [
        "초고추장, 와사비 간장, 쌈장 중 취향에 맞는 소스에 찍어 상추·깻잎에 싸 먹습니다",
        "회를 다 먹은 뒤 소액(약 5,000원)을 추가하면 생선 뼈로 끓인 얼큰한 매운탕이 나옵니다",
        "간판에 'OO수산' 또는 'OO횟집'이라고 적혀 있으면 모두 횟집입니다"
      ],
      en: [
        "Wrap raw fish slices in perilla or lettuce leaves with sweet-spicy chili paste (Chogochujang) or ssamjang",
        "After finishing the sashimi, ask for 'Maeuntang' (spicy fish bone stew) for a small extra fee",
        "Signs ending in 'Susan' (수산 - Fisheries) or 'Hoetjip' (횟집) both indicate raw fish restaurants"
      ],
      zh: [
        "将生鱼片蘸取甜辣醋酱、芥末酱油或包饭酱，用苏子叶或生菜包裹食用",
        "吃完生鱼片后只需加几千韩元，就能点一锅用鱼骨现煮的鲜辣鱼汤（매운탕）",
        "招牌上写着“OO水产（수산）”或“OO生鱼片店（횟집）”都代表活鱼刺身餐厅"
      ],
      ja: [
        "チョコチュジャン（酢コチュジャン）やサムジャンをつけ、エゴマの葉やサンチュに包んで食べます",
        "お刺身の後に少額を追加すると、魚のアラで煮込んだピリ辛鍋「メウンタン」を注文できます",
        "看板に「〇〇水産（수산）」や「〇〇フェッチプ（횟집）」とあれば刺し身専門店です"
      ]
    },
    difficulty: "intermediate",
    tags: ["횟집", "활어회", "수산", "매운탕"]
  },
  {
    id: "res_038",
    nameKorean: "김치찌개 / 두루치기 전문점",
    pronunciationRoman: "Gimchi-jjigae / Duruchigi",
    category: "restaurant",
    imageUrl: "images/res_038.jpg",
    searchQuery: "김치찌개 두루치기 전문점 매장 간판 외관",
    spokenText: "김치찌개, 두루치기 전문점",
    summary: {
      ko: "숙성 묵은지와 돼지고기 양은냄비 찌개·볶음 식당",
      en: "Kimchi Stew & Spicy Stir-fried Pork Diner",
      zh: "韩式泡菜汤与辣炒猪肉专门店",
      ja: "熟成キムチチゲ＆豚肉トゥルチギ専門店"
    },
    description: {
      ko: "잘 익은 김치와 두툼한 생돼지고기를 양은냄비에 보글보글 끓여내거나 매콤하게 볶아(두루치기) 갓 지은 대접밥과 비벼 먹는 한국인의 소울푸드 식당입니다.",
      en: "A beloved everyday Korean diner boiling aged kimchi and thick pork chunks in a pot at your table, or stir-frying them spicy (Duruchigi) with ramen noodles.",
      zh: "在桌上用黄铜锅现煮陈年泡菜与厚切猪肉，或做成香辣炒猪肉（두루치기），配大碗米饭和拉面吃的韩国灵魂美食店。",
      ja: "熟成キムチと厚切り豚肉をテーブルの鍋でグツグツ煮込むキムチチゲや、甘辛く炒めるトゥルチギを提供する韓国の定番大衆食堂です。"
    },
    visitTips: {
      ko: [
        "보글보글 끓는 찌개에 라면 사리를 추가해 먼저 건져 먹으면 별미입니다",
        "큰 대접에 나오는 밥에 김가루와 국물, 고기를 듬뿍 넣어 비벼 드세요",
        "계란말이를 사이드 메뉴로 곁들이면 매운맛을 부드럽게 잡아줍니다"
      ],
      en: [
        "Add 'Ramen-sari' (instant noodle block) into the bubbling stew and eat the noodles first",
        "Scoop the stew and crushed seaweed flakes into your wide rice bowl to mix and eat",
        "Order a fluffy rolled omelet (Gyeran-mari) on the side to balance the spicy and sour flavors"
      ],
      zh: [
        "推荐在沸腾的泡菜锅里加一份拉面饼（라면사리），面条吸满汤汁超级美味",
        "把泡菜、猪肉和桌上免费的海苔碎舀进大碗米饭里拌着吃",
        "点一份厚蛋烧（계란말이）作为配菜，可以完美中和泡菜的酸辣感"
      ],
      ja: [
        "グツグツ煮えるチゲに「ラーメンサリ（乾麺）」を追加して先に食べるのが人気です",
        "大きな器のご飯に韓国海苔とスープ、お肉をたっぷり入れて混ぜて食べます",
        "サイドメニューの卵焼き（ケランマリ）を一緒に頼むと辛さがマイルドになります"
      ]
    },
    difficulty: "beginner",
    tags: ["김치찌개", "두루치기", "라면사리", "한식"]
  },
  {
    id: "res_039",
    nameKorean: "막국수 / 메밀소바",
    pronunciationRoman: "Makguksu / Memil-soba",
    category: "restaurant",
    imageUrl: "images/res_039.jpg",
    searchQuery: "춘천막국수 메밀막국수 매장 간판 외관",
    spokenText: "막국수, 메밀소바",
    summary: {
      ko: "구수한 메밀면과 시원한 동치미·양념장 국수 전문점",
      en: "Buckwheat Noodles (Makguksu) Specialty Diner",
      zh: "春川荞麦面与冷荞麦面专门店",
      ja: "韓国式そば（マッククス）＆ざるそば専門店"
    },
    description: {
      ko: "거칠고 구수한 메밀면에 매콤달콤한 양념장, 김가루, 깨소금을 얹고 살얼음 동동 띄운 동치미 육수를 부어 비벼 먹는 강원도식 전통 메밀국수 식당입니다.",
      en: "A refreshing noodle house specializing in rustic buckwheat noodles topped with spicy-sweet sauce, seaweed, and icy radish water broth (Dongchimi).",
      zh: "以醇香粗犷的荞麦面搭配秘制甜辣酱、海苔碎，再浇上冰镇水萝卜泡菜汤（동치미）拌食的传统荞麦面馆。",
      ja: "香り高いそば粉麺に甘辛いタレと海苔、ゴマをのせ、シャリシャリに凍った大根水キムチ（トンチミ）スープをかけて混ぜる韓国伝統のそば専門店です。"
    },
    visitTips: {
      ko: [
        "들기름 막국수는 비비지 않고 김가루와 함께 그대로 집어 먹어야 고소합니다",
        "설탕, 식초, 겨자, 동치미 육수를 취향껏 추가해 맛을 조절할 수 있습니다",
        "담백한 돼지고기 수육이나 메밀전병을 곁들여 먹는 경우가 많습니다"
      ],
      en: [
        "Try 'Deulgireum Makguksu' (perilla oil buckwheat noodles) for a nutty, non-spicy flavor",
        "Customize your bowl using vinegar, mustard, sugar, and chilled Dongchimi broth on the table",
        "Pairs wonderfully with boiled pork slices (Suyuk) or buckwheat crepes (Memil-jeonbyeong)"
      ],
      zh: [
        "如果不吃辣，强烈推荐点紫苏油荞麦面（들기름 막국수），香气浓郁醇厚",
        "可根据口味添加桌上的食醋、芥末、白糖以及冰镇水萝卜汤",
        "通常会搭配白切猪肉（수육）或荞麦煎饼卷一起享用"
      ],
      ja: [
        "辛くない「エゴマ油マッククス（들기름 막국수）」も香ばしくて大人気です",
        "卓上のお酢、からし、砂糖、トンチミスープで自分好みの味に調整できます",
        "ゆで豚（スユク）やそば粉のクレープ巻き（メミルジョンビョン）と一緒に頼むのが定番です"
      ]
    },
    difficulty: "intermediate",
    tags: ["막국수", "메밀", "국수", "별미"]
  },
  {
    id: "res_040",
    nameKorean: "추어탕 / 매운탕",
    pronunciationRoman: "Chueotang / Maeuntang",
    category: "restaurant",
    imageUrl: "images/res_040.jpg",
    searchQuery: "남원추어탕 추어탕 매장 간판 외관",
    spokenText: "추어탕, 매운탕",
    summary: {
      ko: "미꾸라지·민물고기를 갈아 끓인 진한 전통 보양 탕집",
      en: "Loach Soup (Chueotang) & Spicy Fish Stew House",
      zh: "传统泥鳅汤与鲜辣淡水鱼汤店",
      ja: "ドジョウ汁（チュオタン）＆ピリ辛魚鍋専門店"
    },
    description: {
      ko: "미꾸라지를 뼈째 곱게 갈아 시래기, 들깨가루와 함께 걸쭉하게 끓여낸 추어탕이나 민물고기 매운탕을 파는 전통 보양 식당입니다.",
      en: "A hearty traditional soup restaurant serving finely ground loach simmered with dried radish greens and perilla powder—rich in calcium and protein.",
      zh: "将泥鳅连骨精细研磨后，加入干萝卜叶和紫苏粉熬煮成浓郁醇厚汤品的韩国传统养生汤馆。",
      ja: "ドジョウを骨ごとすり潰し、大根の葉（シレギ）やエゴマ粉とじっくり煮込んだ栄養満点の韓国伝統スープ専門店です。"
    },
    visitTips: {
      ko: [
        "미꾸라지를 완전히 갈아서 끓이므로 생선 형태가 보이지 않아 부담 없이 먹을 수 있습니다",
        "테이블에 놓인 산초가루(제피가루)는 향이 강하므로 소량만 넣어 드세요",
        "들깨가루와 다진 마늘, 부추를 듬뿍 넣으면 더욱 고소하고 진해집니다"
      ],
      en: [
        "Most restaurants blend the fish completely smooth ('Gali-chueotang'), so no whole fish is visible",
        "Be cautious with 'Sancho' (Korean pepper powder) on the table—it has a strong citrusy-numbing aroma",
        "Add generous scoops of fresh chives and perilla seed powder for extra nutty richness"
      ],
      zh: [
        "绝大多数店铺都会把泥鳅完全打碎熬汤，看不见鱼的形状，非常容易入口",
        "桌上的花椒粉/山椒粉（산초가루）气味较重，建议先少量尝试",
        "加入满满的新鲜韭菜和紫苏籽粉会让汤头更加香浓"
      ],
      ja: [
        "ドジョウを完全にすり潰して煮込んでいるため、魚の形は見えずポタージュのように食べやすいです",
        "卓上の山椒粉（サンチョ）は香りが強いので少しずつ入れてください",
        "ニラとエゴマ粉をたっぷり入れると、より香ばしく濃厚になります"
      ]
    },
    difficulty: "advanced",
    tags: ["추어탕", "매운탕", "보양식", "전통음식"]
  },
  {
    id: "res_041",
    nameKorean: "오리구이 / 유황오리",
    pronunciationRoman: "Ori-gui / Yuhwang-ori",
    category: "restaurant",
    imageUrl: "images/res_041.jpg",
    searchQuery: "오리구이 오리주물럭 유황오리 매장 간판 외관",
    spokenText: "오리구이, 유황오리",
    summary: {
      ko: "담백한 훈제오리·오리주물럭 & 회전구이 전문점",
      en: "Roast & Marinated Duck BBQ Restaurant",
      zh: "韩式烤鸭肉與辣炒鸭肉专门店",
      ja: "鴨肉ロース焼き・鴨プルコギ専門店"
    },
    description: {
      ko: "불포화지방산이 풍부한 생오리 로스구이, 매콤한 오리주물럭, 부드러운 훈제오리 또는 황토 진흙구이를 부추무침과 함께 즐기는 건강한 외식 장소입니다.",
      en: "A healthy Korean BBQ restaurant specializing in fresh duck slices, spicy marinated duck (Jumeulleok), or smoked duck served with fresh chive salad.",
      zh: "主营鲜鸭肉烧烤、香辣腌制鸭肉（오리주물럭）、烟熏鸭或黄土泥烤鸭，搭配清爽韭菜沙拉的健康烤肉餐厅。",
      ja: "ヘルシーな鴨肉の塩焼き（ロスグイ）、甘辛いヤンニョム炒め（チュムルロク）、燻製鴨などをニラと一緒に楽しむ韓国式鴨料理専門店です。"
    },
    visitTips: {
      ko: [
        "오리고기 기름에 부추, 양파, 마늘을 함께 구워 겨자 소스에 찍어 먹습니다",
        "고기를 다 먹은 뒤 남은 양념이나 기름에 볶아 먹는 볶음밥과 오리탕이 별미입니다",
        "진흙구이(황토오리)는 조리에 3시간이 걸리므로 방문 전 사전 예약이 필수입니다"
      ],
      en: [
        "Grill fresh garlic and onions in the savory duck fat, and dip the meat in sweet mustard sauce",
        "Don't miss the fried rice mixed on the grill pan and the complimentary duck bone soup at the end",
        "If ordering 'Jinheuk-gui' (clay-baked whole duck), reserve at least 3 hours in advance"
      ],
      zh: [
        "把韭菜和洋葱放在鸭油上一起烤，蘸着甜芥末酱吃风味绝佳",
        "吃完肉后一定要在铁板上炒一份紫菜炒饭，通常还会附赠鲜美的鸭架汤",
        "若想品尝黄土泥烤全鸭（진흙구이），需提前3小时电话预约"
      ],
      ja: [
        "鴨の脂でニラや玉ねぎ、ニンニクを一緒に焼き、ハニーマスタードソースにつけて食べます",
        "食後に鉄板で作るポックムパプ（焼き飯）や鴨スープも絶品です",
        "黄土釜焼き（チンフックイ）は調理に3時間かかるため事前予約が必要です"
      ]
    },
    difficulty: "intermediate",
    tags: ["오리구이", "오리주물럭", "보양식", "고기집"]
  },
  {
    id: "res_042",
    nameKorean: "양꼬치 / 마라탕",
    pronunciationRoman: "Yang-kkochi / Maratang",
    category: "restaurant",
    imageUrl: "images/res_042.jpg",
    searchQuery: "양꼬치 마라탕 매장 간판 외관",
    spokenText: "양꼬치, 마라탕",
    summary: {
      ko: "자동 회전 숯불 양꼬치 & 셀프 재료 마라탕 전문점",
      en: "Lamb Skewers (Yang-kkochi) & Mala Soup Diner",
      zh: "自动旋转炭火羊肉串与麻辣烫专门店",
      ja: "自動回転ラム串焼き（ヤンコチ）＆麻辣湯専門店"
    },
    description: {
      ko: "테이블의 톱니바퀴 그릴 위에서 꼬치가 자동으로 빙글빙글 돌아가며 구워지는 양꼬치 구이집과, 원하는 채소·토핑을 볼에 담아 무게로 계산하는 마라탕 전문점입니다.",
      en: "Popular eateries in Korea featuring tabletop auto-rotating charcoal grills for lamb skewers dipped in cumin spice, alongside customizable DIY Mala hotpot bowls.",
      zh: "配备桌面齿轮自动旋转烤架的炭火羊肉串店，以及自选食材称重计费、深受韩国年轻人喜爱的麻辣烫专门店。",
      ja: "テーブルの自動回転グリルで焼くラム串（ヤンコチ）や、好きな具材をボウルに選んで量り売りで注文する韓国で大人気の麻辣湯（マーラータン）専門店です。"
    },
    visitTips: {
      ko: [
        "마라탕은 볼과 집게를 들고 원하는 재료를 담은 뒤 저울에 무게를 달아 맵기(0~4단계)를 고릅니다",
        "양꼬치는 다 익으면 그릴 위쪽 거치대에 올려두어야 타지 않고 따뜻하게 먹을 수 있습니다",
        "바삭하고 새콤달콤한 찹쌀 탕수육(꿔바로우)을 함께 주문하는 것이 인기 조합입니다"
      ],
      en: [
        "For Maratang, grab a bowl and tongs, pick your ingredients, weigh at the counter, and choose spice level (0-4)",
        "Rest cooked lamb skewers on the upper metal rack of the grill so they stay warm without burning",
        "Pair your meal with 'Guobaorou' (crispy sweet-and-sour glutinous rice pork)"
      ],
      zh: [
        "吃麻辣烫时先拿盆和夹子自选食材，去收银台称重并选择0至4级辣度",
        "烤熟的羊肉串可以架在烤炉上层的铁架上保温，防止烤焦",
        "点一份酥脆酸甜的锅包肉（꿔바로우）是韩国食客最爱的黄金搭配"
      ],
      ja: [
        "マーラータンはボウルとトングで好きな具材を選び、レジで重さを測って辛さ（0〜4段階）を選びます",
        "焼けたラム串はグリル上段のラックに置くと焦げずに温かいまま食べられます",
        "サクサクで甘酸っぱい「クォバロウ（もち米酢豚）」を一緒に頼むのが定番です"
      ]
    },
    difficulty: "beginner",
    tags: ["양꼬치", "마라탕", "꿔바로우", "외식"]
  },
  {
    id: "res_043",
    nameKorean: "조개구이 / 굴구이",
    pronunciationRoman: "Jogae-gui / Gul-gui",
    category: "restaurant",
    imageUrl: "images/res_043.jpg",
    searchQuery: "조개구이 조개전골 매장 간판 외관",
    spokenText: "조개구이, 굴구이",
    summary: {
      ko: "가리비·키조개를 불판에 치즈와 구워 먹는 해산물 포차",
      en: "Grilled Clams & Scallops with Cheese BBQ",
      zh: "炭火芝士烤贝壳与生蚝海鲜大排档",
      ja: "貝焼き（チョゲグイ）＆牡蠣焼き海鮮居酒屋"
    },
    description: {
      ko: "가리비, 키조개, 전복 등 신선한 패류를 테이블 화로 위에서 버터, 모차렐라 치즈, 매콤한 초장과 함께 지글지글 구워 먹는 한국식 해산물 구이 전문점입니다.",
      en: "Lively seafood BBQ spots where fresh scallops, pen shells, and clams are grilled right at your table topped with melted mozzarella cheese, butter, and chili sauce.",
      zh: "在桌面炭火炉上将扇贝、江珧贝、鲍鱼搭配黄油、马苏里拉芝士与甜辣酱现烤现吃的韩式海鲜烧烤店。",
      ja: "ホタテやタイラギ貝、アワビなどの新鮮な貝類を、テーブルのコンロでバターやモッツァレラチーズと一緒に焼いて食べる韓国式海鮮BBQ店です。"
    },
    visitTips: {
      ko: [
        "조개껍데기가 뜨거우므로 반드시 비치된 면장갑을 끼고 집게로 구워야 합니다",
        "키조개 관자와 채소, 초장, 치즈가 담긴 은박지 그릇에 불이 붙어 보글보글 끓으면 건져 드세요",
        "마무리로 얼큰한 해물라면을 시키면 완벽한 코스가 됩니다"
      ],
      en: [
        "Always wear the provided thick cotton glove on one hand when holding hot shells with tongs",
        "Dip cooked scallops into the bubbling foil tray of melted cheese and spicy tomato-chili sauce",
        "Finish your meal by ordering a pot of spicy Seafood Ramen (Haemul-ramyeon)"
      ],
      zh: [
        "贝壳受热后非常烫，请务必戴上店里提供的厚棉手套再用夹子操作",
        "将烤熟的扇贝肉裹满锡纸碗里沸腾的拉丝芝士和甜辣酱一起吃",
        "最后点一锅海鲜拉面（해물라면）收尾是绝佳选择"
      ],
      ja: [
        "貝殻が非常に熱くなるため、必ず備え付けの軍手をはめてトングで焼いてください",
        "アルミ皿の溶けたチーズとピリ辛ソースにホタテを絡めて食べると絶品です",
        "シメにピリ辛の海鮮ラーメン（ヘムルラーメン）を注文するのがおすすめです"
      ]
    },
    difficulty: "intermediate",
    tags: ["조개구이", "해산물", "가리비", "포차"]
  },
  {
    id: "res_044",
    nameKorean: "낙지볶음 / 주꾸미볶음",
    pronunciationRoman: "Nakji-bokkeum / Jukkumi-bokkeum",
    category: "restaurant",
    imageUrl: "images/res_044.jpg",
    searchQuery: "낙지볶음 주꾸미볶음 전문점 매장 간판 외관",
    spokenText: "낙지볶음, 주꾸미볶음",
    summary: {
      ko: "화끈한 불맛 매콤 해물 볶음 & 콩나물 비빔밥 식당",
      en: "Fiery Stir-Fried Octopus & Webfoot Octopus Diner",
      zh: "火辣爆炒章鱼与小章鱼拌饭餐厅",
      ja: "旨辛タコ炒め（ナクチポックム）＆イイダコ専門店"
    },
    description: {
      ko: "쫄깃한 낙지나 주꾸미를 불향 가득한 매콤 고추장 양념에 볶아내어, 아삭한 삶은 콩나물과 참기름을 넣은 밥에 쓱쓱 비벼 먹는 스트레스 해소 맛집입니다.",
      en: "A fiery seafood diner serving chewy octopus or webfoot octopus stir-fried in smoky chili paste, meant to be mixed into a big bowl of rice with bean sprouts.",
      zh: "将Q弹的章鱼或小章鱼用大火爆炒出浓郁锅气，搭配爽脆豆芽菜、香油与大碗米饭拌食的韩式解压辣味餐厅。",
      ja: "プリプリのテナガダコ（ナクチ）やイイダコ（チュクミ）を直火の香り立つ激辛ダレで炒め、豆もやしとご飯に混ぜて食べる旨辛グルメ専門店です。"
    },
    visitTips: {
      ko: [
        "콩나물은 볶음에 미리 넣지 말고, 내 앞접시 밥 위에 얹어 비벼야 물이 생기지 않고 아삭합니다",
        "매운맛이 강할 때는 깻잎에 날치알과 마요네즈(천사채)를 올려 싸 먹으면 훨씬 부드럽습니다",
        "철판 주꾸미의 경우 남은 양념에 날치알 볶음밥을 볶아 누룽지처럼 긁어 먹습니다"
      ],
      en: [
        "Add the blanched bean sprouts into your rice bowl rather than the hot pan to keep them crunchy",
        "Wrap spicy webfoot octopus in a perilla leaf with flying fish roe and mayonnaise to tame the heat",
        "If cooked on an iron plate, order 'Nalchial Bokkeumbap' (flying fish roe fried rice) at the end"
      ],
      zh: [
        "水煮豆芽不要直接倒进热锅里，加在自己的米饭碗里拌着吃才能保持爽脆且不出水",
        "觉得太辣时，可以用苏子叶包着章鱼、飞鱼籽和蛋黄酱沙拉一起吃，香醇解辣",
        "铁板小章鱼吃完后，一定要用剩余酱汁炒一份飞鱼籽炒饭"
      ],
      ja: [
        "豆もやしは鍋に入れず、自分のご飯の上に乗せて混ぜると水っぽくならずシャキシャキです",
        "辛い時はエゴマの葉にトビコ（とびっ子）とマヨネーズを乗せて包むとまろやかになります",
        "鉄板チュクミの場合は、残ったタレで作る「トビコチャーハン」が必須コースです"
      ]
    },
    difficulty: "intermediate",
    tags: ["낙지볶음", "주꾸미", "매운맛", "비빔밥"]
  },
  {
    id: "res_045",
    nameKorean: "콩나물국밥",
    pronunciationRoman: "Kongnamul-gukbap",
    category: "restaurant",
    imageUrl: "images/res_045.jpg",
    searchQuery: "전주콩나물국밥 현대옥 콩나물국밥 매장 간판 외관",
    spokenText: "콩나물국밥",
    summary: {
      ko: "시원하고 칼칼한 전주식 콩나물 해장 국밥 & 수란",
      en: "Jeonju-Style Bean Sprout Hangover Soup Diner",
      zh: "全州式豆芽解酒汤饭与水波蛋专门店",
      ja: "全州式豆もやしクッパ（コンナムルクッパ）専門店"
    },
    description: {
      ko: "멸치·다시마 육수에 아삭한 콩나물과 다진 김치, 오징어를 넣고 시원하게 끓여내며, 작은 그릇에 따로 나오는 반숙 계란(수란)과 함께 먹는 가성비 24시 해장국집입니다.",
      en: "A refreshing, budget-friendly 24-hour soup diner famous for clear, brisk bean sprout broth served with a separate poached egg (Suran) for breakfast or hangover relief.",
      zh: "用鳀鱼海带高汤搭配爽脆豆芽、碎泡菜与鱿鱼熬煮的清爽汤饭，配有一小碗温泉水波蛋，是韩国人早餐与解酒的首选平价餐厅。",
      ja: "煮干しと昆布の出汁にシャキシャキの豆もやしを入れてスッキリ煮込んだスープご飯。別皿の温泉卵（スラン）と一緒に食べる24時間営業も多い定番朝食・酔い覚まし食堂です。"
    },
    visitTips: {
      ko: [
        "작은 그릇에 나온 수란에 국밥 국물을 3~4숟가락 넣고 김가루를 부숴 후루룩 마십니다",
        "새우젓으로 간을 맞추며, 공깃밥과 콩나물은 무료로 추가 리필해 주는 곳이 많습니다",
        "아침 일찍 문을 열거나 24시간 영업하여 아침 식사 장소로 최고입니다"
      ],
      en: [
        "Pour 3-4 spoonfuls of hot broth and crushed seaweed into the small poached egg (Suran) bowl and slurp it first",
        "Season the soup with salted fermented shrimp (Saeujeot); extra rice is often free",
        "Many branches open 24 hours or early morning, making it an ideal Korean breakfast spot"
      ],
      zh: [
        "先往水波蛋（수란）小碗里舀3~4勺热汤，捏碎海苔拌匀后一口喝下，极其鲜美",
        "用桌上的虾酱（새우젓）调节咸淡，许多店铺免费无限续加米饭和豆芽",
        "大多24小时营业或清晨开门，是体验地道韩式早餐的绝佳去处"
      ],
      ja: [
        "別皿の温泉卵（スラン）に熱いスープを3〜4杯入れ、韓国海苔をちぎって混ぜて先に飲むのが通の食べ方です",
        "アミの塩辛（セウジョッ）で塩加減を調整し、ご飯や豆もやしはおかわり無料の店が多いです",
        "早朝や24時間営業の店舗が多く、韓国の朝ごはんスポットとして最適です"
      ]
    },
    difficulty: "beginner",
    tags: ["콩나물국밥", "해장국", "아침식사", "가성비"]
  },
  {
    id: "res_046",
    nameKorean: "한식뷔페 / 기사식당",
    pronunciationRoman: "Hansik-bwipe / Gisa-sikdang",
    category: "restaurant",
    imageUrl: "images/res_046.jpg",
    searchQuery: "한식뷔페 기사식당 매장 간판 외관",
    spokenText: "한식뷔페, 기사식당",
    summary: {
      ko: "선불 결제 후 매일 바뀌는 한식 반찬 무제한 뷔페",
      en: "All-You-Can-Eat Korean Home-Style Buffet & Driver's Diner",
      zh: "韩式家常菜自助餐与司机食堂",
      ja: "韓食ビュッフェ（食べ放題）＆ドライバーズ食堂"
    },
    description: {
      ko: "7,000~9,000원대의 저렴한 가격을 선불로 결제하면 제육볶음, 생선구이, 각종 나물과 국, 한강 라면까지 원하는 만큼 덜어 먹을 수 있는 초가성비 로컬 식당입니다.",
      en: "Ultra-value local cafeterias where paying ~$6-$7 upfront grants unlimited access to daily changing Korean home-style dishes, spicy pork, and soup.",
      zh: "只需提前支付7000~9000韩元左右的亲民价格，即可无限畅吃每日更换的辣炒猪肉、烤鱼、各式凉拌野菜与汤品的超值本土自助餐厅。",
      ja: "7,000〜9,000ウォン前後の前払いで、豚肉のピリ辛炒めや焼き魚、日替わりの韓国惣菜、スープなどを好きなだけ盛り付けて食べられるコスパ最強のローカル食堂です。"
    },
    visitTips: {
      ko: [
        "입구 카운터나 키오스크에서 먼저 선불로 결제한 뒤 식판을 들고 음식을 담습니다",
        "먹을 만큼만 여러 번 덜어 먹고, 식사가 끝나면 퇴식구에 직접 식기를 반납합니다",
        "'기사식당'은 택시 기사님들이 즐겨 찾는 곳으로 맛과 가성비가 보장된 맛집이라는 뜻입니다"
      ],
      en: [
        "Pay upfront at the entrance counter or kiosk before grabbing a plate to serve yourself",
        "Take as much as you can finish, and return your used dishes to the return rack ('Toesik-gu') after eating",
        "'Gisa-sikdang' literally means 'Taxi Driver's Diner'—a guaranteed badge of fast, delicious, and cheap food!"
      ],
      zh: [
        "进门先在收银台或自助机结账，随后拿餐盘自助打菜",
        "遵循勤拿少取原则，用餐完毕后需自行将餐盘送至餐具回收处（퇴식구）",
        "“기사식당（司机食堂）”原是出租车司机常去的餐厅，在韩国代表着上菜快、味道好、性价比极高"
      ],
      ja: [
        "入口のレジやキオスクで先に会計を済ませてから、お皿を取って料理を盛り付けます",
        "食べ切れる分だけ取り、食後は返却口（退膳口・퇴식구）へ自分で食器を返却します",
        "「キサシクタン（技士食堂）」はタクシー運転手御用達の店で、安くて美味しい名店の証です"
      ]
    },
    difficulty: "intermediate",
    tags: ["한식뷔페", "기사식당", "백반", "가성비"]
  },
  {
    id: "res_047",
    nameKorean: "떡집 / 전통떡방 (시루떡)",
    pronunciationRoman: "Tteokjip / Jeontong-tteokbang",
    category: "restaurant",
    imageUrl: "images/res_047.jpg",
    searchQuery: "떡집 방앗간 전통떡 매장 간판 외관",
    spokenText: "떡집, 전통떡방",
    summary: {
      ko: "갓 쪄낸 꿀떡·인절미·송편 한국 전통 쌀 디저트 가게",
      en: "Traditional Korean Rice Cake (Tteok) Bakery",
      zh: "韩式传统年糕店与糯米糕点铺",
      ja: "韓国伝統餅屋（トッチプ・お餅専門店）"
    },
    description: {
      ko: "새벽마다 쌀을 빻아 김이 모락모락 나는 인절미, 꿀떡, 백설기, 시루떡, 찹쌀떡 등 쫄깃하고 달콤한 한국 전통 떡을 만들어 파는 방앗간 및 떡 베이커리입니다.",
      en: "An artisanal rice cake shop steaming fresh glutinous and non-glutinous rice flour every morning into chewy treats coated in roasted soybean powder, honey, or red beans.",
      zh: "每天清晨现磨大米、蒸制热气腾腾的豆粉年糕（인절미）、蜜年糕、白雪糕等软糯香甜传统米制糕点的韩式年糕铺。",
      ja: "毎朝米粉を蒸して作られるきな粉餅（インジョルミ）、蜜餅（クルトック）、ペクソルギなど、モチモチの韓国伝統餅をパック販売するお餅屋さんです。"
    },
    visitTips: {
      ko: [
        "오전에 방문하면 막 쪄내어 따뜻하고 말랑말랑한 당일 생산 떡을 살 수 있습니다",
        "고소한 콩고물이 묻은 '인절미'와 달콤한 깨소금이 들어간 '꿀떡'이 외국인에게 가장 인기 있습니다",
        "소포장 팩(2,000~4,000원) 단위로 팔아 호텔 간식이나 나들이 먹거리로 좋습니다"
      ],
      en: [
        "Visit in the morning to get freshly steamed, warm, and ultra-soft rice cakes",
        "First-timers love 'Injeolmi' (coated in nutty soybean powder) and 'Kkultteok' (bite-sized honey-sesame cakes)",
        "Sold in handy small packs ($2-$3)—keep at room temperature and eat on the same day before they harden"
      ],
      zh: [
        "上午光顾能买到刚出笼、温热软糯的当日现做年糕",
        "裹满香浓黄豆粉的“인절미（引绝味）”和爆浆芝麻糖馅的“꿀떡（蜜年糕）”最受外国游客欢迎",
        "多按小盒包装出售（约2000~4000韩元），非常适合买回酒店当茶点，建议当天常温食用完"
      ],
      ja: [
        "午前中に訪れると、蒸したてで温かく柔らかい出来立てのお餅が買えます",
        "香ばしいきな粉の「インジョルミ」や、甘いゴマ蜜入りの「クルトック」が外国人にも大人気です",
        "小分けパック（2,000〜4,000ウォン程度）で売られており、ホテルでのおやつに最適です"
      ]
    },
    difficulty: "beginner",
    tags: ["떡집", "인절미", "꿀떡", "전통간식"]
  },
  {
    id: "res_048",
    nameKorean: "반찬가게 (오늘의 반찬)",
    pronunciationRoman: "Banchan-gage",
    category: "restaurant",
    imageUrl: "images/res_048.jpg",
    searchQuery: "반찬가게 오레시피 진이찬방 매장 간판 외관",
    spokenText: "반찬가게, 오늘의 반찬",
    summary: {
      ko: "김치·나물·계란말이 등 한국 집밥 반찬 테이크아웃 전문점",
      en: "Takeout Korean Side Dish (Banchan) Deli Shop",
      zh: "韩式家常小菜与泡菜外带专门店",
      ja: "韓国惣菜・おかずテイクアウト専門店（パンチャン店）"
    },
    description: {
      ko: "식당에서 앉아서 먹는 곳이 아니라, 갓 만든 수십 가지 한국 가정식 밑반찬과 김치, 국, 찌개를 깔끔한 용기에 담아 포장 판매하는 테이크아웃 전문 상점입니다.",
      en: "Not a sit-down restaurant, but a culinary deli selling dozens of freshly prepared Korean home-style side dishes (banchan), kimchi, and soups packed to go.",
      zh: "并非堂食餐厅，而是将数十种每日现做的韩国传统家常小菜、泡菜、酱蟹及汤品分盒包装出售的外带熟食店。",
      ja: "イートインの食堂ではなく、手作りの韓国惣菜（パンチャン）、キムチ、チゲなどをパック詰めにしてテイクアウト販売するお惣菜専門店です。"
    },
    visitTips: {
      ko: [
        "테이블이 없는 포장 전문 매장이므로 숙소에서 햇반(즉석밥)과 함께 먹을 때 이용하세요",
        "3~4팩을 묶어서 1만 원에 할인 판매하는 세트를 고르면 가성비가 매우 뛰어납니다",
        "출국 전 밀폐 포장된 볶음김치나 오징어젓갈, 깻잎장아찌를 기념품으로 사 가기도 좋습니다"
      ],
      en: [
        "This is a takeout-only shop—buy a few side dishes and pair them with microwave rice ('Hetbahn') at your hotel",
        "Look for '3 or 4 packs for 10,000 KRW' bundle deals for the best value",
        "Ask if they can vacuum-seal or tightly wrap items if you want to bring kimchi or salted seafood home"
      ],
      zh: [
        "这是纯外带门店，不设堂食座位，非常适合买回民宿配微波炉米饭（햇반）享用",
        "许多店铺提供“3~4盒10,000韩元”的组合优惠，性价比极高",
        "回国前也可在此购买密封包装的辣味章鱼酱、苏子叶泡菜等带回家"
      ],
      ja: [
        "持ち帰り専門店なので、ホテルでレンジご飯（ヘッパン）と一緒に韓国の家庭料理を楽しみたい時に最適です",
        "「3〜4パックで10,000ウォン」といったセット割引を利用するととてもお得です",
        "帰国前にイカの塩辛やエゴマの葉漬けなどを購入し、ラップで厳重に包んでもらう旅行者も多いです"
      ]
    },
    difficulty: "intermediate",
    tags: ["반찬가게", "집밥", "테이크아웃", "김치"]
  },
  {
    id: "res_049",
    nameKorean: "전통찻집 / 한옥카페",
    pronunciationRoman: "Jeontong-chatjip / Hanok-kape",
    category: "restaurant",
    imageUrl: "images/res_049.jpg",
    searchQuery: "인사동 전통찻집 한옥카페 매장 간판 외관",
    spokenText: "전통찻집, 한옥카페",
    summary: {
      ko: "쌍화차·대추차·수정과와 한과를 즐기는 고즈넉한 한옥 카페",
      en: "Traditional Korean Tea House & Hanok Cafe",
      zh: "韩式传统茶馆与韩屋甜品咖啡厅",
      ja: "韓国伝統茶院（チャッチプ）＆韓屋カフェ"
    },
    description: {
      ko: "서까래와 기와가 멋스러운 한옥 공간에서 계란 노른자를 띄운 쌍화차, 진한 대추차, 오미자차, 식혜와 구운 가래떡·약과를 즐기는 한국 전통 다원입니다.",
      en: "Set in serene wooden Hanok spaces, these tea houses serve herbal Korean teas like jujube tea, five-flavor berry (Omija) ade, sweet rice punch (Sikhye), and honey cookies (Yakgwa).",
      zh: "在古色古香的韩屋庭院中，品尝浓醇红枣茶、五味子茶、双和茶、甜米露以及传统韩菓、烤年糕的静谧传统茶室。",
      ja: "風情ある韓屋（ハノク）の空間で、濃厚なナツメ茶、五味子茶（オミジャ茶）、サンファ茶、シッケや伝統菓子（薬菓・焼き餅）を味わえる韓国伝統茶カフェです。"
    },
    visitTips: {
      ko: [
        "새콤달콤하고 시원한 음료를 원한다면 붉은빛의 '오미자차'나 살얼음 '식혜'를 추천합니다",
        "차를 주문하면 한과나 유과가 기본 다식(티 푸드)으로 조금씩 함께 나오는 곳이 많습니다",
        "구운 가래떡을 조청(쌀 시럽)에 찍어 먹는 사이드 메뉴는 꼭 맛보세요"
      ],
      en: [
        "If you prefer fruity & refreshing over herbal, order iced 'Omija-cha' (five-flavor berry tea) or 'Sikhye' (sweet rice punch)",
        "Most traditional tea houses include complimentary bite-sized rice puffs (Hangwa) with every tea order",
        "Try the pan-grilled rice cake sticks ('Garaetteok-gui') dipped in warm rice syrup!"
      ],
      zh: [
        "如果不习惯中药草本味，推荐点酸甜清爽的冰五味子茶（오미자차）或甜米露（식혜）",
        "点茶时店家通常会免费附赠一小碟传统米花糖（한과）作为茶点",
        "强烈推荐加点一份蘸着麦芽糖浆吃的烤长条年糕（가래떡구이）"
      ],
      ja: [
        "フルーティーで爽やかな味が好みなら、赤い「五味子茶（オミジャチャ）」や「シッケ」がおすすめです",
        "お茶を注文すると、伝統菓子の「韓菓（ハングァ）」がお茶請けとしてサービスで付いてくる店が多いです",
        "焼き立ての白い餅（カレトック）を水飴（チョチョン）につけて食べるメニューも絶品です"
      ]
    },
    difficulty: "beginner",
    tags: ["전통찻집", "한옥카페", "대추차", "디저트"]
  },
  {
    id: "res_050",
    nameKorean: "무인카페 (24시 데이앤나잇)",
    pronunciationRoman: "Muin-kape",
    category: "restaurant",
    imageUrl: "images/res_050.jpg",
    searchQuery: "24시 무인카페 만월경 프리즘 매장 간판 외관",
    spokenText: "이십사시 무인카페",
    summary: {
      ko: "24시간 스마트 커피 머신으로 운영하는 셀프 무인 카페",
      en: "24-Hour Automated Self-Service Cafe",
      zh: "24小时全自助无人咖啡厅",
      ja: "24時間営業セルフ無人カフェ"
    },
    description: {
      ko: "상주하는 직원 없이 고성능 전자동 에스프레소 머신과 키오스크만으로 24시간 운영되며, 1,500~2,500원의 저렴한 가격에 눈치 보지 않고 쉬어갈 수 있는 카페입니다.",
      en: "A 24/7 staff-free cafe equipped with high-tech robotic or touchscreen coffee machines, offering ~$1.50 espresso drinks and cozy seating day and night.",
      zh: "全天24小时无店员值守，通过智能触屏咖啡机现磨冲泡饮品（仅需1500~2500韩元），随时可进去歇脚充电的自助咖啡馆。",
      ja: "スタッフ不在で24時間営業しているスマート無人カフェ。タッチパネル式の高性能マシンで1,500〜2,500ウォンほどの手頃な価格でコーヒーを買い、気軽に休憩できます。"
    },
    visitTips: {
      ko: [
        "현금 결제가 안 되는 매장이 대부분이므로 신용카드나 삼성페이를 준비하세요",
        "아이스 음료를 주문하면 옆 제빙기에서 플라스틱 컵에 얼음을 먼저 받은 뒤 커피 추출구에 놓아야 합니다",
        "컵 홀더, 뚜껑, 빨대, 시럽은 셀프 바에서 직접 챙기고 마신 컵은 분리수거함에 버립니다"
      ],
      en: [
        "Almost all unmanned cafes are card-only—insert your credit card into the machine after selecting your drink",
        "For iced drinks, dispense an ice cup from the freezer unit first, then place it into the coffee brewing bay",
        "Sleeves, lids, and straws are at the self-bar; please sort your empty cup and remaining ice at the trash station"
      ],
      zh: [
        "绝大多数无人咖啡厅仅支持刷卡或移动支付，不收现金",
        "点冰饮时，通常需先从旁边的出冰机取出装好冰块的杯子，再放进咖啡出水口接咖啡",
        "杯套、杯盖和吸管在自助台自取，离开时请将剩余冰块与空杯分类丢入回收桶"
      ],
      ja: [
        "ほとんどの店舗がクレジットカード専用（現金不可）ですのでカードを準備してください",
        "アイス飲料を注文した場合は、隣の製氷機から氷入りカップを受け取ってからコーヒー抽出口にセットします",
        "フタやストローはセルフバーから取り、飲み終わったカップは分別ゴミ箱へ片付けます"
      ]
    },
    difficulty: "beginner",
    tags: ["무인카페", "24시", "커피", "가성비"]
  },

  // ==========================================
  // 2. 응급 / 안전 / 공공 (10개: eme_021 ~ eme_030)
  // ==========================================
  {
    id: "eme_021",
    nameKorean: "산부인과 (여성의원)",
    pronunciationRoman: "Sanbuingwa (Yeoseong-uiwon)",
    category: "emergency",
    imageUrl: "images/eme_021.jpg",
    searchQuery: "산부인과 여성의원 병원 간판 외관",
    spokenText: "산부인과, 여성의원",
    summary: {
      ko: "임신·출산 및 여성 질환 전문 진료 클리닉",
      en: "OB/GYN & Women's Health Clinic",
      zh: "妇产科与女性专科医院",
      ja: "産婦人科・レディースクリニック"
    },
    description: {
      ko: "여성 건강 검진, 방광염, 생리통, 사후피임약 처방 및 임신·출산 관련 진료를 전문으로 보는 여성 전용 메디컬 의원입니다.",
      en: "A specialized medical clinic for women's health, gynecological care, cystitis treatment, emergency contraception prescriptions, and prenatal checkups.",
      zh: "专门提供女性妇科诊疗、膀胱炎治疗、紧急避孕药处方以及孕期产检服务的妇产科诊所。",
      ja: "婦人科検診、膀胱炎、生理痛、アフターピルの処方および妊娠・出産に関する診療を専門に行うレディースクリニックです。"
    },
    visitTips: {
      ko: [
        "한국에서 사후피임약(응급피임약)은 약국에서 바로 살 수 없고 산부인과 의사의 처방전이 필수입니다",
        "'여성의원'이라고 적힌 간판도 산부인과 전문의가 진료하는 동일한 클리닉입니다",
        "여의사 진료를 원하면 간판이나 입구에 '여의사 진료' 문구가 있는지 확인하세요"
      ],
      en: [
        "In Korea, emergency contraception ('morning-after pill') requires a doctor's prescription from an OB/GYN or clinic",
        "Signs reading 'Yeoseong-uiwon' (여성의원 - Women's Clinic) offer the exact same gynecological care",
        "Look for '여의사 진료' on the signboard if you prefer to be seen by a female doctor"
      ],
      zh: [
        "在韩国购买紧急避孕药必须先去妇产科或诊所开具医生处方，无法直接在药店购买",
        "招牌上写着“여성의원（女性医院）”的诊所同样是正规妇产科专科医院",
        "若希望由女医生问诊，可留意招牌上是否标有“여의사 진료（女医师诊疗）”字样"
      ],
      ja: [
        "韓国ではアフターピル（緊急避妊薬）の購入に産婦人科などの医師の処方箋が必須です",
        "「女性医院（여성의원）」と書かれた看板も産婦人科と同じレディースクリニックです",
        "女性医師の診察を希望する場合は「여의사 진료（女医診療）」の表記を確認してください"
      ]
    },
    difficulty: "intermediate",
    tags: ["산부인과", "여성의원", "병원", "응급"]
  },
  {
    id: "eme_022",
    nameKorean: "비뇨의학과 (비뇨기과)",
    pronunciationRoman: "Binyo-uihakgwa (Binyogigwa)",
    category: "emergency",
    imageUrl: "images/eme_022.jpg",
    searchQuery: "비뇨의학과 비뇨기과 의원 간판 외관",
    spokenText: "비뇨의학과, 비뇨기과",
    summary: {
      ko: "요로결석·방광염 및 비뇨기 질환 전문 의원",
      en: "Urology Clinic (Kidney Stones & UTI Care)",
      zh: "泌尿医学科（泌尿外科）诊所",
      ja: "泌尿器科クリニック（尿路結石・膀胱炎）"
    },
    description: {
      ko: "갑작스러운 옆구리 통증을 유발하는 요로결석 체외충격파 쇄석술, 남녀 방광염 및 배뇨 장애 등을 신속하게 진단·치료하는 전문 의원입니다.",
      en: "A specialized medical clinic treating urinary tract infections (UTI), bladder issues for both men and women, and acute kidney stone pain.",
      zh: "专门诊治突发剧烈腰痛的尿路结石（体外冲击波碎石）、男女膀胱炎及排尿不适等症状的专科诊所。",
      ja: "激しい脇腹の痛みを伴う尿路結石の破砕治療や、男女の膀胱炎・排尿トラブルなどを迅速に診察・治療する専門クリニックです。"
    },
    visitTips: {
      ko: [
        "과거 명칭인 '비뇨기과'와 공식 변경 명칭인 '비뇨의학과'가 간판에 함께 쓰입니다",
        "갑작스러운 옆구리 격통(요로결석) 시 '24시 요로결석 응급쇄석' 문구가 있는 병원을 찾으세요",
        "소변 검사가 기본으로 진행되므로 방문 전 물을 마시고 소변을 참은 상태로 가면 빠릅니다"
      ],
      en: [
        "Both 'Binyogigwa' (비뇨기과) and 'Binyo-uihakgwa' (비뇨의학과) mean Urology Clinic",
        "Many clinics advertise '24시 요로결석' (24h Kidney Stone Emergency) for urgent lithotripsy treatment",
        "Drink water and avoid using the restroom right before your visit, as a urine test is usually required"
      ],
      zh: [
        "招牌上的旧称“비뇨기과”与现行标准名称“비뇨의학과”均指泌尿科",
        "若突发肾结石剧痛，可寻找标有“24시 요로결석（24小时尿路结石急诊）”的诊所",
        "初诊通常需要验尿，建议就诊前适当喝水并保留尿意以节省等待时间"
      ],
      ja: [
        "旧称の「泌尿器科（비뇨기과）」と新名称の「泌尿医学科（비뇨의학과）」はどちらも同じ診療科です",
        "急な尿路結石の痛みには「24시 요로결석（24時間尿路結石）」と書かれたクリニックが対応可能です",
        "尿検査が行われることが多いため、来院前はトイレを控えて行くとスムーズです"
      ]
    },
    difficulty: "advanced",
    tags: ["비뇨의학과", "비뇨기과", "요로결석", "병원"]
  },
  {
    id: "eme_023",
    nameKorean: "신경외과 / 통증의학과",
    pronunciationRoman: "Singyeong-oegwa / Tong증-uihakgwa",
    category: "emergency",
    imageUrl: "images/eme_023.jpg",
    searchQuery: "신경외과 마취통증의학과 의원 간판 외관",
    spokenText: "신경외과, 통증의학과",
    summary: {
      ko: "두통·어지럼증 및 허리·목 디스크 신경 통증 의원",
      en: "Neurosurgery & Pain Medicine Clinic",
      zh: "神经外科与疼痛医学科诊所",
      ja: "脳神経外科・ペインクリニック（痛症医学科）"
    },
    description: {
      ko: "심한 편두통, 어지럼증, 손발 저림부터 무거운 캐리어를 들다 삐끗한 급성 허리 통증·목 디스크까지 신경계 및 근골격계 통증을 치료하는 의원입니다.",
      en: "Local clinics specializing in severe headaches, dizziness, pinched nerves, sciatica, and acute back or neck pain from lifting heavy luggage.",
      zh: "专门治疗严重偏头痛、眩晕、手脚麻木，以及旅途中搬运重箱子导致的急性腰扭伤、颈椎间盘疼痛的专科诊所。",
      ja: "激しい偏頭痛やめまい、手足のしびれから、重いスーツケースを持って痛めたぎっくり腰・首の痛みまでを専門に治療するクリニックです。"
    },
    visitTips: {
      ko: [
        "동네 '신경외과'나 '마취통증의학과'는 뇌수술이 아니라 허리·목·관절 통증 주사 및 물리치료를 주로 합니다",
        "여행 중 갑자기 허리를 삐끗했거나 담이 결렸을 때 방문하면 빠른 통증 완화 치료를 받을 수 있습니다",
        "여권이나 외국인등록증을 지참하면 접수 후 엑스레이(X-ray) 촬영까지 20분 내에 진행됩니다"
      ],
      en: [
        "Neighborhood 'Singyeong-oegwa' clinics focus on non-surgical spine, neck, and joint pain relief rather than brain surgery",
        "Great place to visit if you throw your back out or get a stiff neck during your trip",
        "Bring your passport for quick registration; X-rays and physical therapy are fast and affordable"
      ],
      zh: [
        "韩国街头的“神经外科”或“麻醉疼痛医学科”主要治疗腰部、颈椎和关节疼痛，并非做大型脑部手术",
        "旅行中若突然闪了腰或落枕，来这里打止痛针或做理疗见效非常快",
        "携带护照即可挂号，拍X光片和物理治疗通常在半小时内就能完成"
      ],
      ja: [
        "街中の「神経外科」や「麻酔痛症医学科」は、主に腰痛・首の痛み・関節痛のブロック注射や理学療法を行うクリニックです",
        "旅行中にぎっくり腰や寝違えになった際、素早く痛みを和らげる処置が受けられます",
        "パスポートを持参すれば受付からレントゲン撮影、治療までスピーディーに進みます"
      ]
    },
    difficulty: "advanced",
    tags: ["신경외과", "통증의학과", "허리통증", "두통"]
  },
  {
    id: "eme_024",
    nameKorean: "정신건강의학과 (심리상담)",
    pronunciationRoman: "Jeongsin-geongang-uihakgwa",
    category: "emergency",
    imageUrl: "images/eme_024.jpg",
    searchQuery: "정신건강의학과 의원 마인드클리닉 간판 외관",
    spokenText: "정신건강의학과, 심리상담",
    summary: {
      ko: "불면증·시차 적응 수면장애 및 스트레스·불안 진료 의원",
      en: "Psychiatry & Mental Health / Sleep Clinic",
      zh: "精神健康医学科与睡眠心理诊所",
      ja: "精神健康医学科（心療内科・睡眠クリニック）"
    },
    description: {
      ko: "극심한 시차 불면증, 공황장애, 불안, 우울감 등 마음의 어려움과 수면 장애를 전문의와의 상담 및 약물 처방으로 치료하는 클리닉입니다.",
      en: "A confidential medical clinic providing psychiatric consultations, panic attack care, and prescription sleep aids for severe jet lag or insomnia.",
      zh: "通过专科医生问诊与药物处方，治疗严重时差失眠、惊恐发作、焦虑及情绪压力的心理与睡眠专科诊所。",
      ja: "深刻な時差ボケによる不眠症、パニック発作、不安、ストレスなどを専門医の診察と処方薬でケアする心療内科・メンタルクリニックです。"
    },
    visitTips: {
      ko: [
        "한국에서는 '정신과' 대신 '정신건강의학과' 또는 '마음클리닉'이라는 부드러운 명칭을 사용합니다",
        "초진 상담은 시간이 걸리므로 방문 전 전화나 네이버 예약으로 먼저 예약하는 것이 좋습니다",
        "복용 중인 영문 처방전이나 약 봉투를 가져가면 동일한 성분의 약을 처방받기 쉽습니다"
      ],
      en: [
        "In Korea, psychiatry clinics use the friendly title 'Jeongsin-geongang-uihakgwa' (Mental Health Medicine)",
        "First-time consultations require an appointment in advance via phone or Naver Booking",
        "If you ran out of your regular medication while traveling, bring your English prescription or pill bottle"
      ],
      zh: [
        "韩国现代医疗统一使用温和的“精神健康医学科（정신건강의학과）”或“心灵诊所”名称",
        "初诊问诊时间较长，建议提前通过电话或Naver预约挂号",
        "若旅途中常用药物吃完，请携带英文处方或原装药盒以便医生对照开药"
      ],
      ja: [
        "韓国では「精神健康医学科（정신건강의학과）」という名称が使われており、心療内科に相当します",
        "初診はカウンセリング時間を確保するため、事前の電話や予約サイトでの予約が推奨されます",
        "普段服用している薬の英文処方箋やお薬手帳を持参すると同じ成分の薬を処方してもらいやすいです"
      ]
    },
    difficulty: "advanced",
    tags: ["정신건강의학과", "수면클리닉", "불면증", "병원"]
  },
  {
    id: "eme_025",
    nameKorean: "재활의학과 / 도수치료",
    pronunciationRoman: "Jaehwal-uihakgwa / Dosu-chiryo",
    category: "emergency",
    imageUrl: "images/eme_025.jpg",
    searchQuery: "재활의학과 도수치료 의원 간판 외관",
    spokenText: "재활의학과, 도수치료",
    summary: {
      ko: "물리치료·체형 교정 및 물리치료사 수기 도수치료 병원",
      en: "Rehabilitation Medicine & Physical Therapy Clinic",
      zh: "康复医学科与徒手物理治疗诊所",
      ja: "リハビリテーション医学科・徒手治療クリニック"
    },
    description: {
      ko: "의사의 정밀 진단을 바탕으로 전문 물리치료사가 손으로 척추·관절 정렬을 맞춰주는 '도수치료'와 온열·전기 물리치료를 제공하는 재활 병원입니다.",
      en: "Medical clinics everywhere in Korea offering doctor-supervised physical therapy and 'Dosu-chiryo' (1-on-1 manual chiropractic/myofascial therapy by licensed therapists).",
      zh: "在专科医生诊断下，由专业物理治疗师提供一对一手法复位理疗（도수치료）以及热敷、电疗的康复医院。",
      ja: "医師の診断のもと、国家資格を持つ理学療法士が手技で骨格や筋肉の歪みを整える「徒手治療（トスチリョ）」や物理療法を提供するクリニックです。"
    },
    visitTips: {
      ko: [
        "간판에 흔히 보이는 '도수치료'는 일반 마사지샵이 아니라 병원에서 진행하는 의료 수기 치료입니다",
        "기본 물리치료(찜질·전기치료)는 저렴하지만, 1:1 도수치료는 비급여 항목이라 비용(약 10~15만 원)이 높습니다",
        "치료 전 반드시 도수치료 가격을 먼저 문의하고 선택하세요"
      ],
      en: [
        "'Dosu-chiryo' (도수치료) seen on many building signs is medical manual therapy inside a hospital, not a casual spa",
        "Basic physical therapy (heat pack, TENS) is very cheap, whereas 1-on-1 manual therapy is non-insured (~$80-$120)",
        "Always ask for the exact price before agreeing to manual therapy ('Dosu') sessions"
      ],
      zh: [
        "韩国街头随处可见的“도수치료（徒手治疗）”属于正规医院内的医疗康复手法，而非普通按摩店",
        "基础理疗（热敷、电疗）非常便宜，但一对一徒手治疗属于自费项目（约10~15万韩元）",
        "接受治疗前请务必先向导医台确认具体收费标准"
      ],
      ja: [
        "街の看板でよく見かける「徒手治療（도수치료）」は、リラクゼーション店ではなく病院内で行われる医療整体です",
        "基本的な物理療法（温熱・電気）は安価ですが、1対1の徒手治療は自由診療のため10万〜15万ウォンほどかかります",
        "受診前に料金を確認してからコースを選ぶのが安心です"
      ]
    },
    difficulty: "advanced",
    tags: ["재활의학과", "도수치료", "물리치료", "체형교정"]
  },
  {
    id: "eme_026",
    nameKorean: "보건소 (구립·시립 보건소)",
    pronunciationRoman: "Bogeonso",
    category: "emergency",
    imageUrl: "images/eme_026.jpg",
    searchQuery: "보건소 청사 외관 간판",
    spokenText: "보건소",
    summary: {
      ko: "예방접종·건강검진 및 기초 진료를 제공하는 공공 의료기관",
      en: "Public Health Center (Bogeonso)",
      zh: "政府公立保健所（公共卫生中心）",
      ja: "保健所（区立・市立公共医療機関）"
    },
    description: {
      ko: "각 구청·시청 관할로 운영되는 정부 공공 의료기관으로, 예방접종, 감염병 검사, 건강진단서(보건증) 발급 및 기초 진료를 매우 저렴하게 제공합니다.",
      en: "A government-run district public health center offering vaccinations, infectious disease testing, health certificates for part-time work, and low-cost primary care.",
      zh: "由各区政府运营的公立医疗卫生机构，以极低廉的费用提供疫苗接种、传染病检测、打工健康证（보건증）办理及基础诊疗。",
      ja: "各自治体（区・市）が運営する公共の保健医療機関。予防接種や感染症検査、アルバイト用の健康診断書（保健証）発行などを格安で提供しています。"
    },
    visitTips: {
      ko: [
        "워킹홀리데이나 유학생이 한국 식당·카페 아르바이트를 할 때 필수인 '보건증(건강진단결과서)'을 가장 저렴하게(3,000원) 발급받는 곳입니다",
        "평일 오전 9시~오후 6시에만 운영하며(점심시간 12~1시 휴무), 주말과 공휴일은 문을 닫습니다",
        "방문 시 신분증(여권 또는 외국인등록증)을 반드시 지참하세요"
      ],
      en: [
        "Working Holiday or student visa holders can get their mandatory restaurant work health certificate ('Bogeon-jeung') here for just 3,000 KRW",
        "Open weekdays 9:00 AM – 6:00 PM (closed 12:00 – 1:00 PM for lunch; closed on weekends)",
        "Bring your passport or Alien Registration Card (ARC)"
      ],
      zh: [
        "留学生或打工度假者在韩国餐厅、咖啡厅兼职所需的“健康证（보건증）”可在此以3000韩元的最低价办理",
        "仅在工作日09:00~18:00开放（12:00~13:00午休），周末及法定节假日休息",
        "前往办理业务时请务必携带护照或外国人登录证"
      ],
      ja: [
        "ワーホリや留学生が飲食店バイトをする際に必須の「保健証（健康診断結果書）」を最安（3,000ウォン）で発行してもらえます",
        "平日9:00〜18:00のみ開청（12:00〜13:00は昼休み、土日祝は休무）です",
        "来소時はパスポートまたは外国人登録証（ARC）を必ず持参してください"
      ]
    },
    difficulty: "intermediate",
    tags: ["보건소", "공공의료", "보건증", "건강검진"]
  },
  {
    id: "eme_027",
    nameKorean: "비상구 / 피난계단 (EXIT)",
    pronunciationRoman: "Bisanggu / Pinan-gyedan",
    category: "emergency",
    imageUrl: "images/eme_027.jpg",
    searchQuery: "비상구 유도등 피난계단 표지판",
    spokenText: "비상구, 피난계단",
    summary: {
      ko: "건물 화재·정전 시 탈출하는 초록색 안전 유도등 표지",
      en: "Emergency Exit & Fire Escape Stairs Sign",
      zh: "紧急出口（安全出口）与避难楼梯指示牌",
      ja: "非常口・避難階段（緑色の誘導灯標識）"
    },
    description: {
      ko: "한국의 다층 상가 건물, 지하철, 노래방, PC방 등에서 화재나 비상 상황 발생 시 외부로 안전하게 탈출할 수 있는 통로와 계단을 알려주는 초록색 발광 표지입니다.",
      en: "Illuminated green pictogram signs installed across Korean multi-story buildings, underground malls, and karaoke rooms indicating emergency exits and fire stairs.",
      zh: "广泛设置于韩国多层商业楼、地下街、KTV及网吧内的绿色发光小人标志，指示火灾或停电时的安全逃生通道与避难楼梯。",
      ja: "韓国の雑居ビルや地下街、カラオケ、PC房などで火災や緊急時に地上・屋外へ安全に脱出するための緑色の誘導灯および避難階段標識です。"
    },
    visitTips: {
      ko: [
        "지하 매장이나 고층 건물에 들어갈 때 초록색 '비상구' 불빛 위치를 미리 확인하는 습관이 안전합니다",
        "'추락주의 비상구'라고 적힌 문은 밖으로 연결된 계단이 없는 발코니형 구조일 수 있으니 문을 열 때 바닥을 확인하세요",
        "화재 시에는 엘리베이터를 절대 타지 말고 '피난계단' 표지를 따라 이동하세요"
      ],
      en: [
        "When visiting underground venues or multi-story buildings, always note the glowing green '비상구' sign",
        "Be careful of doors marked '추락주의 비상구' (Fall Hazard Exit) on upper floors—check that stairs exist before stepping out",
        "In a fire, never use elevators; follow '피난계단' (Fire Escape Stairs) signs"
      ],
      zh: [
        "进入地下场所或高层综合商业楼时，建议先留意绿色“비상구（紧急出口）”指示灯的位置",
        "若门上贴有“추락주의（注意坠落）”警告，开门时请务必先确认门外是否有实体楼梯",
        "发生火灾时严禁搭乘电梯，请沿着“피난계단（避难楼梯）”标识疏散"
      ],
      ja: [
        "地下の店舗や高層ビルに入る際は、緑色の「비상구（非常口）」ライトの位置を事前に確認しておくと安全です",
        "高層階で「추락주의（墜落注意）」と書かれた扉は外階段がない場合があるため、足元を必ず確認してください",
        "火災時はエレベーターを使わず、「피난계단（避難階段）」の表示に従って避難してください"
      ]
    },
    difficulty: "beginner",
    tags: ["비상구", "피난계단", "안전", "응급"]
  },
  {
    id: "eme_028",
    nameKorean: "자동심장충격기 (AED)",
    pronunciationRoman: "Jadong-simjang-chunggyeokgi",
    category: "emergency",
    imageUrl: "images/eme_028.jpg",
    searchQuery: "자동심장충격기 AED 보관함 표지판",
    spokenText: "자동심장충격기",
    summary: {
      ko: "지하철역·공공장소 심정지 환자 응급 소생 장비함",
      en: "Automated External Defibrillator (AED) Cabinet",
      zh: "自动体外除颤器（AED）急救箱",
      ja: "自動体外式除細動器（AED・救命ボックス）"
    },
    description: {
      ko: "지하철 승강장, 기차역, 공항, 대형 건물 벽면에 설치된 빨간색·초록색 하트 번개 마크의 응급 장비함으로, 심정지 환자에게 전기 충격을 주어 생명을 구합니다.",
      en: "Wall-mounted emergency cabinets marked with a heart-and-lightning symbol in subway stations and public buildings, used to revive cardiac arrest patients.",
      zh: "安装在地铁站台、火车站、机场及大型建筑墙面上的红绿心电图标急救箱，用于对心脏骤停患者进行电击除颤抢救。",
      ja: "地下鉄のホームや駅、空港、公共施設の壁面に設置されているハートと稲妻マークの救命機器ボックス。心停止患者に電気ショックを与えて救命します。"
    },
    visitTips: {
      ko: [
        "비상시 보관함 문을 열면 경보음이 울리며 주변 사람들에게 위급 상황을 즉시 알려줍니다",
        "전원을 켜면 음성 안내가 나오며, 그림에 표시된 대로 패드 2장을 가슴에 붙이면 기계가 자동으로 심전도를 분석합니다",
        "주변 사람에게 '119에 신고해 주세요'라고 외친 뒤 즉시 사용하세요"
      ],
      en: [
        "Opening the cabinet door triggers an audible alarm to alert nearby staff and bystanders of the emergency",
        "Turn the device on and follow the visual pad placement diagrams on the chest; it analyzes heart rhythm automatically",
        "Point to a bystander and ask them to call 119 ('Il-il-gu') immediately while you attach the pads"
      ],
      zh: [
        "紧急情况下拉开柜门会自动响起警报声，第一时间引起周围人员及站务员注意",
        "按下电源键后按照电极片上的图示贴在患者胸口，仪器会自动分析心率并提示按键除颤",
        "抢救同时请大声向周围人求助拨打“119”急救电话"
      ],
      ja: [
        "緊急時にボックスの扉を開けると警報ブザーが鳴り、周囲の人に緊急事態を知らせます",
        "電源を入れると音声ガイドが流れ、パッドに描かれたイラスト通りに胸に貼るだけで自動解析されます",
        "周囲の人に「119番（イルイルグ）に通報してください」と頼んでから使用してください"
      ]
    },
    difficulty: "beginner",
    tags: ["자동심장충격기", "AED", "응급처치", "119"]
  },
  {
    id: "eme_029",
    nameKorean: "유실물센터 (분실물보관소)",
    pronunciationRoman: "Yusilmul-senteo",
    category: "emergency",
    imageUrl: "images/eme_029.jpg",
    searchQuery: "지하철 유실물센터 분실물보관소 간판",
    spokenText: "유실물센터, 분실물보관소",
    summary: {
      ko: "지하철·기차·공공장소 분실물 접수 및 보관 센터",
      en: "Lost & Found Center (Subway / Train / Mall)",
      zh: "失物招领中心（遗失物保管所）",
      ja: "遺失物センター（忘れ物保管所）"
    },
    description: {
      ko: "지하철 열차 안이나 역 구내, 백화점, 기차역 등에서 놓고 내린 가방, 쇼핑백, 지갑, 휴대폰 등을 모아 보관하고 주인에게 돌려주는 공식 안내 창구입니다.",
      en: "Official Lost & Found offices located in major subway transfer stations, KTX terminals, and department stores where forgotten bags, phones, and wallets are kept safely.",
      zh: "设在主要地铁换乘站、高铁站及百货商场内的官方失物招领处，集中保管乘客遗落在车厢或站内的背包、手机与钱包。",
      ja: "地下鉄の主要駅やKTXの駅、百貨店などに設置されている公式の忘れ物センター。車内や構内で置き忘れたバッグ、スマホ、財布などが保管されています。"
    },
    visitTips: {
      ko: [
        "지하철에서 물건을 놓고 내렸다면 내린 시각과 칸 번호(출입문 위 4자리 숫자)를 기억해 역무실에 알리세요",
        "경찰청 유실물 통합포털(LOST112) 웹사이트에서 전국에 습득된 분실물을 실시간으로 검색할 수 있습니다",
        "물건을 찾으러 갈 때는 본인 확인을 위해 여권이나 신분증을 꼭 챙기세요"
      ],
      en: [
        "If you leave an item on a subway train, note the exact time and car/door number and tell the station staff immediately",
        "You can search all registered lost items nationwide online via the Korean Police 'LOST112' portal",
        "Always bring your passport or ID to verify ownership when claiming your lost belongings"
      ],
      zh: [
        "若把东西落在地铁上，请记下下车时间与车厢门号，立即前往站务室（역무실）求助拦截",
        "可在韩国警察厅综合失物招领网（LOST112）上实时查询全国登记的拾获物品",
        "前往认领失物时必须携带护照等身份证件进行登记核实"
      ],
      ja: [
        "地下鉄の車内に忘れ物をした場合は、降りた時刻と車両番号を控えてすぐに駅務室（역무실）へ伝えてください",
        "韓国警察庁の遺失物ポータルサイト「LOST112」で全国に届けられた忘れ物を検索できます",
        "受け取りの際は本人確認のためパスポートの提示が必要です"
      ]
    },
    difficulty: "intermediate",
    tags: ["유실물센터", "분실물", "지하철", "안내"]
  },
  {
    id: "eme_030",
    nameKorean: "여성안심귀갓길 / 방범초소",
    pronunciationRoman: "Yeoseong-ansim-gwigatgil",
    category: "emergency",
    imageUrl: "images/eme_030.jpg",
    searchQuery: "여성안심귀갓길 비상벨 표지판",
    spokenText: "여성안심귀갓길, 방범초소",
    summary: {
      ko: "야간 안전 보행을 위한 CCTV·비상벨 집중 설치 구역",
      en: "Safe Night Walk Zone & Emergency SOS Bell Sign",
      zh: "女性安心归家路与夜间治安SOS报警柱",
      ja: "女性安心帰宅路・防犯ベル＆CCTV設置区域"
    },
    description: {
      ko: "골목길 바닥에 노란색·파란색 로고젝터 조명이 비추고 전신주에 경찰청 직통 비상벨(SOS)과 고화질 CCTV가 촘촘히 설치된 야간 보행 안전 특화 거리입니다.",
      en: "Designated safe pedestrian streets marked by yellow/blue signs and ground projections, equipped with high-density CCTV cameras and direct Police 112 SOS intercom buttons.",
      zh: "地面投射着醒目安全标志、电线杆上密集安装高清监控与112警方直通SOS紧急呼叫按钮的夜间安全步行街区。",
      ja: "夜間の安全な歩行のため、路面にライトが投影され、電柱に警察（112番）直通のSOS非常ベルと防犯カメラが集中設置された安全強化エリアの標識です。"
    },
    visitTips: {
      ko: [
        "위급 상황 시 전신주나 기둥에 붙은 노란색 안내판 아래의 빨간 '비상벨' 버튼을 누르면 경찰 관제센터와 즉시 통화됩니다",
        "성별이나 국적에 상관없이 야간에 누구나 비상벨과 안전 구역을 이용할 수 있습니다",
        "표지판에 적힌 고유 위치 번호를 말하면 경찰이 정확한 골목 위치를 바로 파악합니다"
      ],
      en: [
        "Pressing the red SOS button on the pole connects you immediately via speakerphone to the 24/7 Police CCTV Control Center",
        "Anyone (regardless of gender or nationality) can use these SOS bells in an emergency at night",
        "Read the location code printed on the yellow pole sign if calling 112 so police know your exact alley"
      ],
      zh: [
        "遇到紧急情况时按下灯柱上的红色“비상벨（紧急铃）”按钮，即可通过免提对讲直接连线警方监控中心",
        "无论男女或国籍，夜间遇到危险时任何人均可使用该报警设施",
        "标牌上印有精确的位置编号，报警时报出该编号警方即可秒级定位"
      ],
      ja: [
        "緊急時に柱の赤い「非常ベル（비상벨）」ボタンを押すと、24時間体制の警察管制センターと即座にハンズフリー通話ができます",
        "性別や国籍を問わず、夜間に危険を感じた際は誰でも利用可能です",
        "標識に書かれた管理番号を伝えると、路地裏でも正確な現在地が警察に伝わります"
      ]
    },
    difficulty: "intermediate",
    tags: ["안심귀갓길", "비상벨", "안전", "치안"]
  },

  // ==========================================
  // 3. 쇼핑 / 편의 / 생활 (12개: shp_024 ~ shp_035)
  // ==========================================
  {
    id: "shp_024",
    nameKorean: "은행 / 365자동화코너 (ATM)",
    pronunciationRoman: "Eunhaeng / Sam-yuk-o Jadonghwa-koneo",
    category: "shopping",
    imageUrl: "images/shp_024.jpg",
    searchQuery: "국민은행 신한은행 365코너 ATM 간판 외관",
    spokenText: "은행, 삼육오 자동화코너",
    summary: {
      ko: "연중무휴 365일 현금 인출·송금이 가능한 은행 ATM 부스",
      en: "Bank & 24/7 ATM Booth ('365 Corner')",
      zh: "银行与365天全天候自助ATM取款厅",
      ja: "銀行・365日自動ATMコーナー"
    },
    description: {
      ko: "신한, KB국민, 우리, 하나은행 등의 지점 및 은행 영업시간 이후에도 365일 현금 인출이 가능한 '365코너(ATM 부스)' 간판입니다.",
      en: "Major Korean banks (Shinhan, KB Kookmin, Woori, Hana) and their '365 Automated Corners'—meaning ATM booths open 365 days a year even when bank tellers close.",
      zh: "新韩、KB国民、友利、韩亚等银行网点，以及标有“365코너（代表一年365天开放）”的自助ATM取款机房。",
      ja: "新韓・KB国民・ウリィ・ハナ銀行などの店舗と、窓口の営業時間外でも年中無休（365日）で現金引き出しができる「365コーナー（ATMブース）」の看板です。"
    },
    visitTips: {
      ko: [
        "간판의 '365'는 편의점 이름이 아니라 '1년 365일 연중무휴 운영되는 ATM 코너'라는 뜻입니다",
        "해외 발행 카드(Visa, Mastercard, UnionPay)로 인출할 때는 기기 화면의 'Global ATM / Foreign Card' 버튼을 누르세요",
        "은행 창구 업무는 평일 오전 9시~오후 4시까지만 운영됩니다"
      ],
      en: [
        "The number '365' on bank signs means the ATM booth runs 365 days a year!",
        "When using an overseas Visa/Mastercard, look for an ATM labeled 'Global ATM' and tap the 'Foreign Language / Foreign Card' button",
        "In-person bank teller counters close early at 4:00 PM on weekdays"
      ],
      zh: [
        "招牌上的数字“365”代表该自助ATM区一年365天全年无休开放",
        "使用银联、Visa或万事达境外卡取现时，请选择标有“Global ATM”的机器并点击外语菜单",
        "银行人工柜台的营业时间为工作日09:00至16:00"
      ],
      ja: [
        "看板の「365」は「1年365日年中無休で使えるATMコーナー」という意味です",
        "海外発行カードで引き出す際は「Global ATM」表記のある機械で「Foreign Card / 日本語」ボタンを選択してください",
        "銀行の有人窓口は平日9:00〜16:00までの営業です"
      ]
    },
    difficulty: "beginner",
    tags: ["은행", "ATM", "365코너", "현금인출"]
  },
  {
    id: "shp_025",
    nameKorean: "공인중개사사무소 (부동산)",
    pronunciationRoman: "Gongin-junggaesa-samuso (Budongsan)",
    category: "shopping",
    imageUrl: "images/shp_025.jpg",
    searchQuery: "공인중개사사무소 부동산 매장 간판 외관",
    spokenText: "공인중개사사무소, 부동산",
    summary: {
      ko: "원룸·오피스텔 월세·전세 방을 구하는 부동산 중개 사무소",
      en: "Licensed Real Estate Agency (Budongsan)",
      zh: "公认中介师事务所（房地产中介）",
      ja: "公認仲介士事務所（不動産屋・賃貸仲介）"
    },
    description: {
      ko: "유리창에 원룸, 오피스텔, 아파트의 매물 가격표가 붙어 있으며, 유학생이나 장기 체류자가 집을 계약할 때 방문하는 국가 자격 공인 부동산 중개소입니다.",
      en: "Neighborhood real estate offices displaying studio ('One-room') and apartment rental listings on their windows, run by state-licensed agents.",
      zh: "玻璃橱窗上贴满单间公寓（원룸）、商住两用楼房源信息，供留学生或长期居留者租房签约的国家持证房产中介所。",
      ja: "窓ガラスにワンルームやオフィステルの物件情報が貼られており、留学生や長期滞在者が部屋を借りる際に訪れる国家資格保有の不動産仲介事務所です。"
    },
    visitTips: {
      ko: [
        "한국 거리에 가장 많은 간판 중 하나로, 식당이나 상점이 아니라 집을 구하는 부동산 사무실입니다",
        "'월세 500/50'이라고 적혀 있으면 보증금 500만 원에 매달 월세 50만 원이라는 뜻입니다",
        "단기 여행객 숙소가 아니라 최소 3개월~1년 이상 거주할 집을 계약하는 곳입니다"
      ],
      en: [
        "One of the most common signs on Korean streets—it is a real estate office, not a retail shop",
        "Numbers like '500/50' on window listings mean a 5,000,000 KRW security deposit and 500,000 KRW monthly rent",
        "Used for long-term leases (usually 6 months to 2 years) rather than nightly tourist stays"
      ],
      zh: [
        "这是韩国街头最常见的招牌之一，属于房产中介办公室而非零售商店",
        "橱窗贴纸上写的“500/50”代表保证金（押金）500万韩元、月租50万韩元",
        "主要办理半年至两年以上的长租合同，不提供日租旅游住宿"
      ],
      ja: [
        "韓国の街中で非常に多く見かける看板ですが、お店ではなく不動産仲介オフィスです",
        "窓の貼り紙にある「500/50」などの数字は「保証金500万ウォン／家賃月50万ウォン」を意味します",
        "短期旅行者向けのホテルではなく、留学やワーホリなどの長期賃貸契約を扱う場所です"
      ]
    },
    difficulty: "intermediate",
    tags: ["부동산", "공인중개사", "원룸", "생활"]
  },
  {
    id: "shp_026",
    nameKorean: "수선집 / 옷수선 (명품수선)",
    pronunciationRoman: "Suseonjip / Ot-suseon",
    category: "shopping",
    imageUrl: "images/shp_026.jpg",
    searchQuery: "옷수선 명품수선 수선집 간판 외관",
    spokenText: "수선집, 옷수선",
    summary: {
      ko: "바지 기장 줄이기, 지퍼 교체 및 가방·의류 수선 전문점",
      en: "Clothing Alterations & Tailoring Repair Shop",
      zh: "改衣店与服装箱包修补专门店",
      ja: "洋服お直し・リフォーム専門店（スソンチプ）"
    },
    description: {
      ko: "새로 산 바지의 기장을 체형에 맞게 줄이거나, 여행 중 고장 난 외투 지퍼, 뜯어진 가방 끈, 떨어진 단추를 빠르고 감쪽같이 고쳐주는 동네 수선집입니다.",
      en: "Skilled local tailoring shops that hem newly bought pants in minutes, fix broken jacket zippers, or repair torn backpack straps during your trip.",
      zh: "可以在十几分钟内帮您改短新买的长裤裤脚，或修复旅途中损坏的外套拉链、背包肩带与纽扣的街坊改衣铺。",
      ja: "新しく買ったズボンの裾上げや、旅行中に壊れたファスナー交換、ほつれたバッグの修理などを素早く丁寧に行ってくれる街の洋服お直し店です。"
    },
    visitTips: {
      ko: [
        "쇼핑몰에서 산 바지가 길다면 수선집에서 입고 핀으로 길이를 맞춘 뒤 20~30분 만에 수선(약 5,000원)할 수 있습니다",
        "소액 현금이나 계좌이체를 선호하는 작은 가게가 많으니 현금을 조금 챙기면 편리합니다",
        "구두 굽이나 가죽 가방을 수리하는 곳은 '구두수선 / 명품가방수선'이라고 적혀 있습니다"
      ],
      en: [
        "Bought pants that are too long? Put them on here—the tailor will pin the length and hem them in 20 minutes (~5,000 KRW)",
        "Small alteration stalls often prefer cash, so carrying a few thousand-won bills is handy",
        "For shoes or leather bags, look for '구두수선' (Shoe Repair) or '가방수선' (Bag Repair)"
      ],
      zh: [
        "逛街买的裤子太长时，可来此试穿并由师傅别针定位，通常20分钟即可改好（约5000韩元）",
        "小型修补店大多偏好现金交易，建议备一点零钱",
        "若需修鞋或修皮包，可留意写有“구두수선（修鞋）”或“가방수선（修包）”的店铺"
      ],
      ja: [
        "ショッピングで買ったズボンの丈が長い場合、試着してピンで留めてもらい20〜30分ほどで裾上げ（約5,000ウォン）してくれます",
        "小さな店舗では現金払いが好まれることがあるため、少額の現金があると便利です",
        "靴や革バッグの修理は「구두수선（靴修理）」「가방수선（鞄修理）」と書かれています"
      ]
    },
    difficulty: "intermediate",
    tags: ["수선집", "옷수선", "바지기장", "생활편의"]
  },
  {
    id: "shp_027",
    nameKorean: "금은방 / 한국금거래소",
    pronunciationRoman: "Geumeunbang / Hanguk-geum-georaeso",
    category: "shopping",
    imageUrl: "images/shp_027.jpg",
    searchQuery: "금은방 귀금속 한국금거래소 매장 간판 외관",
    spokenText: "금은방, 한국금거래소",
    summary: {
      ko: "순금·14K·18K 주얼리 매매 및 시계 배터리 교체 귀금속점",
      en: "Gold & Jewelry Shop / Gold Exchange",
      zh: "金银房（珠宝金店）与韩国黄金交易所",
      ja: "貴金属店（クムンバン）・韓国金取引所"
    },
    description: {
      ko: "24K 순금 골드바, 돌반지, 14K/18K 목걸이·반지 등 귀금속을 판매·매입하며, 멈춘 손목시계의 배터리(약) 교체나 시계줄 조절도 해주는 귀금속 상점입니다.",
      en: "Traditional jewelry stores and gold exchanges dealing in 24K pure gold, 14K/18K accessories, and offering quick wristwatch battery replacement and band resizing.",
      zh: "买卖24K纯金金条、周岁金戒指、14K/18K首饰，同时提供手表更换电池与调节表带服务的传统金店。",
      ja: "24K純金や14K/18Kのアクセサリーを売買するほか、止まった腕時計の電池交換やベルト調整も行ってくれる街の貴金属・宝飾店です。"
    },
    visitTips: {
      ko: [
        "'금은방(금·은을 파는 방)'은 한국의 전통적인 보석·귀금속 가게를 부르는 이름입니다",
        "여행 중 손목시계 건전지가 다 되었을 때 들어가서 '시계 약(배터리) 갈아주세요'라고 하면 5분 만에 교체해 줍니다",
        "종로3가 일대에 한국 최대 규모의 귀금속·주얼리 도매 상가가 형성되어 있습니다"
      ],
      en: [
        "'Geumeunbang' literally means 'Gold & Silver Room'—the classic Korean name for a local jewelry store",
        "If your watch stops working during your trip, most local Geumeunbang shops can replace the battery in 5 minutes",
        "Jongno 3-ga in Seoul is Korea's largest wholesale jewelry district with hundreds of these shops"
      ],
      zh: [
        "“금은방（金银房）”是韩国对传统珠宝首饰店的称呼",
        "旅途中如果手表没电了，走进街头的金银房通常5分钟内就能换好新电池",
        "首尔钟路三街一带聚集着全韩国规模最大的珠宝首饰批发街区"
      ],
      ja: [
        "「クムンバン（金銀房）」とは、韓国の伝統的な街の宝石・貴金属店のことです",
        "旅行中に腕時計の電池が切れた際、多くの金銀房で5分ほどで電池交換をしてくれます",
        "ソウルの鍾路3街（チョンノサムガ）エリアには韓国最大級のジュエリー問屋街があります"
      ]
    },
    difficulty: "intermediate",
    tags: ["금은방", "귀금속", "주얼리", "시계수리"]
  },
  {
    id: "shp_028",
    nameKorean: "과일가게 / 청과물",
    pronunciationRoman: "Gwail-gage / Cheonggwamul",
    category: "shopping",
    imageUrl: "images/shp_028.jpg",
    searchQuery: "동네 과일가게 청과 매장 간판 외관",
    spokenText: "과일가게, 청과물",
    summary: {
      ko: "제철 한국 과일(딸기·샤인머스캣·참외)을 파는 청과 상점",
      en: "Fresh Fruit & Produce Shop (Cheonggwamul)",
      zh: "新鲜水果店与青果物专门店",
      ja: "果物屋・青果店（チョングァムル）"
    },
    description: {
      ko: "당도 높은 한국산 겨울 딸기, 샤인머스캣 포도, 노란 성주 참외, 제주 감귤 등 신선한 제철 과일을 소쿠리(바구니)나 박스 단위로 판매하는 과일 전문점입니다.",
      en: "Neighborhood produce shops overflowing with ultra-sweet seasonal Korean fruits like winter strawberries, Shine Muscat grapes, yellow Korean melons (Chamoe), and Jeju tangerines.",
      zh: "按篮（소쿠리）或礼盒销售高甜度韩国冬草莓、晴王麝香葡萄、星州甜瓜（참외）、济州柑橘等当季鲜果的水果店。",
      ja: "甘くてジューシーな韓国産の冬イチゴ、シャインマスカット、黄色いチャメ（まくわ瓜）、済州みかんなどの旬の果物をカゴ盛りで販売する果物専門店です。"
    },
    visitTips: {
      ko: [
        "간판에 적힌 '청과' 또는 '청과물'은 신선한 채소와 과일을 뜻하는 한자어입니다",
        "플라스틱 바구니(한 소쿠리)에 담긴 과일은 바구니째 들고 계산대로 가져가면 비닐봉지에 담아줍니다",
        "한국 고유의 노란 과일인 '참외(Korean Melon)'와 달콤한 '설향 딸기'는 여행 중 꼭 맛보세요"
      ],
      en: [
        "'Cheonggwa' (청과) is Sino-Korean for fresh fruits and vegetables",
        "Fruits are often sold by the plastic basket ('Han-sokuri'); bring the whole basket to the counter to bag and pay",
        "Don't miss seasonal Korean specialties like yellow 'Chamoe' melons in summer and giant strawberries in winter/spring"
      ],
      zh: [
        "招牌上的“청과（青果）”或“청과물”即代表新鲜水果蔬菜店",
        "门口按塑料篮（한 소쿠리）标价的水果，直接端起整篮交给老板装袋结账即可",
        "来韩旅游强烈推荐品尝脆甜的黄色韩国甜瓜（참외）以及冬春季的雪香草莓"
      ],
      ja: [
        "看板にある「青果（청과）」「青果物（청과물）」は新鮮な果物・野菜のお店を意味します",
        "プラスチックのカゴ（一盛り）単位で値札が付いているものは、カゴごとレジへ持っていけば袋に入れてくれます",
        "韓国ならではの黄色い瓜「チャメ」や、冬〜春の甘い韓国イチゴはホテルでのデザートに最高です"
      ]
    },
    difficulty: "beginner",
    tags: ["과일가게", "청과물", "딸기", "샤인머스캣"]
  },
  {
    id: "shp_029",
    nameKorean: "건어물 / 김·멸치 전문점",
    pronunciationRoman: "Geoneomul / Gim-myeolchi",
    category: "shopping",
    imageUrl: "images/shp_029.jpg",
    searchQuery: "건어물 매장 김 멸치 가게 간판 외관",
    spokenText: "건어물, 김 멸치 전문점",
    summary: {
      ko: "바삭한 구운 김·오징어채·쥐포 등 마른안주 & 특산품 가게",
      en: "Dried Seafood, Roasted Seaweed (Gim) & Snack Shop",
      zh: "干海鲜、烤紫菜与啤酒干货零食店",
      ja: "乾物屋・韓国海苔＆スルメ専門店（コノムル）"
    },
    description: {
      ko: "외국인 선물 1순위인 바삭한 참기름 구운 김, 김부각부터 맥주 안주로 최고인 버터구이 오징어, 쥐포, 육포, 국물용 멸치까지 말린 수산물을 전문으로 파는 상점입니다.",
      en: "Specialty shops selling freshly roasted Korean seaweed (Gim), crispy seaweed chips (Bugak), dried squid, and jerky—top souvenirs and beloved beer snacks.",
      zh: "专门销售外国游客伴手礼首选的现烤香油紫菜、紫菜脆片，以及烤鱿鱼丝、鱼脯等下酒干货的干海产专卖店。",
      ja: "お土産人気No.1の焼き海苔や海苔天（キムブガク）から、ビールのおつまみに最適なさきいか、カワハギ干し（チュイポ）までを扱う乾物専門店です。"
    },
    visitTips: {
      ko: [
        "매장에서 직접 들기름·참기름을 발라 구워내는 '수제 즉석구이 김'은 마트 김보다 훨씬 고소하고 바삭합니다",
        "무게가 가볍고 상하지 않아 귀국 선물로 캐리어에 담아 가기에 가장 좋습니다",
        "맥주 안주를 찾는다면 달콤짭짤한 '버터구이 오징어'나 '아귀포'를 추천합니다"
      ],
      en: [
        "Ask for 'Jeukseok-gui Gim' (freshly roasted seaweed)—it's toasted on-site with perilla/sesame oil and tastes incredible",
        "Lightweight and non-perishable, dried seaweed and crispy 'Gim-bugak' chips make the easiest luggage souvenirs",
        "Grab a pack of butter-roasted dried squid ('Beoteo-gui Ojing-eo') to pair with Korean beer at your hotel"
      ],
      zh: [
        "店内现刷紫苏油烘烤的“现烤紫菜（즉석구이 김）”比超市包装紫菜更加酥脆浓香",
        "干海苔与紫菜脆片（김부각）重量轻且易保存，是塞进行李箱带回国送礼的最佳特产",
        "想买夜宵下酒菜的话，黄油烤鱿鱼丝（버터구이 오징어）绝对不容错过"
      ],
      ja: [
        "お店でエゴマ油やごま油を塗って焼き上げる「即席焼き海苔（즉석구이 김）」は風味が抜群です",
        "軽くて日持ちするため、焼き海苔や海苔スナック（キムブガク）は帰国時のお土産に最適です",
        "ホテルでの晩酌のお供には、甘じょっぱいバター焼きイカ（버터구이 오징어）がおすすめです"
      ]
    },
    difficulty: "intermediate",
    tags: ["건어물", "김", "오징어", "기념품"]
  },
  {
    id: "shp_030",
    nameKorean: "이불가게 / 침구전문점",
    pronunciationRoman: "Ibul-gage / Chimgu-jeonmunjeom",
    category: "shopping",
    imageUrl: "images/shp_030.jpg",
    searchQuery: "알레르망 이브자리 이불가게 침구 매장 간판 외관",
    spokenText: "이불가게, 침구전문점",
    summary: {
      ko: "부드러운 한국식 차렵이불·인견 여름이불 & 베개 매장",
      en: "Korean Bedding & Comforter Store (Ibul Shop)",
      zh: "韩式寝具专卖店与蚕丝/冰丝被铺",
      ja: "韓国布団・寝具専門店（イブルショップ）"
    },
    description: {
      ko: "세탁기 통세탁이 편하고 촉감이 뛰어난 한국 특유의 누빔 차렵이불, 시원한 여름 인견 이불, 극세사 담요 등을 판매하는 침구 전문 매장입니다.",
      en: "Specialty bedding stores famous for Korean 'Charyeop-ibul'—lightweight, machine-washable quilted comforters, cooling summer rayon blankets, and cloud-soft pillows.",
      zh: "销售可整张放入洗衣机水洗的韩式绗缝夏凉被（차렵이불）、冰丝空调被及防螨床品的寝具专卖店，深受外国游客青睐。",
      ja: "洗濯機で丸洗いできて肌触り抜群の韓国キルティング布団（チャリョプイブル）や、夏用の冷感イブル、枕などを販売する寝具専門店です。"
    },
    visitTips: {
      ko: [
        "한국 이불은 커버를 씌우지 않고 통째로 세탁기에 빨아 쓰는 일체형 누빔 이불이 많아 외국인들에게 인기가 높습니다",
        "비행기에 실어 가겠다고 말하면 부피를 1/4로 줄여주는 '진공 압축 포장'을 무료로 해줍니다",
        "광장시장이나 동대문 침구거리, 동네 브랜드 매장(이브자리, 알레르망 등)에서 쉽게 볼 수 있습니다"
      ],
      en: [
        "Korean comforters don't need separate duvet covers—you toss the whole quilted blanket into the washing machine!",
        "Tell the staff you're flying ('Bihaenggi') and they will vacuum-compress the blanket into a compact, flat brick for your suitcase",
        "Extremely popular souvenir item at Gwangjang Market and neighborhood bedding brands like Evezary or Allerman"
      ],
      zh: [
        "韩国被子大多采用无需套被套的一体式绗缝设计，可直接塞进洗衣机水洗，轻便又亲肤",
        "购买时只要告诉店员需要坐飞机带走，店家会免费用抽真空机将被子压缩成薄薄一小包",
        "广藏市场二楼及街头的Evezary、Allerman等品牌店均可买到"
      ],
      ja: [
        "韓国の布団（イブル）はカバー不要でそのまま洗濯機で丸洗いできるキルティング仕様が多く、日本でも大人気です",
        "飛行機で持ち帰ると伝えれば、掃除機でペタンコにする「圧縮パック包装」を無料でしてくれます",
        "広蔵市場や街中のブランド寝具店（イブジャリ、アレ르망など）で購入できます"
      ]
    },
    difficulty: "intermediate",
    tags: ["이불", "침구", "차렵이불", "쇼핑"]
  },
  {
    id: "shp_031",
    nameKorean: "아울렛 (현대/신세계/롯데 아울렛)",
    pronunciationRoman: "Aullet (Outlet)",
    category: "shopping",
    imageUrl: "images/shp_031.jpg",
    searchQuery: "현대시티아울렛 롯데아울렛 매장 간판 외관",
    spokenText: "아울렛, 프리미엄 아울렛",
    summary: {
      ko: "패션·스포츠 브랜드 의류를 상시 30~70% 할인하는 쇼핑몰",
      en: "Factory & Urban Fashion Outlet Mall",
      zh: "品牌折扣购物中心（奥特莱斯 Outlet）",
      ja: "アウトレットモール（ファッション・スポーツ割引館）"
    },
    description: {
      ko: "국내외 유명 패션, 아웃도어, 스포츠 브랜드의 이월 상품을 백화점 정가보다 30~70% 할인된 가격에 쇼핑할 수 있는 대형 도심형·교외형 아울렛 쇼핑몰입니다.",
      en: "Large shopping malls offering 30%–70% off domestic and international fashion, sportswear, and luxury brands year-round, complete with tax-free counters.",
      zh: "常年以3至7折优惠价格销售国内外知名时尚、运动及户外品牌商品的大型都市或郊区奥特莱斯购物中心。",
      ja: "国内外の人気ファッション、スポーツ、アウトドアブランドを常時30〜70％オフの割引価格でショッピングできる大型アウトレットモールです。"
    },
    visitTips: {
      ko: [
        "동대문(현대시티아울렛), 서울역(롯데아울렛), 가산디지털단지(마리오아울렛) 등 지하철역 바로 앞에 도심형 아울렛이 많습니다",
        "여권을 지참하면 외국인 부가세 즉시환급(Tax Refund) 혜택을 추가로 받을 수 있습니다",
        "지하 층이나 꼭대기 층에 쾌적한 대형 식당가(푸드코트)와 물품보관함이 잘 갖춰져 있습니다"
      ],
      en: [
        "You don't need to leave Seoul—urban outlets sit right at Dongdaemun, Seoul Station, and Gasan Digital Complex stations",
        "Bring your passport to claim additional Tax Refund discounts on top of the outlet sale prices",
        "Most outlets feature spacious food courts, cafes, and luggage lockers in the basement"
      ],
      zh: [
        "无需远赴郊区，首尔站、东大门、加山数码园区地铁口旁就有大型城市奥特莱斯",
        "结账时出示护照可在折扣价基础上叠加办理外国人退税（Tax Refund）",
        "商场地下层或顶层通常配有大型美食广场与行李寄存柜"
      ],
      ja: [
        "ソウル駅や東大門、加山デジタル団地など、地下鉄駅の目の前にある都市型アウトレットがアクセス抜群です",
        "パスポートを持参すれば、アウトレット割引価格からさらにタックスリファンド（免税）が受けられます",
        "館内には清潔な大型フードコートやコインロッカーも完備されています"
      ]
    },
    difficulty: "beginner",
    tags: ["아울렛", "할인쇼핑", "패션", "면세"]
  },
  {
    id: "shp_032",
    nameKorean: "지하상가 / 지하쇼핑센터 (고투몰 등)",
    pronunciationRoman: "Jiha-sangga / Jiha-syoping-senteo",
    category: "shopping",
    imageUrl: "images/shp_032.jpg",
    searchQuery: "강남 지하상가 고투몰 지하쇼핑센터 간판",
    spokenText: "지하상가, 지하쇼핑센터",
    summary: {
      ko: "지하철역과 연결된 가성비 K-패션 보세 의류·액세서리 거리",
      en: "Underground Shopping Mall (Subway Fashion Arcade)",
      zh: "地铁地下商业街（平价韩装购物中心）",
      ja: "地下商店街・地下ショッピングモール（GOTOMALLなど）"
    },
    description: {
      ko: "고속터미널(고투몰), 강남역, 영등포역, 부평역 등의 지하 통로를 따라 수백 개의 옷가게, 신발, 폰케이스, 액세서리 매장이 끝없이 이어진 가성비 쇼핑 성지입니다.",
      en: "Bustling underground shopping arcades connected directly to subway stations (like Express Bus Terminal Goto Mall or Gangnam), packed with trendy clothes starting at 10,000 KRW.",
      zh: "与高速巴士客运站（Goto Mall）、江南站、富平站等地铁通道相连，绵延数百家平价韩系女装、鞋包与配饰小店的地下购物天堂。",
      ja: "高速ターミナル（GOTOMALL）や江南駅、永登浦駅などの地下通路に沿って数百軒のプチプラ服、靴、アクセサリー店が並ぶ韓国ショッピングの聖地です。"
    },
    visitTips: {
      ko: [
        "만 원짜리(10,000원) 특가 티셔츠·니트 등 현금 결제 시에만 할인되는 상품이 많으니 현금을 준비하세요",
        "할인 특가 의류는 탈의실 피팅이나 교환·환불이 안 되는 경우가 많으므로 구매 전 꼼꼼히 확인하세요",
        "비 오는 날이나 한여름·한겨울에 날씨 걱정 없이 쾌적하게 쇼핑하기에 최고입니다"
      ],
      en: [
        "Bring cash (10,000 KRW bills)—many 10,000 KRW bargain racks are cash-only or charge 10% extra for cards",
        "Note that budget 지하상가 stalls usually do not have fitting rooms and do not allow returns on sale items",
        "Perfect all-weather shopping spot on rainy, freezing, or scorching hot days!"
      ],
      zh: [
        "许多标价10,000韩元的特价美衣仅限现金购买（刷卡可能加收10%手续费），建议备好现金",
        "地下街平价小店大多没有试衣间，且特价商品不支持退换，购买前请仔细检查尺码",
        "无论刮风下雨还是酷暑严寒，在地下街都能舒适逛上一整天"
      ],
      ja: [
        "10,000ウォン均一のセール服などは「現金払いのみ（カードは＋10％）」の店舗が多いため現金を用意しましょう",
        "試着室がなく、セール品の返品・交換は不可の店が多いためサイズ感をよく確認して購入してください",
        "雨の日や真夏・真冬でも天候を気にせず快適にショッピングが楽しめます"
      ]
    },
    difficulty: "beginner",
    tags: ["지하상가", "고투몰", "보세옷", "가성비쇼핑"]
  },
  {
    id: "shp_033",
    nameKorean: "택배무인함 (안심택배함)",
    pronunciationRoman: "Taekbae-muinham (Ansim-taekbaeham)",
    category: "shopping",
    imageUrl: "images/shp_033.jpg",
    searchQuery: "여성안심택배함 무인택배함 보관함 외관",
    spokenText: "택배무인함, 안심택배함",
    summary: {
      ko: "비밀번호로 24시간 안전하게 택배를 수령·발송하는 무인 보관함",
      en: "24/7 Unmanned Parcel Delivery Locker (Ansim Taekbae)",
      zh: "24小时无人自助快递柜（安心快递箱）",
      ja: "無人宅配ボックス（安心宅配ロッカー）"
    },
    description: {
      ko: "주민센터, 지하철역, 원룸 밀집 지역에 설치된 공공·민간 무인 택배 보관함으로, 낯선 택배기사와 대면하지 않고 휴대폰 인증번호로 안전하게 택배를 찾을 수 있습니다.",
      en: "Automated parcel lockers installed at community centers and subway stations allowing residents to receive online shopping packages safely via SMS passcode 24/7.",
      zh: "设置在社区中心、地铁站及单身公寓密集区的智能快递柜，无需透露门牌号或面对陌生快递员，凭手机验证码即可24小时安全取件。",
      ja: "住民センターや駅、ワンルーム街に設置された無人宅配ロッカー。対面せずにスマホに届く暗証番号で24時間安全に荷物を受け取れます。"
    },
    visitTips: {
      ko: [
        "지하철역 물품보관함(T-Locker)과 비슷하게 생겼지만, '안심택배함'은 여행용 캐리어 보관이 아니라 온라인 택배 수령 전용입니다",
        "택배가 도착하면 카카오톡이나 문자메시지로 보관함 번호와 4~6자리 비밀번호가 전송됩니다",
        "도착 후 48시간 이내에 찾아가면 무료이며, 초과 시 소액의 연체료가 부과됩니다"
      ],
      en: [
        "Don't confuse '안심택배함' (Parcel Delivery Locker) with '물품보관함' (Luggage Storage Locker)—this one is for courier deliveries!",
        "When your courier drops off the package, you receive an SMS/KakaoTalk with the locker number and PIN code",
        "Free for the first 48 hours after delivery"
      ],
      zh: [
        "请注意区分：“안심택배함”是收快递专用的智能柜，而非存放旅游行李箱的“물품보관함（寄存柜）”",
        "快递员投递后，收件人手机会收到包含柜号与取件密码的短信通知",
        "包裹送达后48小时内免费保管，超时会收取少量滞纳金"
      ],
      ja: [
        "駅のコインロッカー（물품보관함）と似ていますが、「안심택배함」はスーツケース預かりではなくネット通販の宅配受取専用です",
        "荷物が届くとSMSやカカオトークにボックス番号と暗証番号が通知されます",
        "到着後48時間以内は無料で利用できます"
      ]
    },
    difficulty: "intermediate",
    tags: ["무인택배함", "안심택배", "택배", "생활편의"]
  },
  {
    id: "shp_034",
    nameKorean: "전기차 충전소 / 주유소 (셀프주유소)",
    pronunciationRoman: "Jeongicha Chungjeonso / Juyuso",
    category: "shopping",
    imageUrl: "images/shp_034.jpg",
    searchQuery: "전기차 충전소 셀프주유소 간판 외관",
    spokenText: "전기차 충전소, 셀프주유소",
    summary: {
      ko: "렌터카 여행 시 급속 전기차 충전 및 셀프 주유 스테이션",
      en: "EV Charging Station & Self-Service Gas Station",
      zh: "电动汽车充电站与自助加油站",
      ja: "EV（電気自動車）充電ステーション＆セルフガソリンスタンド"
    },
    description: {
      ko: "제주도나 지방 렌터카 여행 시 필수인 초급속·완속 전기차 충전소(EV) 표지판과, 휘발유·경유를 직접 주유하는 셀프주유소 간판입니다.",
      en: "Essential road signs for rental car travelers in Jeju or across Korea, marking fast EV charging stations and self-service petrol/diesel stations.",
      zh: "在济州岛或韩国自驾游时必看的快充电动汽车充电站（EV）标识，以及自助式汽油、柴油加油站招牌。",
      ja: "済州島や地方でのレンタカー旅行に欠かせないEV急速充電ステーションの標識と、セルフ式のガソリンスタンド（주유소）の看板です。"
    },
    visitTips: {
      ko: [
        "주유소에서 '휘발유'는 가솔린(노란색 주유건), '경유'는 디젤(초록/파란색 주유건)이므로 혼유 사고에 절대 주의하세요",
        "전기차 충전 구역에 일반 내연기관차를 주차하거나 충전 후 장시간 방치하면 과태료(10만 원)가 부과됩니다",
        "렌터카 대여 시 차량 내부에 비치된 전용 충전 카드를 충전기에 태그하면 편리하고 저렴합니다"
      ],
      en: [
        "At gas stations: '휘발유' (Hwibalyu) = Gasoline, '경유' (Gyeongyu) = Diesel—always double-check your rental car's fuel type!",
        "Never park a regular car in a green-painted '전기차 충전구역' (EV Charging Only) spot, as it carries a 100,000 KRW fine",
        "Rental EVs in Jeju usually include an EV membership card inside the car for easy tap-to-charge"
      ],
      zh: [
        "加油时请严格区分：“휘발유”是汽油（通常为黄色油枪），“경유”是柴油（绿/蓝色油枪），切勿加错油",
        "地面涂成绿色的“전기차 충전구역（电动车充电车位）”严禁燃油车停放，违者罚款10万韩元",
        "在济州岛租电动车时，车内通常配有专用充电卡，刷卡即可启动快充"
      ],
      ja: [
        "給油時は「휘발유（ガソリン）」と「경유（軽油・ディーゼル）」を絶対に間違えないようレンタカーの油種を確認してください",
        "緑色に塗られた「전기차 충전구역（EV充電専用区画）」への一般車の駐車は10万ウォンの過料対象となります",
        "EVレンタカーには車内に充電用カードが備え付けられていることが多いです"
      ]
    },
    difficulty: "intermediate",
    tags: ["전기차충전소", "주유소", "렌터카", "제주여행"]
  },
  {
    id: "shp_035",
    nameKorean: "재활용 정거장 / 분리수거장",
    pronunciationRoman: "Jaehwalyong Jeonggeojang / Bullisugeojang",
    category: "shopping",
    imageUrl: "images/shp_035.jpg",
    searchQuery: "분리수거장 재활용 정거장 안내판 외관",
    spokenText: "재활용 정거장, 분리수거장",
    summary: {
      ko: "플라스틱·캔·투명페트병·종량제 쓰레기 배출 구역 표지",
      en: "Recycling & Waste Sorting Station Sign",
      zh: "垃圾分类回收站（再生资源回收处）",
      ja: "リサイクルステーション・ゴミ分別回収場"
    },
    description: {
      ko: "에어비앤비 숙소, 원룸, 아파트 단지 등에서 플라스틱, 캔, 유리병, 종이, 투명 페트병과 일반·음식물 쓰레기를 엄격하게 구분해 버리는 분리배출 구역입니다.",
      en: "Designated waste sorting stations at Airbnbs, apartments, and streets where plastics, cans, clear PET bottles, food waste, and general trash must be separated.",
      zh: "设在民宿、公寓及街区的垃圾分类投放点，需将塑料、金属罐、透明PET瓶、厨余垃圾与普通垃圾严格分类丢弃。",
      ja: "Airbnbの宿やマンション、路地に設置されているゴミ分別回収場。プラスチック、缶、透明ペットボトル、生ゴミ、一般ゴミを細かく分けて捨てます。"
    },
    visitTips: {
      ko: [
        "한국에서는 일반 쓰레기와 음식물 쓰레기를 반드시 마트·편의점에서 파는 '종량제 봉투'에 담아 버려야 합니다",
        "생수·음료수 투명 페트병은 라벨 비닐을 떼어내고 찌그러뜨려 전용 마대에 따로 버립니다",
        "무단 투기 시 CCTV 단속으로 과태료가 부과되므로 숙소 호스트의 배출 안내를 꼭 확인하세요"
      ],
      en: [
        "In Korea, general trash and food waste MUST be placed in official district-specific paid bags ('Jongnyangje Bongtu') sold at convenience stores",
        "Peel the plastic label off clear water/soda PET bottles, crush them, and put them in the clear PET bin",
        "Illegal dumping is monitored by CCTV—always check your Airbnb or guesthouse host's sorting rules"
      ],
      zh: [
        "在韩国丢弃普通垃圾与厨余垃圾，必须使用在便利店购买的本区专用“计量垃圾袋（종량제 봉투）”",
        "透明矿泉水瓶需撕掉塑料标签、踩扁后单独投入“투명페트병（透明PET瓶）”回收袋",
        "回收点大多装有监控，违规乱扔垃圾会被罚款，请务必遵守房东的分类指南"
      ],
      ja: [
        "韓国では一般ゴミと生ゴミは、コンビニ等で買える自治体指定の有料袋「従量制（チョンニャンジェ）袋」に入れて捨てる決まりです",
        "透明なペットボトルはラベルを剥がし、潰してから専用の回収ネットへ分別します",
        "不法投棄は防犯カメラで厳しく管理されているため、ゲストハウスやAirbnbの案内を必ず確認しましょう"
      ]
    },
    difficulty: "intermediate",
    tags: ["분리수거", "재활용", "종량제봉투", "생활규칙"]
  },

  // ==========================================
  // 4. 놀거리 / 여가 / 문화 (12개: lei_024 ~ lei_035)
  // ==========================================
  {
    id: "lei_024",
    nameKorean: "스터디카페 (24시 무인 스터디카페)",
    pronunciationRoman: "Seuteodi-kape",
    category: "leisure",
    imageUrl: "images/lei_024.jpg",
    searchQuery: "작심 초심 24시 스터디카페 매장 간판 외관",
    spokenText: "스터디카페, 이십사시 무인 스터디카페",
    summary: {
      ko: "키오스크로 시간권을 결제해 집중 공부·노트북 작업하는 공간",
      en: "24/7 Quiet Study & Co-working Cafe",
      zh: "24小时自助付费自习室咖啡厅",
      ja: "24時間無人スタディカフェ（集中自習＆作業空間）"
    },
    description: {
      ko: "음료를 파는 일반 카페와 달리, 입구 키오스크에서 2시간·4시간 등 좌석 이용권을 결제하면 조용한 독서실형 책상과 무료 커피·다과, 초고속 와이파이를 제공하는 학습 공간입니다.",
      en: "Unlike regular cafes, you pay for seat time (e.g., 2 or 4 hours) at an entrance kiosk to get a quiet desk, individual power outlets, fast Wi-Fi, and free unlimited coffee/tea.",
      zh: "不同于普通咖啡馆，需在门口自助机购买按小时计费的座位券（如2小时/4小时），入内即可享用安静书桌、独立插座、高速Wi-Fi及免费无限畅饮咖啡茶水。",
      ja: "一般的なカフェとは異なり、入口のキオスクで時間制（2時間・4時間など）の座席券を購入して入室する静かな自習・コワーキングスペース。フリードリンクや高速Wi-Fiが完備されています。"
    },
    visitTips: {
      ko: [
        "수다를 떠는 일반 카페가 아니라 도서관처럼 매우 조용한 공간이므로 대화는 휴게실(라운지)에서만 가능합니다",
        "노트북 타이핑이나 마우스 클릭 시에는 '노트북 존(카페 존)' 좌석을 선택해야 눈치가 보이지 않습니다",
        "퇴실할 때 키오스크에서 바코드나 전화번호로 '퇴실 처리'를 해야 문이 열리고 좌석이 반납됩니다"
      ],
      en: [
        "Note: This is a silent library-like space, not a social cafe! Whispering or chatting is only allowed in the break lounge",
        "If typing on a laptop, choose a seat in the designated 'Laptop / Cafe Zone' rather than the ultra-silent 'Focus Zone'",
        "Keep your printed QR/barcode ticket—you need to scan it to open the door when stepping out or checking out"
      ],
      zh: [
        "注意：这里是像图书馆一样极其安静的自习空间，不能像普通咖啡厅那样聊天！",
        "若需要使用笔记本电脑打字，选座时请选择“노트북존（电脑区/开放区）”而非绝对静音区",
        "请妥善保管打印出的二维码小票，进出自动门及离开退座时均需扫码"
      ],
      ja: [
        "おしゃべりをするカフェではなく図書館のように静かな空間のため、会話は休憩ラウンジでのみ可能です",
        "ノートPCでタイピング作業をする場合は「ノートブックゾーン（カフェゾーン）」の座席を選んでください",
        "発券されたQRコードはドアの開閉や退室処理（퇴실）に必要なので失くさないようにしましょう"
      ]
    },
    difficulty: "intermediate",
    tags: ["스터디카페", "24시", "노트북작업", "공부"]
  },
  {
    id: "lei_025",
    nameKorean: "독서실 (프리미엄 독서실)",
    pronunciationRoman: "Dokseosil",
    category: "leisure",
    imageUrl: "images/lei_025.jpg",
    searchQuery: "작심 토즈 프리미엄 독서실 간판 외관",
    spokenText: "독서실, 프리미엄 독서실",
    summary: {
      ko: "1인 지정석 칸막이 책상에서 시험·자격증을 준비하는 열공 공간",
      en: "Private Study Cubicle Center (Dokseosil)",
      zh: "韩式传统独立隔间自习室（读书室）",
      ja: "韓国式読書室（トクソシル・個別ブース自習室）"
    },
    description: {
      ko: "한국 드라마에 자주 등장하는 고유한 학습 문화 공간으로, 아늑한 조명의 1인용 칸막이 책상이나 1인실에서 수험생과 직장인들이 밤늦게까지 공부하는 유료 독서실입니다.",
      en: "A quintessential Korean study institution seen in K-dramas (like Reply 1988), offering partitioned individual desks with desk lamps for deep exam preparation.",
      zh: "韩剧（如《请回答1988》）中常见的韩国特色苦读场所，提供带护眼台灯的半封闭或全封闭单人隔间书桌。",
      ja: "韓国ドラマ（『応答せよ1988』など）によく登場する韓国独特の有料自習施設。パーティションで区切られた1人用デスクで受験生や社会人が集中して勉強します。"
    },
    visitTips: {
      ko: [
        "'독서실'은 책을 파는 서점(문고)이 아니라 돈을 내고 조용히 공부하는 유료 자습실입니다",
        "주로 1개월 단위로 등록하지만, '1일권(일일석)'을 판매하는 곳도 많습니다",
        "실내에서는 소리가 나지 않는 슬리퍼로 갈아 신고 이동합니다"
      ],
      en: [
        "Despite translating literally to 'Reading Room', a Dokseosil is NOT a bookstore or public library—it's a paid private study hall",
        "Most users register monthly, though many places also offer a 1-day pass ('Il-il-gwon')",
        "You usually change into quiet indoor slippers at the entrance locker before entering the study room"
      ],
      zh: [
        "虽然汉字写作“读书室”，但它既不是书店也不是免费图书馆，而是付费的私人自习中心",
        "主要按月包座，但许多门店也提供单日体验券（일일권）",
        "进入学习区前通常需在门口鞋柜换穿静音室内拖鞋"
      ],
      ja: [
        "「読書室（독서실）」は本屋や図書館ではなく、席料を払って勉強する有料の自習室です",
        "月極契約が基本ですが、「1日利用券（일일권）」で当日利用できる店舗も多くあります",
        "室内では足音が出ないよう備え付けのスリッパに履き替えて利用します"
      ]
    },
    difficulty: "intermediate",
    tags: ["독서실", "자습실", "한국문화", "공부"]
  },
  {
    id: "lei_026",
    nameKorean: "바버샵 / 이용원 (이발소)",
    pronunciationRoman: "Babeosyap / Iyongwon (Ibalso)",
    category: "leisure",
    imageUrl: "images/lei_026.jpg",
    searchQuery: "바버샵 이용원 남성 헤어샵 매장 간판 외관",
    spokenText: "바버샵, 이용원",
    summary: {
      ko: "삼색 회전등이 돌아가는 남성 전문 포마드 헤어 & 면도 살롱",
      en: "Men's Barber Shop & Traditional Barber (Iyongwon)",
      zh: "男士复古理发厅（Barber Shop）与传统理容院",
      ja: "バーバーショップ・理容院（男性専門床屋）"
    },
    description: {
      ko: "정통 포마드 헤어스타일과 페이드 컷, 습식 면도를 전문으로 하는 트렌디한 '바버샵'과 정겨운 옛날식 남성 이발소인 '이용원(이발관)' 간판입니다.",
      en: "Trendy modern 'Barber Shops' specializing in men's fade cuts, pomade styling, and hot-towel straight-razor shaves, alongside classic neighborhood barbers ('Iyongwon').",
      zh: "专做男士渐变剪发（Fade Cut）、油头造型与热毛巾修面的时尚“바버샵（Barber Shop）”，以及充满怀旧气息的传统老式理发店“이용원”。",
      ja: "フェードカットやポマードスタイリング、蒸しタオルシェービングを専門とするおしゃれな「バーバーショップ」や、昔ながらの床屋「理容院（이용원）」の看板です。"
    },
    visitTips: {
      ko: [
        "남녀 모두 가는 '미용실(헤어샵)'과 달리 '바버샵'이나 '이용원'은 남성 커트와 면도 전용 매장입니다",
        "트렌디한 바버샵은 100% 사전 예약제로 운영되는 곳이 많으니 네이버 예약으로 먼저 시간을 잡으세요",
        "원하는 스타일 사진을 스마트폰으로 보여주면 언어 장벽 없이 정확한 시술을 받을 수 있습니다"
      ],
      en: [
        "While 'Miyongsil' (미용실) serves all genders, 'Babeosyap' (바버샵) and 'Iyongwon' (이용원) specialize strictly in men's grooming and shaving",
        "Modern barbershops usually require reservations via Naver Booking or Instagram DM",
        "Show reference photos of your preferred fade height and top length on your phone"
      ],
      zh: [
        "不同于男女皆宜的“미용실（美容室）”，“바버샵”与“이용원”是专为男士提供理发与修面服务的场所",
        "年轻时尚的Barber Shop大多采取预约制，建议提前在Naver上预约时段",
        "直接用手机向理发师展示想要的效果照片，沟通最准确"
      ],
      ja: [
        "男女兼用の「美容室（미용실）」とは異なり、「バーバーショップ」や「理容院（이용원）」は男性のカットと顔剃り専門です",
        "人気のバーバーショップは予約制が多いため、事前予約がおすすめです",
        "なりたいヘアスタイルの写真をスマホで見せると言葉の壁なくスムーズに伝わります"
      ]
    },
    difficulty: "beginner",
    tags: ["바버샵", "이용원", "이발소", "남성헤어"]
  },
  {
    id: "lei_027",
    nameKorean: "마사지 / 체형관리 (에스테틱)",
    pronunciationRoman: "Masaji / Chehyeong-gwalli (Eseutetik)",
    category: "leisure",
    imageUrl: "images/lei_027.jpg",
    searchQuery: "더풋샵 타이마사지 에스테틱 피부관리 매장 간판 외관",
    spokenText: "마사지, 체형관리 에스테틱",
    summary: {
      ko: "여행 피로를 풀어주는 족욕·발 마사지 & K-뷰티 경락 에스테틱",
      en: "Foot & Body Massage Spa / K-Beauty Aesthetic Salon",
      zh: "足疗全身按摩SPA与韩式小颜经络美容院",
      ja: "足つぼ・全身マッサージ＆韓国小顔コルギ・エステサロン"
    },
    description: {
      ko: "하루에 2만 보씩 걷는 한국 여행의 다리 피로를 풀어주는 아로마·발 마사지샵(더풋샵 등)과, 한국 특유의 얼굴 윤곽 관리(골기/경락) 및 피부 보습을 제공하는 에스테틱 살롱입니다.",
      en: "Relaxing foot and aroma massage spas (like The Foot Shop) to soothe tired legs after walking 20,000 steps in Seoul, plus K-beauty facial contouring ('Kyung-rak' / 'Golgi') salons.",
      zh: "缓解在首尔日行两万步双腿酸痛的足疗SPA店（如The Foot Shop），以及提供韩式特色小颜骨气（골기/경락）护理与皮肤管理的美容沙龙。",
      ja: "韓国旅行で歩き疲れた足を癒やす足つぼ・アロママッサージ店や、韓国ならではの小顔コルギ（骨気）・経絡リンパケアが受けられるエステサロンです。"
    },
    visitTips: {
      ko: [
        "관광객에게 친숙한 프랜차이즈 발 마사지샵(더풋샵, 구동명쾌유마사지, 약손명가 등)이나 건전 마사지샵을 이용하면 안전하고 쾌적합니다",
        "커플이나 친구와 함께 받을 수 있는 2인실(커플룸)이 잘 갖춰져 있습니다",
        "강도를 조절하고 싶을 때 '살살 해주세요(부드럽게)' 또는 '조금 더 세게 해주세요'라고 말해보세요"
      ],
      en: [
        "Look for reputable chains like 'The Foot Shop' (더풋샵), 'Yakson Myungga' (약손명가), or brightness-lit family spa signs",
        "Most shops offer warm herbal foot baths followed by 60-minute foot or full-body care in cozy couple/friend rooms",
        "Useful phrase: Say 'Sal-sal hae-ju-se-yo' for softer pressure, or 'Se-ge hae-ju-se-yo' for stronger pressure"
      ],
      zh: [
        "推荐选择明亮正规的连锁品牌（如더풋샵 The Foot Shop、약손명가 药手名家等），环境舒适且价格透明",
        "大多提供草本足浴加60分钟足底或全身按摩，设有适合朋友、情侣同享的双人间",
        "实用韩语：觉得太痛可说“살살 해주세요（请轻一点）”，想要用力可说“세게 해주세요（请重一点）”"
      ],
      ja: [
        "「더풋샵（ザ・フットショップ）」や「약손명가（薬手名家）」などの明るい有名チェーン店を選ぶと明朗会計で安心です",
        "温かい足湯のあとに足つぼや全身ケアを受けられ、友達やカップルで入れるペアルームも充実しています",
        "強さの調整は「サルサル ヘジュセヨ（弱めにお願いします）」「セゲ ヘジュセヨ（強めにお願いします）」と伝えましょう"
      ]
    },
    difficulty: "beginner",
    tags: ["마사지", "에스테틱", "발마사지", "힐링"]
  },
  {
    id: "lei_028",
    nameKorean: "타로 / 사주카페 (철학관)",
    pronunciationRoman: "Taro / Saju-kape (Cheolhakgwan)",
    category: "leisure",
    imageUrl: "images/lei_028.jpg",
    searchQuery: "홍대 사주카페 타로카페 철학관 간판 외관",
    spokenText: "타로, 사주카페",
    summary: {
      ko: "생년월일시(사주팔자)로 동양 운세를 보거나 타로점을 보는 카페",
      en: "Korean Fortune-Telling (Saju) & Tarot Cafe",
      zh: "韩式四柱八字算命与塔罗牌占卜咖啡厅",
      ja: "韓国四柱推命（サジュ）・タロット占いカフェ"
    },
    description: {
      ko: "홍대, 강남, 대학로 거리에서 흔히 볼 수 있는 한국 젊은 층의 인기 코스로, 태어난 연·월·일·시를 바탕으로 동양 명리학 운세(사주)나 연애·진로 타로 카드를 봐주는 곳입니다.",
      en: "A hugely popular hangout trend in Hongdae and Gangnam where masters read your 'Saju' (Korean Four Pillars of Destiny based on birth date/time) or Tarot cards.",
      zh: "弘大、江南街头极具人气的特色体验，根据出生年月日时推算东方传统命理“四柱（사주）”或进行恋爱、事业塔罗牌占卜。",
      ja: "弘大（ホンデ）や江南の街中で若者に大人気のスポット。生年月日と生まれた時間から東洋占星術の「四柱推命（サジュ）」やタロットカードで恋愛運・仕事運を占ってもらえます。"
    },
    visitTips: {
      ko: [
        "'사주(四柱)'를 정확히 보려면 본인이 태어난 양력 생년월일과 태어난 시각(몇 시 몇 분)을 미리 알고 가야 합니다",
        "홍대나 명동의 유명 사주·타로카페에는 영어·일본어·중국어가 가능한 상담사나 통역 안내가 있는 곳도 많습니다",
        "질문 1개당 5,000~10,000원, 종합 사주는 20,000~30,000원 선이며 현금 결제를 선호하는 곳이 많습니다"
      ],
      en: [
        "To get a 'Saju' reading, know your exact birth year, month, day, and hour of birth!",
        "Many shops in Hongdae and Myeongdong display 'English / Japanese / Chinese Available' signs on their windows",
        "Tarot costs ~5,000–10,000 KRW per topic, and full Saju readings cost ~20,000–30,000 KRW (cash or transfer preferred)"
      ],
      zh: [
        "想要体验韩国“四柱（사주）”算命，请提前准备好自己的公历出生年、月、日以及具体出生时辰",
        "弘大与明洞的许多占卜咖啡店提供中文、英文或日文服务，可留意门口标识",
        "塔罗牌单项问题约5000~10000韩元，综合四柱解析约2~3万韩元，建议准备现金"
      ],
      ja: [
        "「サジュ（四柱推命）」を見てもらうには、自分の生年月日と「生まれた時間」を事前に確認していく必要があります",
        "弘大や明洞の店舗には「日本語可能」と書かれた外国人歓迎のお店も多くあります",
        "タロットは1テーマ5,000〜10,000ウォン、総合四柱は20,000〜30,000ウォン程度が相場で、現金払いがスムーズです"
      ]
    },
    difficulty: "intermediate",
    tags: ["사주카페", "타로", "운세", "홍대놀거리"]
  },
  {
    id: "lei_029",
    nameKorean: "고양이카페 / 애견카페",
    pronunciationRoman: "Goyangi-kape / Aegyeon-kape",
    category: "leisure",
    imageUrl: "images/lei_029.jpg",
    searchQuery: "고양이카페 애견카페 매장 간판 외관",
    spokenText: "고양이카페, 애견카페",
    summary: {
      ko: "음료를 마시며 귀여운 고양이·강아지와 교감하는 힐링 카페",
      en: "Cat Cafe & Dog Petting Lounge Cafe",
      zh: "猫咪咖啡厅与萌宠狗狗互动咖啡馆",
      ja: "猫カフェ・ドッグカフェ（動物ふれあいカフェ）"
    },
    description: {
      ko: "입장료(음료 1잔 포함)를 내고 들어가 수십 마리의 귀여운 반려묘나 반려견들과 함께 놀아주거나 간식을 주며 시간을 보내는 동물 교감 테마 카페입니다.",
      en: "Cozy animal theme cafes where an admission fee (usually including one drink) lets you relax and play with dozens of friendly resident cats or dogs.",
      zh: "支付包含一杯饮品的门票后，即可在温馨宽敞的空间里与数十只可爱的猫咪或狗狗互动、喂食的治愈系宠物主题咖啡厅。",
      ja: "ワンドリンク付きの入場料を払って入店し、たくさんの人懐っこい猫ちゃんやワンちゃんと触れ合ったりおやつをあげたりして癒やされる動物カフェです。"
    },
    visitTips: {
      ko: [
        "입장 전 신발을 실내화로 갈아 신고, 반드시 비치된 손 소독제로 손을 깨끗이 소독해야 합니다",
        "잠자고 있는 동물을 억지로 깨우거나 안아 올리지 말고, 카메라 플래시(Flash)는 꼭 꺼주세요",
        "매장에서 판매하는 전용 간식(약 2,000~3,000원)을 사서 들면 동물들이 인기 스타처럼 몰려듭니다"
      ],
      en: [
        "Sanitize your hands at the entrance and change into the provided indoor slippers before entering",
        "Never wake sleeping animals, force-hug them, or use camera flash when taking photos",
        "Buy a small cup of pet treats (~3,000 KRW) at the counter to instantly become the most popular person in the room!"
      ],
      zh: [
        "入场前需换穿室内拖鞋，并务必使用消毒液清洁双手",
        "请勿强行抱起正在睡觉的小动物，拍照时请务必关闭手机闪光灯",
        "在吧台买一小盒专用宠物零食（约2000~3000韩元），猫狗们就会热情地围过来"
      ],
      ja: [
        "入店時はスリッパに履き替え、備え付けの消毒液で必ず手指の消毒を行います",
        "寝ている動物を無理に起こしたり抱き上げたりせず、写真撮影時はフラッシュをオフにしてください",
        "カウンターで専用おやつ（2,000〜3,000ウォン）を買うと、たくさんの動物たちが集まってきて大人気になれます"
      ]
    },
    difficulty: "beginner",
    tags: ["고양이카페", "애견카페", "반려동물", "이색카페"]
  },
  {
    id: "lei_030",
    nameKorean: "공방 / 원데이클래스 (향수·반지·도자기)",
    pronunciationRoman: "Gongbang / Wondei-keullaeseu",
    category: "leisure",
    imageUrl: "images/lei_030.jpg",
    searchQuery: "향수공방 반지대학 원데이클래스 매장 간판 외관",
    spokenText: "공방, 원데이클래스",
    summary: {
      ko: "나만의 향수·은반지·도자기를 직접 만드는 체험형 공방",
      en: "Craft Studio & One-Day DIY Workshop (Perfume / Ring)",
      zh: "手作工坊与一日体验课（定制香水/银戒/陶艺）",
      ja: "工房・ワンデイクラス（香水・ペアリング手作り体験）"
    },
    description: {
      ko: "성수동, 연남동, 북촌, 홍대 등에서 큰 인기를 끌고 있는 체험 공간으로, 1~2시간 동안 전문가의 안내에 따라 세상에 하나뿐인 커스텀 향수, 우정·커플 은반지, 자개 공예품을 직접 만듭니다.",
      en: "Trendy artisan studios in Seongsu, Yeonnam, and Hongdae where you can craft your own custom signature perfume, sterling silver ring ('Banji Cafe'), or mother-of-pearl keepsake in 1–2 hours.",
      zh: "遍布圣水洞、延南洞与北村的人气手作工作室，可在1~2小时内由老师指导亲手调配专属香水、打造纯银情侣戒或制作传统螺钿工艺品。",
      ja: "聖水（ソンス）や延南洞、弘大で大人気の体験型アトリエ。1〜2時間で自分だけのオリジナル香水やシルバーリング（指輪カフェ）、韓国伝統の螺鈿（らでん）細工などを手作りできます。"
    },
    visitTips: {
      ko: [
        "향수 공방이나 반지 공방(반지대학 등)은 완성품을 당일 바로 가져갈 수 있어 여행 기념품으로 최고입니다",
        "도자기 공방은 가마에서 굽는 시간이 필요해 해외 배송 여부를 미리 확인해야 합니다",
        "워크인(당일 방문)보다 네이버 예약이나 클룩(Klook) 등으로 사전 예약 후 방문하는 것이 좋습니다"
      ],
      en: [
        "Perfume studios and silver ring workshops let you take your finished creation home the very same day!",
        "Pottery classes require kiln firing (2–3 weeks), so choose perfume, rings, or Korean mother-of-pearl ('Jagae') crafts for short trips",
        "Book a time slot in advance via Instagram, Naver, or Klook/Creatrip"
      ],
      zh: [
        "调香工坊与银戒工坊（如반지대학戒指大学）做好后当天即可带走成品，是最具意义的旅行纪念品",
        "陶艺课通常需要烧制2~3周，短期游客更推荐选择香水、银饰或韩式螺钿（자개）手作",
        "大多采取预约制，建议提前通过线上平台或Instagram预约时段"
      ],
      ja: [
        "香水工房やリング工房（パンジ大学など）は、作った作品をその日のうちに持ち帰れるため旅行の思い出に最適です",
        "陶芸体験は焼き上がりに数週間かかるため、短期旅行なら香水やシルバーリング、螺鈿（チャゲ）工芸がおすすめです",
        "事前予約制のスタジオが多いので、予約サイトやSNSから予約して訪問しましょう"
      ]
    },
    difficulty: "intermediate",
    tags: ["공방", "원데이클래스", "향수공방", "반지카페"]
  },
  {
    id: "lei_031",
    nameKorean: "클라이밍 / 실내암장 (볼더링)",
    pronunciationRoman: "Keullaiming / Sillae-amjang",
    category: "leisure",
    imageUrl: "images/lei_031.jpg",
    searchQuery: "더클라임 피커스 실내 클라이밍장 간판 외관",
    spokenText: "클라이밍, 실내암장",
    summary: {
      ko: "알록달록한 홀드를 잡고 벽을 오르는 도심 실내 볼더링 센터",
      en: "Indoor Bouldering & Rock Climbing Gym",
      zh: "室内攀岩馆与抱石运动中心（Bouldering）",
      ja: "クライミングジム・室内ボルダリングセンター"
    },
    description: {
      ko: "최근 한국 2030 세대 사이에서 가장 핫한 실내 스포츠로, 로프 없이 두꺼운 안전 매트 위에서 색깔별 난이도로 표시된 인공 암벽(볼더링)을 오르는 클라이밍 짐입니다.",
      en: "One of Korea's hottest young fitness trends (like 'The Climb' or 'Peakers')—spacious indoor bouldering gyms with color-coded routes and phone tripods provided everywhere.",
      zh: "当下韩国年轻人中最火爆的室内运动场所（如The Climb），无需绳索，在厚重安全垫上方挑战按彩虹颜色区分难度的室内抱石攀岩。",
      ja: "韓国の若者の間で大ブームとなっている室内ボルダリングジム（ザ・クライムなど）。ロープなしで分厚いマットの上、色分けされたホールドを登るアクティブスポットです。"
    },
    visitTips: {
      ko: [
        "'일일 이용권(Day Pass)'과 '암벽화 대여'가 모두 가능해 운동복만 챙겨가면 외국인 여행객도 바로 즐길 수 있습니다",
        "한국 암장은 무지개 순서(빨-주-노-초-파-남-보)로 난이도를 표시하는 곳이 많습니다",
        "자신의 등반 영상을 찍을 수 있도록 매장 곳곳에 스마트폰 삼각대 거치대가 무료로 비치되어 있습니다"
      ],
      en: [
        "Tourists can easily walk in and buy a '1-Day Pass + Climbing Shoe Rental' (~25,000 KRW total) with no membership needed!",
        "Many Korean gyms grade difficulty by rainbow colors (Red = easiest -> Orange -> Yellow -> Green -> Blue -> Purple)",
        "Free smartphone tripods are placed all around the mats so you can film your climbs!"
      ],
      zh: [
        "游客无需办理会员，直接在现场购买“单日票+攀岩鞋租赁（约2.5万韩元）”即可轻松入场体验",
        "韩国大多攀岩馆采用彩虹色系（红-橙-黄-绿-蓝-紫）代表从易到难的路线等级",
        "场馆内随处备有免费手机三脚架，方便独自或结伴拍摄攀岩打卡视频"
      ],
      ja: [
        "会員登録なしで「1日利用券（イルイルクォン）＋クライミングシューズレンタル」が利用でき、旅行者にも大人気です",
        "韓国のジムは虹の色の順番（赤→橙→黄→緑→青→紫）で難易度が分かれている場所が多いです",
        "自分の登る姿を撮影できるよう、フロア中にスマホ用三脚スタンドが無料で設置されています"
      ]
    },
    difficulty: "intermediate",
    tags: ["클라이밍", "볼더링", "더클라임", "실내스포츠"]
  },
  {
    id: "lei_032",
    nameKorean: "실내양궁장 / 스크린야구장",
    pronunciationRoman: "Sillae-yanggungjang / Seukeurin-yagujang",
    category: "leisure",
    imageUrl: "images/lei_032.jpg",
    searchQuery: "실내양궁장 스트라이크존 스크린야구장 매장 간판 외관",
    spokenText: "실내양궁장, 스크린야구장",
    summary: {
      ko: "양궁 강국 한국의 실내 양궁 체험 & 실제 타격 스크린야구장",
      en: "Indoor Archery Range & Screen Baseball Batting Cage",
      zh: "室内射箭馆与3D屏幕棒球击球场",
      ja: "室内アーチェリー場＆スクリーン野球場"
    },
    description: {
      ko: "올림픽 양궁 최강국인 한국에서 실제 리커브 활을 쏴볼 수 있는 실내양궁장과, 거대한 스크린에서 날아오는 실제 야구공을 배트로 타격하는 스크린야구장입니다.",
      en: "Experience Korea's national pride at an indoor archery cafe with real recurve bows and coaching, or hit real pitched baseballs into a giant 3D stadium simulator screen!",
      zh: "可以在射箭奥运强国亲手体验真实反曲弓射击的室内射箭馆，以及挥棒击打发球机投出的真实棒球、联动巨幕3D球场的屏幕棒球馆。",
      ja: "オリンピックアーチェリー最強国・韓国で本物の弓を撃てる室内アーチェリー場と、巨大スクリーンから飛び出すボールを実際にバットで打つスクリーン野球場です。"
    },
    visitTips: {
      ko: [
        "실내양궁장은 입문자에게 보호장비 착용과 자세를 5분간 친절히 강습해 주어 처음 해보는 사람도 10점 과녁을 맞힐 수 있습니다",
        "스크린야구장(스트라이크존, 리얼야구존 등)은 룸 안에서 치킨과 맥주를 시켜 먹으며 이닝별 시합을 즐길 수 있습니다",
        "안전을 위해 운동화를 착용하거나 매장에 비치된 실내 운동화를 빌려 신으세요"
      ],
      en: [
        "At indoor archery cafes, staff put arm guards on you and give a quick 5-minute lesson before you shoot 30 arrows",
        "Screen baseball rooms (like 'Strikezon') provide helmets, gloves, bats, and let you order fried chicken and beer right to your room!",
        "Free rental sneakers are usually available if you are wearing sandals or heels"
      ],
      zh: [
        "室内射箭馆会提供护臂护指并由教练进行5分钟新手教学，零基础也能轻松射中十环靶心",
        "屏幕棒球馆（如Strikezon）按独立包厢计费，可边喝啤酒吃炸鸡边与朋友进行九局棒球对决",
        "为了运动安全，穿拖鞋或高跟鞋的顾客可免费借用店内的运动鞋"
      ],
      ja: [
        "室内アーチェリー場では防具を着けてスタッフが5分ほど基本姿勢を教えてくれるので、初心者でも楽しく的に当てられます",
        "スクリーン野球場（ストライクゾーンなど）は個室でチキンやビールを注文しながら本格的なバッティング対戦が楽しめます",
        "サンダルやヒールで訪れた場合も、店内で無料のレンタル運動靴を借りられます"
      ]
    },
    difficulty: "intermediate",
    tags: ["실내양궁장", "스크린야구", "이색체험", "놀거리"]
  },
  {
    id: "lei_033",
    nameKorean: "롤러스케이트장 (롤러장)",
    pronunciationRoman: "Rolleo-seukeiteujang",
    category: "leisure",
    imageUrl: "images/lei_033.jpg",
    searchQuery: "롤러장 롤러스케이트장 매장 간판 외관",
    spokenText: "롤러스케이트장, 롤러장",
    summary: {
      ko: "네온 조명과 신나는 K-POP 음악 속 실내 롤러스케이트 트랙",
      en: "Retro Neon Indoor Roller Skating Rink",
      zh: "复古霓虹灯K-POP室内旱冰场（轮滑馆）",
      ja: "室内ローラースケート場（レトロネオン＆K-POPリンク）"
    },
    description: {
      ko: "화려한 미러볼과 네온사인 조명 아래 최신 K-POP과 8090 복고 댄스 음악을 들으며 신나게 트랙을 달리는 실내 레트로 롤러스케이트장입니다.",
      en: "Vibrant indoor roller rinks lit with neon signs and disco balls, blasting upbeat K-POP and retro hits while skaters glide around a smooth track.",
      zh: "在炫彩迪斯科球灯与霓虹灯牌下，伴随着动感K-POP与复古舞曲畅快滑行的室内复古轮滑场。",
      ja: "カラフルなミラーボールやネオンサインの下、最新のK-POPやレトロなダンスミュージックを聴きながら滑る室内ローラースケートリンクです。"
    },
    visitTips: {
      ko: [
        "입장료(약 12,000~15,000원)에 롤러스케이트화와 헬멧·무릎 보호대 대여료가 모두 포함되어 있습니다",
        "발목 위까지 올라오는 양말이 필요하며, 없을 경우 매표소에서 구매할 수 있습니다",
        "트랙 중앙이나 옆 매점에서 컵라면과 구슬아이스크림을 사 먹는 재미가 쏠쏠합니다"
      ],
      en: [
        "Admission (~12,000–15,000 KRW) includes rental quad roller skates, a helmet, and knee/wrist guards",
        "Bring crew-length socks to prevent blisters (socks are also sold at the counter for ~2,000 KRW)",
        "Snack bars inside serve cup ramen and Dippin' Dots ('Guseul Ice Cream') between skating sessions"
      ],
      zh: [
        "门票（约12000~15000韩元）通常已包含双排旱冰鞋、头盔及护膝护腕的全套租赁费用",
        "穿旱冰鞋需搭配长筒袜，若未携带可在前台购买",
        "滑累了可以在场内小卖部买一杯韩式泡面或彩虹珠珠冰淇淋补充能量"
      ],
      ja: [
        "入場料（約12,000〜15,000ウォン）にローラースケート靴とヘルメット・プロテクターのレンタル料が含まれています",
        "くるぶしより上の靴下が必要ですが、持っていない場合は受付でも購入できます",
        "リンク横のスナックコーナーで食べるカップラーメンや粒アイス（クスルアイスクリーム）も定番の楽しみです"
      ]
    },
    difficulty: "beginner",
    tags: ["롤러장", "롤러스케이트", "레트로", "실내액티비티"]
  },
  {
    id: "lei_034",
    nameKorean: "한복대여점 (전통한복 체험)",
    pronunciationRoman: "Hanbok-daeyeojeom",
    category: "leisure",
    imageUrl: "images/lei_034.jpg",
    searchQuery: "경복궁 한복대여점 한복남 한복소녀 매장 간판 외관",
    spokenText: "한복대여점, 전통한복 체험",
    summary: {
      ko: "고궁 무료입장 혜택! 전통·퓨전 한복 및 댕기머리 스타일링 대여점",
      en: "Traditional Korean Hanbok Rental & Hair Styling Shop",
      zh: "韩服租赁店（景福宫传统/改良韩服与编发造型）",
      ja: "韓服（ハンボク・チマチョゴリ）レンタル＆ヘアセット専門店"
    },
    description: {
      ko: "경복궁, 창덕궁, 북촌한옥마을, 전주한옥마을 주변에 밀집해 있으며, 아름다운 전통·테마 한복 대여부터 전통 댕기머리 장식, 손가방까지 풀세트로 코디해 주는 매장입니다.",
      en: "Clustered around Gyeongbokgung Palace, Bukchon, and Jeonju Hanok Village, these shops rent traditional and pastel fusion Hanbok outfits complete with braided hair styling and accessories.",
      zh: "密集分布在景福宫、北村韩屋村与全州韩屋村周边，提供传统及仙气改良韩服租赁、传统发饰编发、手提包及储物柜一站式服务的体验店。",
      ja: "景福宮や北村韓屋村、全州韓屋村の周辺に立ち並び、伝統韓服や華やかなテーマ韓服のレンタルから、韓国伝統の編み込みヘアセット、巾着バッグまでトータルコーディネートしてくれるお店です。"
    },
    visitTips: {
      ko: [
        "한복을 입으면 경복궁, 창덕궁, 덕수궁, 창경궁 등 서울의 주요 고궁 입장료가 100% 무료이며 매표소 줄을 서지 않고 바로 입장합니다!",
        "치마가 풍성하고 예쁘게 퍼지도록 안에 입는 '속치마(페티코트)'를 꼭 함께 대여하세요",
        "입고 갔던 평상복과 가방은 매장 내 무료 물품보관함에 안전하게 맡길 수 있습니다"
      ],
      en: [
        "Wearing a Hanbok grants you 100% FREE admission to Seoul's Royal Palaces (Gyeongbokgung, Changdeokgung, etc.) and lets you skip the ticket line!",
        "Be sure to add the hoop 'Sokchima' (petticoat underskirt) so the dress flares out gracefully in photos",
        "Free lockers are provided inside the shop to store your regular clothes and backpack while you stroll"
      ],
      zh: [
        "穿上韩服游览景福宫、昌德宫、德寿宫等首尔各大古宫可享受100%免门票优惠，且无需排队换票直接入场！",
        "建议一定要加穿蓬蓬内衬裙（속치마），拍出来的韩服裙摆会更加饱满飘逸",
        "换下的日常衣服与背包可免费寄存在店内的密码储物柜中"
      ],
      ja: [
        "韓服を着ていると、景福宮・昌徳宮・徳寿宮などの古宮の入場料が100％無料になり、チケット売り場に並ばずそのまま入場できます！",
        "チマ（スカート）がふんわり綺麗に広がるよう、パニエ（ソクチマ・속치마）を中に着用するのがおすすめです",
        "着替えた私服や荷物は店内の無料ロッカーに預けて手ぶらで散策できます"
      ]
    },
    difficulty: "beginner",
    tags: ["한복대여", "경복궁", "전통체험", "인생샷"]
  },
  {
    id: "lei_035",
    nameKorean: "모텔 / 부티크호텔 (숙박)",
    pronunciationRoman: "Motel / Butikeu-hotel (Sukbak)",
    category: "leisure",
    imageUrl: "images/lei_035.jpg",
    searchQuery: "부티크호텔 모텔 숙박 간판 외관",
    spokenText: "모텔, 부티크호텔 숙박",
    summary: {
      ko: "'숙박·대실' 표기가 있는 가성비 도심 숙소 & 부티크 호텔",
      en: "Urban Boutique Hotel & Motel ('Sukbak' / Lodging)",
      zh: "城市精品酒店与汽车旅馆（住宿/钟点房）",
      ja: "ブティックホテル・モーテル（宿泊・休憩表示）"
    },
    description: {
      ko: "간판에 '숙박(1박)'이나 '대실(낮 시간 단기 휴식)', 또는 온천 마크(♨)가 표시된 숙박업소로, 최근에는 대형 OTT TV와 고사양 게이밍 PC를 갖춘 깔끔한 부티크 호텔이 많습니다.",
      en: "Urban lodging buildings marked with '숙박' (Lodging) or a hot-spring symbol (♨)—modern Korean boutique motels often feature giant Netflix TVs, gaming PCs, and garment steamers at budget rates.",
      zh: "招牌上标有“숙박（住宿）”、“대실（钟点休息）”或温泉标志（♨）的住宿设施，如今许多已升级为配备超大屏OTT电视、双人高配电竞电脑与衣物护理机的时尚精品酒店。",
      ja: "看板に「숙박（宿泊）」や「대실（デイユース・休憩）」、温泉マーク（♨）がある宿泊施設。最近の韓国のブティックホテルは大型NetflixテレビやゲーミングPC、スタイラーを備えた清潔でコスパの良い宿が増えています。"
    },
    visitTips: {
      ko: [
        "간판이나 입구 전광판의 '숙박'은 1박 이상 자고 가는 것, '대실'은 낮에 3~5시간 동안 잠시 쉬어가는 요금을 뜻합니다",
        "야놀자(Yanolja)나 여기어때, 아고다 앱에서 내부 객실 사진과 평점을 미리 확인하고 예약하면 쾌적한 곳을 고를 수 있습니다",
        "2024년부터 환경 보호 법규로 인해 일회용 칫솔과 치약이 무료 제공되지 않으니 개인 세면도구를 챙기세요"
      ],
      en: [
        "Key terms on the entrance sign: '숙박' (Sukbak) = Overnight stay; '대실' (Daesil) = 3–5 hour daytime rest block",
        "Use apps like Agoda, Booking.com, or Yanolja to check guest reviews and interior photos before booking",
        "Note: Due to Korea's 2024 eco-law, hotels/motels no longer provide free disposable toothbrushes—bring your own or use the lobby vending machine"
      ],
      zh: [
        "门口灯牌术语：“숙박（宿泊）”代表过夜住宿，“대실（贷室）”代表白天3~5小时的钟点房休息",
        "预订前建议通过Agoda、携程或韩国本地App（Yanolja）查看真实房间照片与评分",
        "自2024年起韩国施行环保法规，所有酒店旅馆不再免费提供一次性牙刷牙膏，请自备洗漱用品"
      ],
      ja: [
        "入口の表示にある「숙박（宿泊）」は1泊、「대실（貸室）」は日中の3〜5時間のデイユース（休憩）を意味します",
        "予約サイト（Agodaやヤノルジャなど）で最新の客室写真と口コミを確認してから選ぶと綺麗なお部屋に泊まれます",
        "韓国の環境法規制により使い捨て歯ブラシ・歯磨き粉の無料提供が廃止されているため、持参するかロビーの自販機で購入してください"
      ]
    },
    difficulty: "intermediate",
    tags: ["숙박", "부티크호텔", "모텔", "여행숙소"]
  }
];

module.exports = { NEW_50_SIGNS_BATCH2 };
