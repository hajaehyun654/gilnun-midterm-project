/**
 * 50 New Unique Korean Signboards Dataset (51~100)
 * High-quality multilingual translations (KO, EN, zh, JA)
 */

const fs = require('fs');
const path = require('path');

const NEW_50_SIGNS = [
  // ==========================================
  // 1. 식당 / 카페 / 길거리 간식 (16개: res_019 ~ res_034)
  // ==========================================
  {
    id: "res_019",
    nameKorean: "떡볶이 전문점 (신전 / 죠스 / 청년다방)",
    pronunciationRoman: "Tteokbokki Jeonmunjeom",
    category: "restaurant",
    imageUrl: "images/res_019.jpg",
    searchQuery: "신전떡볶이 죠스떡볶이 매장 간판 외관",
    summary: {
      ko: "매콤달콤 떡볶이 & 튀김 전문점",
      en: "Spicy Rice Cake (Tteokbokki) & Fries Diner",
      zh: "韩式辣炒年糕与炸物专门店",
      ja: "甘辛トッポッキ＆天ぷら専門店"
    },
    description: {
      ko: "쫄깃한 떡과 매콤달콤한 고추장 양념, 바삭한 모둠 튀김과 순대를 세트로 즐기는 한국의 대표 분식 전문 브랜드입니다.",
      en: "A popular snack diner serving chewy rice cakes in spicy gochujang sauce along with crispy tempura and blood sausage.",
      zh: "主营软糯年糕、秘制辣酱、酥脆什锦炸物和米肠组合的韩国国民小吃连锁店。",
      ja: "もっちりしたトック（餅）に甘辛いコチュジャンソース、サクサクの天ぷらを楽しめる代表的な粉食店です。"
    },
    visitTips: {
      ko: [
        "맵기 단계를 보통맛부터 매운맛까지 선택할 수 있습니다",
        "바삭한 모둠 튀김을 떡볶이 국물에 푹 찍어 먹는 것이 정석입니다",
        "매운 음식을 잘 못 드신다면 모차렐라 치즈 토핑을 추가하세요"
      ],
      en: [
        "You can choose your spiciness level from mild to extra spicy",
        "Dip crispy fries and dumplings into the spicy sauce for the best flavor",
        "Add melted mozzarella cheese on top to soften the spiciness"
      ],
      zh: [
        "点餐时可自由选择从微辣到特辣的辣度等级",
        "把酥脆的炸物泡在浓郁年糕汤汁里食用是地道吃法",
        "不太能吃辣的朋友推荐额外加一份马苏里拉芝士配料"
      ],
      ja: [
        "辛さをマイルドから激辛まで選択できます",
        "揚げたての天ぷらをトッポッキのタレにつけて食べるのが定番です",
        "辛いのが苦手な方はモッツァレラチーズのトッピングがおすすめです"
      ]
    },
    difficulty: "beginner",
    tags: ["떡볶이", "튀김", "매운맛", "분식"]
  },
  {
    id: "res_020",
    nameKorean: "설렁탕 / 곰탕",
    pronunciationRoman: "Seolleongtang / Gomtang",
    category: "restaurant",
    imageUrl: "images/res_020.jpg",
    searchQuery: "신선설농탕 이남장 설렁탕 곰탕 매장 간판 외관",
    summary: {
      ko: "진한 사골 육수 소고기 뚝배기 탕",
      en: "Ox Bone Soup & Sliced Beef Broth",
      zh: "浓郁牛骨雪浓汤与牛肉汤饭",
      ja: "牛骨煮込みソルロンタン＆コムタン"
    },
    description: {
      ko: "소 뼈와 양지를 하루 종일 푹 고아낸 뽀얗고 깊은 국물에 밥과 소면, 부드러운 수육을 말아먹는 전통 한식 탕입니다.",
      en: "A comforting traditional soup simmered for hours from beef bones, served milky-white with sliced brisket, noodles, and rice.",
      zh: "将牛骨和牛肉长时间熬煮至奶白色的温润骨汤，搭配牛肉片、面条和米饭同食的传统养胃韩餐。",
      ja: "牛骨をじっくり煮込んだコクのある白濁スープに、素麺、ご飯、柔らかな牛肉を入れて食べる伝統的なスープ料理です。"
    },
    visitTips: {
      ko: [
        "기본 국물에는 간이 안 되어 있으므로 굵은 소금과 후추로 직접 간을 맞춥니다",
        "테이블의 깍두기 항아리에서 김치를 직접 썰어 국물과 함께 먹습니다"
      ],
      en: [
        "The broth is unsalted by default; season it with coarse salt and black pepper on your table",
        "Cut fresh radish kimchi (kkakdugi) from the jar and eat it with spoonfuls of soup"
      ],
      zh: [
        "原汤默认不加盐，需用桌上的粗盐和胡椒粉自行调味",
        "可从桌上的泡菜罐里取爽脆萝卜块切开，搭配汤饭一起品尝"
      ],
      ja: [
        "スープは塩分控えめで提供されるため、卓上の塩とコショウで好みの味に整えます",
        "卓上のかめに入ったカクテキ（大根キムチ）をハサミで切って一緒にいただきます"
      ]
    },
    difficulty: "beginner",
    tags: ["설렁탕", "곰탕", "사골", "깍두기"]
  },
  {
    id: "res_021",
    nameKorean: "샤브샤브 / 훠궈",
    pronunciationRoman: "Shabu-shabu / Huoguo",
    category: "restaurant",
    imageUrl: "images/res_021.jpg",
    searchQuery: "샤브샤브 채선당 샤브향 매장 간판 외관",
    summary: {
      ko: "소고기 & 채소 즉석 냄비 온육수 식당",
      en: "Hot Pot Sliced Beef & Fresh Vegetables",
      zh: "即涮肥牛鲜蔬火锅专门店",
      ja: "しゃぶしゃぶ・新鮮野菜鍋レストラン"
    },
    description: {
      ko: "맑은 채수나 얼큰한 육수에 얇게 썬 소고기와 신선한 채소를 살짝 익혀 특제 소스에 찍어 먹는 건강식 온식당입니다.",
      en: "A healthy dining spot where you gently cook thinly sliced beef and fresh greens in boiling broth and dip into savory sauces.",
      zh: "在清爽或微辣的高汤中轻涮薄切牛肉片和新鲜蔬菜，蘸取特制酱汁享用的健康火锅料理。",
      ja: "透き通っただし汁に薄切り牛肉と新鮮な野菜をくぐらせ、特製ポン酢やゴマだれにつけて食べる健康的なお鍋です。"
    },
    visitTips: {
      ko: [
        "고기와 채소를 다 먹은 후 칼국수 면과 계란 야채죽을 만들어 먹는 것이 필수 코스입니다",
        "칠리소스와 땅콩소스, 와사비 간장을 취향껏 조합해 드세요"
      ],
      en: [
        "Finish the meal by cooking knife-cut noodles and whipping up egg porridge in the remaining rich broth",
        "Mix sweet chili, peanut, and wasabi-soy sauces to find your favorite flavor"
      ],
      zh: [
        "吃完肉和蔬菜后，用浓郁底汤煮手擀面以及制作鸡蛋蔬菜粥是必经步骤",
        "可根据喜好搭配甜辣酱、芝麻酱或芥末酱油"
      ],
      ja: [
        "お肉と野菜を食べ終わったら、残ったスープでカルグクスと雑炊を作るのがお決まりです",
        "チリソースやごまだれ、わさび醤油をお好みで合わせて楽しんでください"
      ]
    },
    difficulty: "intermediate",
    tags: ["샤브샤브", "소고기", "칼국수", "야채죽"]
  },
  {
    id: "res_022",
    nameKorean: "가정식 백반 / 솥밥",
    pronunciationRoman: "Gajeongsik Baekban / Sotbap",
    category: "restaurant",
    imageUrl: "images/res_022.jpg",
    searchQuery: "가정식백반 솔솥 솥밥집 매장 간판 외관",
    summary: {
      ko: "정갈한 찌개 & 밑반찬 한국 가정식",
      en: "Korean Homestyle Meal & Cast Iron Rice",
      zh: "韩式家常定食与精美石锅饭",
      ja: "韓国家庭風定食（ペッパン）＆釜飯"
    },
    description: {
      ko: "갓 지은 따끈한 솥밥과 보글보글 끓는 된장찌개, 계절 나물과 생선구이 등 8가지 이상의 밑반찬이 한 상 가득 나오는 어머니 손맛 밥집입니다.",
      en: "Warm homemade meal featuring hot stone pot rice, soybean paste stew, seasonal greens, and grilled fish with an array of side dishes.",
      zh: "热气腾腾的现煮石锅饭配上大酱汤、时令小菜及煎鱼等丰富配菜的温馨韩国家常风味餐馆。",
      ja: "炊きたての温かい釜飯に香ばしいテンジャンチゲ、季節のナムルや焼き魚など多数の小鉢が並ぶお袋の味の定食屋です。"
    },
    visitTips: {
      ko: [
        "솥밥은 밥을 먼저 덜어내고 솥에 둥굴레 온수를 부어 누룽지 숭늉을 만들어 마십니다",
        "기본 밑반찬(김치, 나물 등)은 대부분 무료로 리필이 가능합니다"
      ],
      en: [
        "Scoop out the hot rice into a bowl, then pour hot tea into the pot to make savory scorched rice soup (sungnyung)",
        "Most vegetable and kimchi side dishes can be refilled for free upon request"
      ],
      zh: [
        "先把锅里的米饭盛到碗里，然后在石锅内倒入温茶，制作香脆的锅巴汤饮用",
        "大部分基础小菜（如泡菜、拌野菜等）吃完都可以免费加量"
      ],
      ja: [
        "まずご飯をお茶碗に取り分け、お釜に温かいお茶を注いでおこげ湯（スンニュン）を作ります",
        "キムチやナムルなどの基本おかずは無料でおかわりできる店が多いです"
      ]
    },
    difficulty: "beginner",
    tags: ["백반", "솥밥", "가정식", "밑반찬"]
  },
  {
    id: "res_023",
    nameKorean: "돈까스 전문점 (경양식 / 일식)",
    pronunciationRoman: "Donkkaseu Jeonmunjeom",
    category: "restaurant",
    imageUrl: "images/res_023.jpg",
    searchQuery: "남산돈까스 연돈 정돈 돈까스 매장 간판 외관",
    summary: {
      ko: "바삭한 프리미엄 수제 돈까스 전문점",
      en: "Crispy Pork Cutlet (Tonkatsu) Restaurant",
      zh: "酥脆手工炸猪排专门店",
      ja: "サクサク熟成とんかつ専門店"
    },
    description: {
      ko: "두툼하고 부드러운 돼지고기 안심/등심을 바삭하게 튀겨낸 일식 돈카츠와, 달콤한 데미글라스 소스를 듬뿍 얹은 한국식 옛날 왕돈까스를 파는 식당입니다.",
      en: "Serves both crispy thick Japanese-style pork tenderloin cutlets and nostalgic giant Korean cutlets smothered in brown sauce.",
      zh: "主打外酥里嫩的厚切日式炸猪排，以及淋满浓郁酱汁、分量超大的韩式老式王炸猪排。",
      ja: "肉厚で柔らかなヒレやロースをサクサクに揚げた本格とんかつや、特製ソースがたっぷりかかった昔ながらの王とんかつのお店です。"
    },
    visitTips: {
      ko: [
        "경양식 돈까스집에서는 식전에 따뜻한 크림수프와 모닝빵이 함께 나옵니다",
        "일식 돈까스는 소금과 와사비를 살짝 얹어 고기 본연의 풍미를 즐겨보세요"
      ],
      en: [
        "Classic Korean cutlet diners serve warm cream soup and bread rolls before the main dish",
        "Try dipping the Japanese cutlet lightly in truffle salt and wasabi for enhanced savory flavor"
      ],
      zh: [
        "韩式老式炸猪排店在餐前通常会免费提供温热的玉米奶油浓汤与餐包",
        "品尝日式炸猪排时，不妨试试蘸少许海盐和山葵酱，品味原汁原味的肉香"
      ],
      ja: [
        "韓国の軽洋風とんかつ屋では、食前に温かいクリームスープとパンがサービスされます",
        "日本のとんかつは塩やわさびを少しつけて肉本来の旨味を味わってみてください"
      ]
    },
    difficulty: "beginner",
    tags: ["돈까스", "왕돈까스", "일식카츠", "크림스프"]
  },
  {
    id: "res_024",
    nameKorean: "탕후루",
    pronunciationRoman: "Tanghulu",
    category: "restaurant",
    imageUrl: "images/res_024.jpg",
    searchQuery: "달콤왕가탕후루 탕후루 매장 간판 외관",
    summary: {
      ko: "바삭한 설탕 코팅 과일 꼬치 디저트",
      en: "Candied Fruit Skewer Street Sweet",
      zh: "薄脆糖衣水果冰糖葫芦专卖店",
      ja: "パリパリ薄氷飴がけフルーツ飴（タンフル）"
    },
    description: {
      ko: "신선한 딸기, 샤인머스캣, 귤, 포도 등에 얇은 설탕 시럽을 입혀 입안에서 바삭하고 달콤하게 깨지는 인기 과일 꼬치 디저트 매장입니다.",
      en: "Crispy sugar-coated skewers of strawberries, shine muscat grapes, and mandarins that crunch delightfully in every bite.",
      zh: "将新鲜草莓、阳光玫瑰葡萄、橘子等水果穿成串，裹上一层晶莹酥脆糖衣的超人气街头甜品店。",
      ja: "新鮮ないちご、シャインマスカット、みかんなどに薄い飴をコーティングした、カリカリ甘い人気のフルーツ飴専門店です。"
    },
    visitTips: {
      ko: [
        "꼬치 아래에 끼워진 작은 종이컵을 위로 밀어 올리면 손에 묻지 않고 편하게 먹을 수 있습니다",
        "설탕 코팅이 단단하므로 치아로 깨물 때 천천히 주의해서 드세요"
      ],
      en: [
        "Push up the small paper cup at the bottom of the skewer to easily slide each fruit up without sticky hands",
        "The sugar glaze is brittle and hard, so bite carefully to protect your teeth"
      ],
      zh: [
        "向上推动竹签底部的小纸杯，即可轻松把水果推到上方且不粘手",
        "糖衣清脆稍硬，咀嚼时请慢咬注意牙齿"
      ],
      ja: [
        "串の下についている小さな紙コップを上に押し上げると手を汚さずに食べられます",
        "飴のコーティングが固いため、噛むときは歯を傷めないよう注意してください"
      ]
    },
    difficulty: "beginner",
    tags: ["탕후루", "과일디저트", "딸기", "길거리간식"]
  },
  {
    id: "res_025",
    nameKorean: "호떡 / 붕어빵",
    pronunciationRoman: "Hotteok / Bungeoppang",
    category: "restaurant",
    imageUrl: "images/res_025.jpg",
    searchQuery: "씨앗호떡 붕어빵 노점 포장마차 간판 외관",
    summary: {
      ko: "달콤한 꿀호떡 & 팥·슈크림 붕어빵 노점",
      en: "Sweet Honey Hotteok & Fish-Shaped Pastry",
      zh: "香甜蜜糖馅饼与红豆奶油鲫鱼饼摊",
      ja: "熱々ホットク＆たい焼き風プンオパン"
    },
    description: {
      ko: "기름에 노릇노릇 지져낸 흑설탕 꿀호떡과, 붕어 모양 틀에 팥앙금이나 슈크림을 가득 채워 구워낸 겨울철 한국의 대표 길거리 노점 간식입니다.",
      en: "Classic winter street treats: pan-fried dough pancakes filled with melted brown sugar and cinnamon, alongside fish-shaped waffles stuffed with sweet red beans or custard.",
      zh: "铁板上煎得金黄酥脆的红糖肉桂糖饼，以及鱼形模具里烤出浓郁红豆或奶油馅的热腾腾冬季特色街头小吃。",
      ja: "油でこんがり焼いた黒糖シナモン入りのホットクや、型に小豆やカスタードを入れて焼いた魚型ワッフル（プンオパン）の露店です。"
    },
    visitTips: {
      ko: [
        "호떡 속 흑설탕 시럽은 매우 뜨거우므로 종이컵에 담아 천천히 식혀가며 베어 무세요",
        "대부분 현금 결제나 계좌이체로 거래됩니다"
      ],
      en: [
        "The brown sugar syrup inside hotteok is boiling hot—nibble slowly from the paper cup",
        "Street carts mostly accept cash or instant mobile bank transfers"
      ],
      zh: [
        "糖饼里面的红糖流心非常烫口，请放在纸杯中吹凉后小口慢咬",
        "街边摊位多只收现金或现场手机转账"
      ],
      ja: [
        "ホットクの中の黒糖シロップは非常に熱いため、紙コップを持って少しずつ冷まして食べてください",
        "屋台は現金または口座振込での支払いが一般的です"
      ]
    },
    difficulty: "beginner",
    tags: ["호떡", "붕어빵", "길거리음식", "겨울간식"]
  },
  {
    id: "res_026",
    nameKorean: "찜닭 (안동찜닭 / 봉추찜닭)",
    pronunciationRoman: "Jjimdak",
    category: "restaurant",
    imageUrl: "images/res_026.jpg",
    searchQuery: "봉추찜닭 일미리금계찜닭 안동찜닭 매장 간판 외관",
    summary: {
      ko: "단짠 간장 양념 닭고기 & 넙적당면 조림",
      en: "Savory Braised Soy-Sauce Chicken & Glass Noodles",
      zh: "酱香炖鸡配爽滑宽粉料理店",
      ja: "醤油だれ煮込み安東チムタク＆春雨"
    },
    description: {
      ko: "토막 친 닭고기에 감자, 양파, 칼칼한 건고추, 쫄깃한 납작당면을 넣고 간장 베이스 특제 소스에 졸여낸 푸짐한 일품요리입니다.",
      en: "Tender braised chicken simmered in rich sweet-and-savory soy sauce with chunky potatoes, chili peppers, and slippery broad glass noodles.",
      zh: "将新鲜鸡肉块、土豆、洋葱与爽滑宽粉丝加入秘制咸甜酱油汁同炖的大份韩式特色炖鸡料理。",
      ja: "鶏肉、ジャガイモ、長ネギ、平たい春雨（タンミョン）を香ばしい甘辛醤油だれで煮込んだボリューム満点の料理です。"
    },
    visitTips: {
      ko: [
        "당면이 국물을 흡수하기 전에 가위로 당면을 먼저 잘라 건져 드세요",
        "남은 찜닭 양념 국물에 공깃밥과 김가루를 비벼 먹으면 최고입니다"
      ],
      en: [
        "Cut the wide noodles with shears and eat them first before they soak up all the flavorful broth",
        "Mix a bowl of rice and roasted seaweed flakes into the leftover savory sauce at the end"
      ],
      zh: [
        "宽粉容易吸光汤汁，上菜后先用剪刀剪断粉条趁热享用",
        "吃完鸡肉后，在浓郁酱汁中倒入米饭和海苔碎拌着吃是一绝"
      ],
      ja: [
        "春雨がスープを吸ってしまう前に、ハサミで切って先に食べるのがおすすめです",
        "最後に残ったタレにご飯と韓国のりを混ぜて食べるビビンバが最高です"
      ]
    },
    difficulty: "intermediate",
    tags: ["찜닭", "안동찜닭", "납작당면", "닭고기"]
  },
  {
    id: "res_027",
    nameKorean: "전집 / 빈대떡 (파전 & 막걸리 주막)",
    pronunciationRoman: "Jeon-jip / Bindaetteok",
    category: "restaurant",
    imageUrl: "images/res_027.jpg",
    searchQuery: "종로빈대떡 전마루 파전 막걸리 매장 간판 외관",
    summary: {
      ko: "바삭한 해물파전 & 전통 쌀막걸리 주막",
      en: "Korean Savory Pancake & Makgeolli Tavern",
      zh: "海鲜葱饼、绿豆煎饼与米酒传统酒馆",
      ja: "海鮮チヂミ・ピンデトック＆マッコリ酒場"
    },
    description: {
      ko: "오징어와 새우가 듬뿍 들어간 해물파전, 맷돌에 녹두를 갈아 바삭하게 부친 녹두빈대떡과 함께 달콤하고 톡 쏘는 생막걸리를 마시는 전통 주점입니다.",
      en: "Traditional tavern serving crispy seafood scallion pancakes and mung-bean bindaetteok paired with cloudy sparkling rice wine (makgeolli).",
      zh: "供应铺满鱿鱼虾仁的海鲜葱饼、现磨酥脆绿豆煎饼，配上爽口微气泡传统米酒的特色风味居酒屋。",
      ja: "イカやエビたっぷりの海鮮ネギチヂミや、香ばしい緑豆ピンデトックを、発酵生マッコリと一緒に楽しむ伝統的な居酒屋です。"
    },
    visitTips: {
      ko: [
        "한국인들은 비 오는 날에 빗소리와 기름 부치는 소리가 비슷하다 하여 전집에서 파전과 막걸리를 즐깁니다",
        "막걸리는 가라앉은 효모가 섞이도록 뚜껑을 닫은 채 천천히 위아래로 흔들어 마십니다"
      ],
      en: [
        "Koreans love visiting pancake taverns on rainy days because the sizzling oil sounds just like raindrops",
        "Invert and gently swirl the bottle before opening to evenly blend the settled natural yeast sediment"
      ],
      zh: [
        "韩国人习惯在下雨天来煎饼店，因为煎饼滋滋作响的声音听起来宛如窗外雨声",
        "饮用米酒前请先旋紧瓶盖轻轻摇匀，让沉淀的发酵母体与酒液充分融合"
      ],
      ja: [
        "韓国では雨の日にチヂミを焼く音が雨音に似ているとして、マッコリと一緒に楽しむ文化があります",
        "マッコリは底に沈んだ沈殿物が混ざるよう、開栓前にゆっくりボトルを揺らしてから注ぎます"
      ]
    },
    difficulty: "intermediate",
    tags: ["파전", "막걸리", "빈대떡", "비오는날"]
  },
  {
    id: "res_028",
    nameKorean: "만두집 (수제만두 / 왕만두)",
    pronunciationRoman: "Mandu-jip",
    category: "restaurant",
    imageUrl: "images/res_028.jpg",
    searchQuery: "북촌손만두 수제왕만두 매장 간판 외관",
    summary: {
      ko: "김이 모락모락 피어나는 수제 찐만두 전문점",
      en: "Steamed Handmade Dumpling & Baozi Shop",
      zh: "现包现蒸手工大馅水饺包子店",
      ja: "手作り蒸しマンドゥ＆特大王餃子専門店"
    },
    description: {
      ko: "매장 앞 대형 찜기에서 하얀 김을 뿜어내며 얇은 피에 고기와 당면, 부추를 꽉 채운 고기만두, 매콤한 김치만두, 바삭한 튀김만두를 즉석 조리하는 만두 맛집입니다.",
      en: "Authentic dumpling shop with giant steam baskets outside, churning out juicy pork dumplings, spicy kimchi dumplings, and crunchy fried wontons.",
      zh: "门前大蒸笼热气腾腾，薄皮大馅塞满鲜肉粉条的肉包、鲜辣泡菜包和炸饺子的传统点心铺。",
      ja: "店先のせいろから湯気が立ち上り、薄皮に豚肉やニラがぎっしり詰まった肉餃子、ピリ辛キムチ餃子、揚げ餃子を出来立てで味わえる専門店です。"
    },
    visitTips: {
      ko: [
        "간장에 식초와 고춧가루를 한 스푼 섞어 초간장을 만들어 만두를 찍어 드세요",
        "길거리에서 간편하게 1인분씩 스티로폼 포장 용기에 테이크아웃해 먹기 좋습니다"
      ],
      en: [
        "Mix soy sauce with vinegar and red chili powder on your saucer to create the ideal dipping sauce",
        "Great for grab-and-go takeout packed in insulated boxes for a quick travel snack"
      ],
      zh: [
        "在桌上味碟里倒入少许酱油、米醋和辣椒粉调制蘸料搭配更加提味",
        "非常适合按1人份（通常4~8个）打包外带，在旅途中垫饥"
      ],
      ja: [
        "醤油にお酢と唐辛子粉を少し混ぜた酢醤油につけて食べるのがおすすめです",
        "1人前ずつ持ち帰り用のパックに入れてテイクアウトするのにも便利です"
      ]
    },
    difficulty: "beginner",
    tags: ["만두", "고기만두", "김치만두", "수제"]
  },
  {
    id: "res_029",
    nameKorean: "K-핫도그 전문점 (명랑핫도그)",
    pronunciationRoman: "K-Hotdog (Myeongrang Hotdog)",
    category: "restaurant",
    imageUrl: "images/res_029.jpg",
    searchQuery: "명랑핫도그 매장 간판 외관",
    summary: {
      ko: "바삭한 쌀가루 반죽 치즈 스트릿 핫도그",
      en: "Crispy Korean Rice Corn Dog (Corndog)",
      zh: "外酥里拉丝的韩式米热狗专营店",
      ja: "のびるチーズ入り米粉コンドッグ（ハットグ）"
    },
    description: {
      ko: "통모차렐라 치즈와 소시지를 쫄깃한 쌀 반죽에 말아 빵가루를 묻혀 튀겨낸 뒤, 설탕을 묻히고 케첩, 머스터드, 치즈 시즈닝을 뿌려먹는 세계적인 인기 간식입니다.",
      en: "Famous Korean-style corn dog coated in crispy rice batter, loaded with stretchy mozzarella cheese and sausage, rolled in sugar and drizzled with sauces.",
      zh: "将整块马苏里拉芝士和香肠裹上软糯米浆及面包糠现炸，裹糖粒并淋上番茄酱与芥末酱的全球风靡街头美食。",
      ja: "モッツァレラチーズとソーセージをモチモチ米粉生地で包んで揚げ、砂糖をまぶしてケチャップやマスタードをかけた大人気スナックです。"
    },
    visitTips: {
      ko: [
        "주문 시 '설탕 묻혀드릴까요?'라고 물으면 '네'라고 하셔야 단짠의 진정한 맛을 느낄 수 있습니다",
        "매장 앞 소스 바에서 스위트 칠리, 케첩, 체다치즈 소스를 자유롭게 뿌려 드세요"
      ],
      en: [
        "Always say 'Yes' when asked if you want it rolled in granulated sugar—it creates the signature sweet-savory punch",
        "Use the self-serve condiment bar to drizzle sweet chili, ketchup, and cheddar cheese sauces"
      ],
      zh: [
        "店员问'要裹白糖吗？'时一定要答'是'，才能品尝到甜咸交织的灵魂美味",
        "可利用店门口的酱料台自由挤上甜辣酱、番茄酱和浓郁车达芝士酱"
      ],
      ja: [
        "「砂糖をまぶしますか？」と聞かれたら、ぜひ「はい」と答えて甘じょっぱい味を楽しんでください",
        "カウンター前のソースバーでケチャップやチェダーチーズソースを自由にかけて食べられます"
      ]
    },
    difficulty: "beginner",
    tags: ["핫도그", "치즈핫도그", "간식", "길거리"]
  },
  {
    id: "res_030",
    nameKorean: "와플 & 크로플 디저트 카페 (와플대학)",
    pronunciationRoman: "Waffle & Croffle Cafe",
    category: "restaurant",
    imageUrl: "images/res_030.jpg",
    searchQuery: "와플대학 크로플 매장 간판 외관",
    summary: {
      ko: "바삭한 벨기에 와플 & 크루아상 크로플",
      en: "Crispy Waffle & Croffle Dessert Cafe",
      zh: "酥脆华夫饼与牛角可颂华夫（Croffle）甜品店",
      ja: "サクサクワッフル＆クロッフル専門店"
    },
    description: {
      ko: "주문 즉시 구워내는 두툼한 와플과 크루아상 생지를 눌러 만든 크로플 위에 사과잼, 생크림, 누텔라, 젤라또 아이스크림을 가득 올린 테이크아웃 디저트 전문점입니다.",
      en: "Trendy sweet cafe serving freshly pressed waffles and buttery croissant-waffles (croffles) topped with whipped cream, Nutella, and gelato.",
      zh: "现烤松脆大华夫饼和用可颂面团压制的酥香牛角华夫，淋满生奶油、果酱、巧克力酱或意式冰淇淋的打卡甜品吧。",
      ja: "焼きたての香ばしいワッフルや、クロワッサン生地をプレスしたクロッフルに、生クリームやチョコ、アイスをトッピングしたカフェです。"
    },
    visitTips: {
      ko: [
        "한국 학창시절의 추억을 느끼고 싶다면 '애플시나몬 와플'을 추천합니다",
        "매장 내 키오스크에서 토핑(토핑 크림, 과일, 아이스크림)을 취향껏 커스텀할 수 있습니다"
      ],
      en: [
        "Try the classic 'Cinnamon Jam Waffle' for the nostalgic retro Korean schoolyard snack taste",
        "Customize your toppings—add fresh strawberries or gelato using the touch kiosk"
      ],
      zh: [
        "想感受韩国学生时代的怀旧美味，强烈推荐最经典的'苹果肉桂生奶油华夫'",
        "在店内自助点餐机上可以自由搭配鲜草莓、巧克力碎或冰淇淋球"
      ],
      ja: [
        "韓国の定番の味を楽しみたいなら「アップルシナモンワッフル」が一番人気です",
        "キオスク画面でホイップクリームの量やアイスクリームのトッピングを自由に選べます"
      ]
    },
    difficulty: "beginner",
    tags: ["와플", "크로플", "디저트", "생크림"]
  },
  {
    id: "res_031",
    nameKorean: "수제맥주 펍 (크래프트 비어)",
    pronunciationRoman: "Suje-maekju Pub (Craft Beer)",
    category: "restaurant",
    imageUrl: "images/res_031.jpg",
    searchQuery: "생활맥주 어메이징브루잉 수제맥주 펍 매장 간판 외관",
    summary: {
      ko: "로컬 에일·라거 생맥주 탭룸 & 펍",
      en: "Korean Local Craft Beer Taproom & Pub",
      zh: "韩国本土精酿鲜啤吧与餐酒吧",
      ja: "クラフトビール（地ビール）タップルーム"
    },
    description: {
      ko: "한국 양조장에서 직접 주조한 향긋한 IPA, 바이젠, 흑맥주를 신선한 탭(Tap) 생맥주로 맛보고, 트렌디한 감자튀김과 소시지 안주를 곁들이는 저녁 펍입니다.",
      en: "Modern evening hangout offering diverse Korean artisanal beers on draft—ranging from citrusy IPAs to dark stouts, alongside savory bar bites.",
      zh: "汇集韩国本土精酿工坊新鲜桶装IPA、小麦白啤和黑啤，伴随香脆薯条和烤肠的时尚休闲夜间精酿吧。",
      ja: "韓国のブルワリーが醸造したフルーティーなIPAやスタウトなどを生樽タップで味わい、おつまみと一緒に楽しむパブです。"
    },
    visitTips: {
      ko: [
        "여러 맥주를 조금씩 맛보고 싶다면 3~4종 미니 글라스가 나오는 '맥주 샘플러(Sampler)'를 주문하세요",
        "주문 시 19세 이상 성인 확인을 위해 외국인은 여권 원본을 지참해야 합니다"
      ],
      en: [
        "Order a 'Beer Sampler' flight of 3 to 4 mini glasses to taste different brewing styles",
        "Keep your physical passport handy, as Korean nightlife venues strictly check IDs for guests under legal drinking age"
      ],
      zh: [
        "想一次体验不同风味的话，可以点包含3~4款小杯啤酒的'品鉴组合（Sampler）'",
        "韩国对酒类购买年龄限制严格，外国游客请随身携带护照原件以便核验年龄"
      ],
      ja: [
        "いろいろな味を試したい場合は、3〜4種の小さなグラスがセットになった「サンプラー」がおすすめです",
        "アルコール注文時は身分確認が厳格なため、パスポートの持参が必要です"
      ]
    },
    difficulty: "intermediate",
    tags: ["수제맥주", "펍", "생맥주", "술집"]
  },
  {
    id: "res_032",
    nameKorean: "장어구이 (풍천장어)",
    pronunciationRoman: "Jangeo-gui",
    category: "restaurant",
    imageUrl: "images/res_032.jpg",
    searchQuery: "풍천장어 장어구이 전문점 매장 간판 외관",
    summary: {
      ko: "원기 회복 숯불 소금·양념 장어구이",
      en: "Charcoal-Grilled Freshwater Eel BBQ",
      zh: "滋补元气炭火烤鳗鱼专营店",
      ja: "炭火焼きうなぎ（チャンオグイ）専門店"
    },
    description: {
      ko: "두툼한 민물장어를 참숯 화로 위에서 겉은 바삭하고 속은 부드럽게 구워내어, 알싸한 생강채와 달콤짭조름한 특제 소스에 쌈을 싸 먹는 한국의 대표 보양식당입니다.",
      en: "Premium health specialty restaurant where fresh freshwater eels are grilled over live charcoal and eaten wrapped in perilla leaves with ginger matchsticks.",
      zh: "在木炭炉上将肉质肥美的淡水鳗鱼烤至金黄酥嫩，配以新鲜生姜丝和浓郁秘制酱汁包菜叶食用的顶级养生料理。",
      ja: "肉厚のウナギを炭火で皮はパリッと身はふっくら香ばしく焼き上げ、生姜の千切りと特製だれと一緒にサンチュで包んで食べるスタミナ料理店です。"
    },
    visitTips: {
      ko: [
        "고소한 본연의 맛을 느끼는 '소금구이'와 매콤달콤한 '양념구이'를 반반씩 주문하는 것이 좋습니다",
        "장어 특유의 기름진 맛을 잡아주는 얇게 썬 생강채와 깻잎 장아찌를 꼭 곁들여 드세요"
      ],
      en: [
        "Order half 'Salt Grilled' and half 'Soy-Glazed' to experience both authentic savory and sweet profiles",
        "Pair every bite with shredded pickled ginger and pickled perilla leaves to balance the rich richness"
      ],
      zh: [
        "建议点'盐烤'和'调味烤'各半份，既能尝到原汁原味的鲜香，又能感受秘制酱汁的浓郁",
        "搭配清香去腻的新鲜嫩姜丝和腌苏子叶一同放入口中是最佳吃法"
      ],
      ja: [
        "素材の味を楽しむ「塩焼き」と甘辛い「タレ焼き」を半分ずつ注文するのがおすすめです",
        "脂の乗ったウナギに、千切り生姜とエゴマの葉の醤油漬けを合わせるとさっぱりといただけます"
      ]
    },
    difficulty: "intermediate",
    tags: ["장어구이", "보양식", "숯불구이", "생강"]
  },
  {
    id: "res_033",
    nameKorean: "해물탕 / 아구찜",
    pronunciationRoman: "Haemultang / Agujjim",
    category: "restaurant",
    imageUrl: "images/res_033.jpg",
    searchQuery: "마산아구찜 군산해물탕 매장 간판 외관",
    summary: {
      ko: "얼큰한 해산물 뚝배기 전골 & 매콤 콩나물 아구찜",
      en: "Spicy Seafood Hot Pot & Braised Monkfish",
      zh: "香辣海鲜大火锅与豆芽炖安康鱼专门店",
      ja: "ピリ辛海鮮鍋（ヘムルタン）＆アンコウの辛口煮"
    },
    description: {
      ko: "낙지, 꽃게, 새우, 조개, 고니가 냄비 넘치게 들어간 얼큰하고 시원한 해물탕과, 아삭한 콩나물에 쫄깃한 아귀를 매콤하게 볶아낸 한국의 바다 요리 식당입니다.",
      en: "A vibrant seafood restaurant serving bubbling cauldrons of whole octopus, blue crabs, and shellfish in fiery broth, as well as spicy braised monkfish with bean sprouts.",
      zh: "汇集整只八爪鱼、梭子蟹、海虾、花蛤与鲜辣红汤的大海鲜锅，以及鲜脆豆芽大火爆炒嫩安康鱼块的传统海鲜名店。",
      ja: "タコ、カニ、エビ、貝類がたっぷり入った辛口海鮮鍋や、シャキシャキ豆もやしとアンコウを特製激辛だれで炒め煮にした料理店です。"
    },
    visitTips: {
      ko: [
        "해물탕 속 낙지와 오징어는 질겨지기 전에 직원이 잘라주면 먼저 건져 초장에 찍어 드세요",
        "아구찜을 다 먹고 남은 양념에 밥과 미나리, 김가루를 볶아 만든 볶음밥은 필수입니다"
      ],
      en: [
        "Dip fresh octopus and squids into vinegared red pepper paste (chojang) first before they get overcooked",
        "Always request fried rice (bokkeumbap) at the finish—they stir-fry rice with fragrant water celery in the leftover sauce"
      ],
      zh: [
        "海鲜锅里的八爪鱼剪开后趁嫩先捞出蘸醋辣酱享用，久煮容易变韧",
        "吃完炖安康鱼后，一定要叫一份铁板海苔水芹菜炒饭，收尾最过瘾"
      ],
      ja: [
        "鍋に入ったタコやイカは火が通りすぎないうちに、酢コチュジャンにつけて先に召し上がってください",
        "料理を食べ終わった後の残りのタレで作るセリと韓国のりの焼き飯（ポックンパ）は格別です"
      ]
    },
    difficulty: "intermediate",
    tags: ["해물탕", "아구찜", "낙지", "볶음밥"]
  },
  {
    id: "res_034",
    nameKorean: "순두부찌개 전문점 (북창동순두부 등)",
    pronunciationRoman: "Sundubu-jjigae Jeonmunjeom",
    category: "restaurant",
    imageUrl: "images/res_034.jpg",
    searchQuery: "북창동순두부 매장 간판 외관",
    summary: {
      ko: "부드러운 연두부 & 날달걀 얼큰 뚝배기 찌개",
      en: "Soft Tofu Stew (Sundubu-jjigae) in Stone Bowl",
      zh: "嫩豆腐热石锅鲜辣泡饭专门店",
      ja: "スンドゥブチゲ（純豆腐チゲ）専門店"
    },
    description: {
      ko: "몽글몽글 부드러운 생순두부와 신선한 바지락, 소고기를 뚝배기에서 매콤하게 끓여내어, 테이블에 비치된 날달걀을 깨 넣어 함께 섞어 먹는 영양 만점 찌개 식당입니다.",
      en: "Sizzling earthenware pots of silky uncurdled soft tofu boiled in spicy chili oil broth with clams and beef, finished by cracking a fresh raw egg into the boiling stew.",
      zh: "在滚烫的黑陶锅中将细嫩软滑的纯豆腐、新鲜蛤蜊及牛肉炖煮至沸腾，趁热打入一枚生鸡蛋拌匀食用的香辣韩式豆腐锅。",
      ja: "熱々のトゥッペギ（土鍋）で煮え立つ柔らかいおぼろ豆腐とアサリ、牛肉の辛口チゲに、生卵を割り入れてまろやかに味わう定番料理です。"
    },
    visitTips: {
      ko: [
        "뚝배기가 펄펄 끓을 때 바구니에 있는 생달걀을 즉시 깨 넣어야 국물 열기로 알맞게 익습니다",
        "돌솥밥에서 밥을 퍼낸 뒤 숭늉 차를 부어두고, 찌개와 밥을 함께 즐기세요"
      ],
      en: [
        "Crack the raw egg from the table basket right into the bubbling stone bowl immediately upon serving so it cooks perfectly",
        "Scoop rice out of the stone pot into your bowl, then pour hot barley tea into the pot to savor toasted rice broth later"
      ],
      zh: [
        "锅底刚端上桌还在沸腾冒泡时，立刻把桌上篮里的生鸡蛋打入锅中，利用余温烫至半熟",
        "将石锅饭盛到小碗里配汤吃，同时往热石锅里倒大麦茶制成香气扑鼻的开胃锅巴汤"
      ],
      ja: [
        "スープがグツグツ沸騰しているうちにテーブルの生卵を割り入れると、余熱で程よく半熟になります",
        "石窯のご飯をお椀によそった後、お湯を注いでおこげ茶を作り、チゲと一緒に楽しみます"
      ]
    },
    difficulty: "beginner",
    tags: ["순두부", "뚝배기", "돌솥밥", "찌개"]
  },

  // ==========================================
  // 2. 응급 / 안전 / 공공기관 (10개: eme_011 ~ eme_020)
  // ==========================================
  {
    id: "eme_011",
    nameKorean: "소방서 (119 안전센터)",
    pronunciationRoman: "Sobangseo (119 Anjeon Center)",
    category: "emergency",
    imageUrl: "images/eme_011.jpg",
    searchQuery: "119안전센터 소방서 건물 외관 간판",
    summary: {
      ko: "화재 진압 & 긴급 119 구급차 출동 기지",
      en: "Fire Station & 119 Emergency Medical Services",
      zh: "消防署与119急救中心出警基地",
      ja: "消防署・119番救急センター"
    },
    description: {
      ko: "화재 진압용 빨간 소방차와 응급 환자 이송을 위한 119 구급차가 24시간 상시 대기하는 대한민국의 최일선 응급 안전 공공기관입니다.",
      en: "Public safety station housing red fire engines and 119 paramedics ready 24/7 to extinguish blazes and provide critical ambulance rescues.",
      zh: "红色消防车与医疗急救救护车24小时全天候待命，应对火灾扑救及突发急救伤员运送的韩国国家公共安全机构。",
      ja: "赤い消防車と119番救急隊員が24時間体制で待機し、火災の鎮火や急病人の救急搬送を行う消防署です。"
    },
    visitTips: {
      ko: [
        "한국에서 화재나 생명이 위급한 응급 환자 발생 시 전화번호 '119'로 즉시 신고하세요 (외국어 통역 지원)",
        "길에서 119 구급차나 소방차가 사이렌을 울리며 다가오면 좌우로 비켜 길을 터주어야 합니다"
      ],
      en: [
        "Dial '119' immediately in Korea for fire or medical emergencies (foreign language interpretation available)",
        "Always step aside on walkways or pull cars over when you hear sirens of oncoming 119 rescue vehicles"
      ],
      zh: [
        "在韩国遇到火灾或突发重伤危急情况时，请立即拨打'119'呼救（支持多语种三方实时翻译）",
        "在街头听到119救护车拉响警笛时，请迅速靠边避让确保应急救援车道通畅"
      ],
      ja: [
        "火災や急病など命に関わる緊急事態の際は「119」番に通報してください（外国人向け通訳サービスあり）",
        "サイレンを鳴らして走行する119番車両が近づいてきたら、速やかに道を譲ってください"
      ]
    },
    difficulty: "beginner",
    tags: ["소방서", "119", "구급차", "응급"]
  },
  {
    id: "eme_012",
    nameKorean: "주민센터 (행정복지센터)",
    pronunciationRoman: "Jumin Center (Haengjeong Bokji Center)",
    category: "emergency",
    imageUrl: "images/eme_012.jpg",
    searchQuery: "행정복지센터 주민센터 건물 외관 간판",
    summary: {
      ko: "동사무소 / 지역 주민 행정 & 복지 서비스 기관",
      en: "Community Service & Local Administrative Center",
      zh: "社区行政福利中心（居民中心/洞事务所）",
      ja: "住民センター（行政福祉センター・役所窓口）"
    },
    description: {
      ko: "각 동네마다 위치하여 주소지 거소 사실 증명, 폐기물 스티커 구매, 전입 신고 및 지역 복지 서비스를 제공하는 기초 지방 행정 관공서입니다.",
      en: "Local neighborhood government office handling resident registrations, address certificates, waste disposal stickers, and municipal community welfare.",
      zh: "位于各街区基层的便民行政机关，办理地址居留证明、大件垃圾清运标贴及社区公共福利业务。",
      ja: "各地域に設置され、外国人居住証明書の交付、大型ゴミ処理シールの販売などを行う身近な行政窓口です。"
    },
    visitTips: {
      ko: [
        "운영 시간은 평일 오전 9시부터 오후 6시까지이며, 주말 및 공휴일은 휴무입니다",
        "외국인 등록자도 체류지 변경 신고나 사실증명서 발급 업무를 볼 수 있습니다"
      ],
      en: [
        "Open on weekdays from 9:00 AM to 6:00 PM; closed on Saturdays, Sundays, and public holidays",
        "Foreign registered residents can update domestic addresses and receive proof-of-stay documents here"
      ],
      zh: [
        "办公时间为工作日早9点至晚6点，周末及韩国法定节假日休息",
        "持有外国人登录证者可在此办理住所地变更申报或打印居留证明"
      ],
      ja: [
        "営業時間は平日の午前9時から午後6時までで、土日祝日は休みです",
        "外国人登録者も滞在地の変更届や事実証明書の発行手続きが可能です"
      ]
    },
    difficulty: "intermediate",
    tags: ["주민센터", "동사무소", "공공기관", "행정"]
  },
  {
    id: "eme_013",
    nameKorean: "우체국 (우정사업본부)",
    pronunciationRoman: "Ucheguk (Post Office)",
    category: "emergency",
    imageUrl: "images/eme_013.jpg",
    searchQuery: "우체국 우정사업본부 건물 외관 간판",
    summary: {
      ko: "빨간 제비 마크 / 국내외 우편 & EMS 국제특송",
      en: "Korea Post Office & International Express Mail (EMS)",
      zh: "韩国邮政局（红燕标志/国际EMS特快专递）",
      ja: "韓国郵便局（EMS国際スピード郵便・宅配）"
    },
    description: {
      ko: "빨간 제비 마크가 상징적인 한국 공식 우편 관공서로, 편지와 기념엽서 발송은 물론 여행 중 산 쇼핑 물품을 해외 본국으로 보내는 EMS 국제특송 창구를 운영합니다.",
      en: "National postal service branch identified by the red swallow emblem, offering domestic mail, souvenir postcards, and fast international parcel shipping (EMS).",
      zh: "带有标志性红飞燕Logo的韩国国家邮局，提供信件明信片寄送以及将旅行纪念品直邮回国的高速EMS特快服务。",
      ja: "赤いツバメのマークが目印の公的郵便局で、手紙や絵葉書の発送、お土産を自国へ送る国際スピード郵便（EMS）を受け付けています。"
    },
    visitTips: {
      ko: [
        "우체국 내부 창구 옆에 1호부터 5호까지 규격 택배 상자와 뽁뽁이(에어캡), 테이프가 완비되어 있습니다",
        "EMS 발송 시 세관 통관을 위해 영문 주소와 물품 상세 내역을 미리 메모해 두세요"
      ],
      en: [
        "Standard boxes (Sizes 1 through 5), bubble wrap, and packing tape are available for purchase inside",
        "Prepare the destination address written in English and list items clearly for customs clearance"
      ],
      zh: [
        "邮局内设有打包台，备有1号至5号不同尺寸的标准纸箱、防震气泡膜和胶带供按需使用",
        "寄送国际EMS包裹前，请提前准备好全英文详细收件地址及包裹内物品清单以备报关"
      ],
      ja: [
        "局内には1号から5号までの段ボール箱、緩衝材（プチプチ）、テープが備え付けられています",
        "EMSを発送する際は、税関申告のために英語の住所と品名リストを事前にご用意ください"
      ]
    },
    difficulty: "beginner",
    tags: ["우체국", "EMS", "택배", "엽서"]
  },
  {
    id: "eme_014",
    nameKorean: "관광안내소 (i TOURIST INFO)",
    pronunciationRoman: "Gwangwang Annaeso",
    category: "emergency",
    imageUrl: "images/eme_014.jpg",
    searchQuery: "관광안내소 tourist information 간판 외관",
    summary: {
      ko: "다국어 무료 관광 지도 & 여행 통역 안내소",
      en: "Tourist Information Center (Multilingual Assistance)",
      zh: "多语种免费旅游咨询中心（提供中文地图与向导）",
      ja: "観光案内所（多言語マップ・案内サポート）"
    },
    description: {
      ko: "명동, 인사동, 홍대, 공항 등 주요 관광지에 위치하여 영어, 중국어, 일본어 구사가 가능한 가이드가 상주하며 무료 안내 지도와 교통편을 안내해 주는 쉼터입니다.",
      en: "Official hospitality kiosk situated in major hotspots like Myeongdong and Hongdae, staffed with friendly multilingual agents offering maps, transit tips, and local guidance.",
      zh: "坐落于明洞、弘大等核心景区的官方服务站，常驻精通中英日多国语言的专业导乘员，免费提供旅游地图和行程答疑。",
      ja: "明洞や弘大、空港などにあり、日本語や英語が通じるスタッフが常駐し、無料の地図や交通アクセスを親切に案内してくれるスポットです。"
    },
    visitTips: {
      ko: [
        "지하철 노선도와 주요 도심 관광 도보 코스가 수록된 고화질 종이 지도를 무료로 받을 수 있습니다",
        "빨간 옷을 입은 '움직이는 관광안내사'도 길거리에서 다국어 상담을 도와줍니다"
      ],
      en: [
        "Pick up free high-resolution city walking guides and subway maps printed in your preferred language",
        "Look for red-jacketed mobile tourist guides wandering downtown streets for on-the-spot street help"
      ],
      zh: [
        "可免费索取包含详细地铁换乘线和经典步行路线的多语种精美纸质地图",
        "在街头如遇到身穿红色马甲的'移动旅游向导'，也可以直接用中文向其咨询求助"
      ],
      ja: [
        "各言語で作成された地下鉄路線図やウォーキングマップを無料で受け取ることができます",
        "街角で見かける赤いユニフォームを着た「動く観光案内スタッフ」にも気軽に声をかけてみてください"
      ]
    },
    difficulty: "beginner",
    tags: ["관광안내소", "지도", "통역", "여행정보"]
  },
  {
    id: "eme_015",
    nameKorean: "외과의원",
    pronunciationRoman: "Oegwa-uiwon",
    category: "emergency",
    imageUrl: "images/eme_015.jpg",
    searchQuery: "외과의원 연세외과 건물 외관 간판",
    summary: {
      ko: "상처 소독 & 열상 봉합 외상 전문 치료 의원",
      en: "General Surgery Clinic (Wound Dressing & Stitching)",
      zh: "外科诊所（创伤缝合与外伤清创消毒医务所）",
      ja: "外科医院（傷の手当て・縫合・外傷治療クリニック）"
    },
    description: {
      ko: "넘어져 찢어진 피부 열상 봉합(꿰맴), 찰과상 소독 드레싱, 화상 처치, 티눈 및 종기 제거 등 일상 속 피부 외상을 즉시 수술 처치하는 1차 의료기관입니다.",
      en: "Outpatient surgical clinic specializing in immediate wound care—including stitches for lacerations, sterile dressings, burn treatments, and minor cysts.",
      zh: "专门应对日常跌倒摔伤、皮肤裂口缝合、擦伤创面清创消炎、烫伤护理的就近基层外科门诊。",
      ja: "転倒による切り傷の縫合、擦り傷の消毒処置、やけどの応急手当てなど、日常のケガを迅速に治療してくれるクリニックです。"
    },
    visitTips: {
      ko: [
        "상처가 깊어 피가 멈추지 않을 경우 지체 없이 방문하여 파상풍 주사 및 봉합 치료를 받으세요",
        "외국인 여행자 보험(Travel Insurance) 청구를 위해 진료비 영수증과 영문 진단서를 요청하세요"
      ],
      en: [
        "If a wound is deep or bleeding doesn't halt, visit immediately for stitches and tetanus shots",
        "Ask the front desk for an itemized receipt and medical certificate in English to claim travel insurance"
      ],
      zh: [
        "若伤口较深出血不止，请务必立即前往进行缝合并按医嘱注射破伤风针",
        "为便于回国报销旅游保险，就诊完毕后请向前台索取明细收据及英文诊断书"
      ],
      ja: [
        "傷口が深く出血が止まらない場合は、すぐに受診して破傷風の予防接種や縫合を受けてください",
        "海外旅行保険の請求に備えて、受付で領収書と英語の診断書を発行してもらってください"
      ]
    },
    difficulty: "intermediate",
    tags: ["외과", "상처", "봉합", "드레싱"]
  },
  {
    id: "eme_016",
    nameKorean: "소아청소년과 (소아과)",
    pronunciationRoman: "Soa-cheongsonyeon-gwa (Soagwa)",
    category: "emergency",
    imageUrl: "images/eme_016.jpg",
    searchQuery: "소아청소년과의원 소아과 건물 외관 간판",
    summary: {
      ko: "영유아 & 어린이 감기·발열 전문 진료 의원",
      en: "Pediatric Clinic (Infant & Children Medical Care)",
      zh: "儿科诊所（婴幼儿与儿童感冒发烧专科门诊）",
      ja: "小児科・小児青少年科医院"
    },
    description: {
      ko: "영유아부터 청소년기까지 아이들의 급성 고열, 감기, 중이염, 복통, 알레르기 및 예방접종을 부드럽고 세심하게 진료하는 아동 전문 의원입니다.",
      en: "Medical clinic dedicated to babies, toddlers, and teens, treating sudden high fevers, ear infections, upset stomachs, and pediatric allergies.",
      zh: "专为婴幼儿至青少年设立的儿童门诊，细致诊治突发高烧、支气管炎、急性腹痛和皮肤过敏等儿童常见病。",
      ja: "乳幼児から小児までの急な発熱、風邪、中耳炎、腹痛などを専門的に診察・処置してくれる小児科クリニックです。"
    },
    visitTips: {
      ko: [
        "소아과 대기실에는 아이들이 긴장하지 않도록 동화책과 키즈 놀이 공간이 마련되어 있습니다",
        "한국에서는 모바일 앱(똑닥 등)으로 사전 예약 후 방문하는 부모님이 많아 현장 접수 시 대기가 길 수 있습니다"
      ],
      en: [
        "Waiting lounges typically feature picture books, toys, and cartoons to keep youngsters relaxed",
        "Many local parents reserve visits via mobile apps, so expect a potential waiting time for walk-ins"
      ],
      zh: [
        "候诊室通常布置有儿童绘本和玩具活动角，以缓解小朋友看病的紧张恐惧感",
        "因当地家长多习惯通过手机应用提前预约，现场直接挂号可能需要稍作等候"
      ],
      ja: [
        "待合室には子供がリラックスできるよう、絵本やアニメ、キッズスペースが備えられています",
        "現地の親御さんはアプリで事前予約することが多いため、直接来院すると待ち時間が発生する場合があります"
      ]
    },
    difficulty: "intermediate",
    tags: ["소아과", "어린이", "발열", "감기"]
  },
  {
    id: "eme_017",
    nameKorean: "동물병원 (24시 동물병원)",
    pronunciationRoman: "Dongmul-byeongwon",
    category: "emergency",
    imageUrl: "images/eme_017.jpg",
    searchQuery: "24시 동물병원 동물메디컬센터 건물 외관 간판",
    summary: {
      ko: "반려동물 진료 & 24시간 긴급 동물 메디컬센터",
      en: "Veterinary Clinic & 24-Hour Pet Animal Hospital",
      zh: "宠物医院（24小时夜间动物急救医疗中心）",
      ja: "動物病院（24時間ペット救急メディカルセンター）"
    },
    description: {
      ko: "강아지, 고양이 등 반려동물의 질병 진단, 외과 수술, 야간 응급 진료는 물론 동물용 의약품과 사료를 판매하는 수의사 전문 병원입니다.",
      en: "Full-service animal clinic staffed by licensed vets, offering surgical care, health checkups, prescription pet food, and round-the-clock emergency ER.",
      zh: "由专业兽医执业的宠物诊所，提供猫狗全科诊疗、外伤手术，并设有24小时夜间急诊及专用药品粮草配给。",
      ja: "犬や猫などペットの病気治療、手術、夜間救急診療を行うほか、療法食やペット専用医薬品を取り扱う動物病院です。"
    },
    visitTips: {
      ko: [
        "간판에 '24시'가 표기된 병원은 심야 시간에도 수의사와 간호사가 상주하여 야간 진료가 가능합니다",
        "외국에서 반려동물과 함께 입국한 여행자는 마이크로칩 등록 번호와 검역 서류를 지참하세요"
      ],
      en: [
        "Hospitals displaying '24시' (24-Hour) on their signboards have overnight veterinarians available on duty",
        "If traveling with your pet, remember to carry international quarantine papers and microchip records"
      ],
      zh: [
        "招牌上带有'24시'标识的医院在深夜时分也有兽医值班，可承接夜间突发急救",
        "携宠入境的游客就诊时请务必备齐宠物芯片登记号及国际海关检疫通关证明"
      ],
      ja: [
        "看板に「24시」と書かれた病院は夜間も獣医師が常駐し、深夜の緊急診療に対応しています",
        "ペット同伴で入国している場合は、マイクロチップ番号や検疫証明書類を携帯してください"
      ]
    },
    difficulty: "intermediate",
    tags: ["동물병원", "반려동물", "강아지", "24시"]
  },
  {
    id: "eme_018",
    nameKorean: "출입국·외국인청",
    pronunciationRoman: "Chur-ipguk Oegugin-cheong",
    category: "emergency",
    imageUrl: "images/eme_018.jpg",
    searchQuery: "서울출입국외국인청 법무부 건물 외관 간판",
    summary: {
      ko: "외국인 등록증(ARC) & 비자 연장·체류 관리 정부기관",
      en: "Korea Immigration Service (ARC Cards & Visa Extensions)",
      zh: "出入境外国人厅（法务部外国人居留与签证管理机构）",
      ja: "出入国・外国人庁（外国人登録・ビザ延長・在留管理所）"
    },
    description: {
      ko: "법무부 산하 국가 행정기관으로, 외국인의 비자 발급 및 체류 기간 연장, 체류 자격 변경, 외국인 등록증(ARC) 발급 등 체류 관련 필수 업무를 총괄합니다.",
      en: "Official government ministry branch administering legal stays in Korea, including Alien Registration Cards (ARC), visa renewals, and immigration permits.",
      zh: "韩国法务部下辖国家出入境管理局，主管在韩外国人的外国人登录证（ARC）核发、签证延期及在留资格变更等全套法定事务。",
      ja: "韓国法務部傘下の政府機関で、外国人登録証（ARC）の発行、滞在ビザの延長申請、在留資格変更など重要な公的手続きを行います。"
    },
    visitTips: {
      ko: [
        "방문 전 하이코리아(HiKorea) 공식 웹사이트에서 '방문 예약'을 완료해야 창구 접수가 가능합니다",
        "거주지 관할 출입국청(서울남부, 목동 등)이 정해져 있으므로 본인의 관할지를 미리 확인해야 합니다"
      ],
      en: [
        "Walk-ins are generally rejected; you must book an advance appointment on the official 'HiKorea' web portal",
        "Immigration branches are strictly assigned by your registered residential district—check your exact jurisdiction first"
      ],
      zh: [
        "前往前必须登录官方网站'HiKorea'完成'提前访问预约'，无预约者现场多不予受理",
        "出入境各支厅严格按居住所在行政区划分管辖，办理前请先核对自己的归属分厅"
      ],
      ja: [
        "訪問前に公式ポータルサイト「HiKorea」で事前予約を完了しておく必要があります",
        "登録住所によって管轄の出入国庁が厳格に決まっているため、事前に管轄先を確認してください"
      ]
    },
    difficulty: "intermediate",
    tags: ["출입국", "비자", "외국인등록", "하이코리아"]
  },
  {
    id: "eme_019",
    nameKorean: "지진 옥외대피장소 / 민방위 대피소",
    pronunciationRoman: "Daepi-so (Evacuation Shelter Sign)",
    category: "emergency",
    imageUrl: "images/eme_019.jpg",
    searchQuery: "지진옥외대피장소 민방위대피소 표지판 초록색",
    summary: {
      ko: "재난·비상시 임시 피난용 공공 안전 녹색 표지판",
      en: "Earthquake & Emergency Civil Defense Evacuation Shelter",
      zh: "防灾避难场所（地震户外避险点与民防避难所绿标）",
      ja: "地震屋外避難場所・民防衛避難所（非常時避難サイン）"
    },
    description: {
      ko: "지진, 화재, 비상사태 발생 시 주변 건물 붕괴 위험을 피해 안전하게 대피할 수 있도록 학교 운동장이나 넓은 공원에 설치된 녹색 안전 공식 표지판입니다.",
      en: "Public safety signs posted outside open school grounds, parks, or designated underground structures marking secure rendezvous points during earthquakes or disasters.",
      zh: "设立在学校操场、开阔公园或地下防空设施入口处的绿色公共安全指示牌，遇地震坍塌或紧急突发险情时供民众紧急避难。",
      ja: "地震や災害発生時に建物の倒壊から身を守るため、学校の校庭や広い公園などに設置された緑色の公的避難所案内板です。"
    },
    visitTips: {
      ko: [
        "숙소나 호텔 주변의 초록색 대피소 안내판 위치를 평소에 눈여겨보세요",
        "한국 정부의 재난 안전 알림(긴급재난문자)이 울리면 해당 위치로 신속히 이동합니다"
      ],
      en: [
        "Make a habit of spotting nearby green shelter signs around your hotel or neighborhood",
        "Head straight toward these open zones if an emergency government mobile disaster alert broadcasts a severe quake"
      ],
      zh: [
        "入住酒店或民宿时，建议留意周边社区学校操场旁的绿色紧急避难指示牌位置",
        "当手机收到韩国政府推送的刺耳突发灾难警报短信时，请按指引有序撤离至开阔避难点"
      ],
      ja: [
        "宿泊先やホテルの近くにある緑色の避難所案内標識の位置を日頃から確認しておきましょう",
        "緊急地震速報や災害アラートが鳴った場合は、落下物のない指定避難場所へ避難してください"
      ]
    },
    difficulty: "beginner",
    tags: ["대피소", "지진", "안전", "재난"]
  },
  {
    id: "eme_020",
    nameKorean: "구청 / 시청",
    pronunciationRoman: "Gucheong / Sicheong",
    category: "emergency",
    imageUrl: "images/eme_020.jpg",
    searchQuery: "강남구청 서울시청 구청 건물 외관 간판",
    summary: {
      ko: "지방자치단체 종합 행정 청사",
      en: "District Office (Gu-cheong) & City Hall (Si-cheong)",
      zh: "区厅与市政厅（地方自治政府综合行政办公大楼）",
      ja: "区役所（クチョン）＆市役所（シチョン）"
    },
    description: {
      ko: "해당 도시와 자치구의 모든 공공 행정, 보건 복지, 문화 행사, 세무, 여권 발급을 총괄하는 종합 지방 정부 공공청사입니다.",
      en: "Major municipal administrative headquarters overseeing city services, public health clinics, passport services, urban planning, and civic registrations.",
      zh: "统管辖区内综合行政、公共卫生、护照业务与市民文体活动的城市各区级自治政府核心综合行政大楼。",
      ja: "その地域一帯の総合行政、保健福祉、文化事業、パスポート発給などを統括する大規模な地方公共団体の庁舎です。"
    },
    visitTips: {
      ko: [
        "청사 1층 종합민원실에는 복사기, 프린터, 팩스 기기 및 공공 무료 Wi-Fi가 잘 구비되어 있습니다",
        "많은 구청 로비에 시민을 위한 저렴한 북카페와 쾌적한 휴식 공간이 개방되어 있습니다"
      ],
      en: [
        "First-floor civil petition halls offer free public Wi-Fi, document photocopiers, and public computer terminals",
        "Most district office lobbies house peaceful community book cafes open freely to all travelers"
      ],
      zh: [
        "大楼一层综合办事大厅配备免费公共Wi-Fi、复印打印机及传真便民设施",
        "大部分区厅大堂设有对外开放的平价平民图书咖啡吧与宽敞舒适的歇脚绿洲"
      ],
      ja: [
        "庁舎1階の総合窓口には無料Wi-Fi、コピー機、ファックスなどの便利用品が整っています",
        "多くの区役所ロビーには手頃なブックカフェや休憩スペースが誰でも利用できるよう開放されています"
      ]
    },
    difficulty: "intermediate",
    tags: ["구청", "시청", "관공서", "행정"]
  },

  // ==========================================
  // 3. 쇼핑 / 생활 / 편의 서비스 (12개: shp_012 ~ shp_023)
  // ==========================================
  {
    id: "shp_012",
    nameKorean: "정육점 (식육점)",
    pronunciationRoman: "Jeong-yukjeom",
    category: "shopping",
    imageUrl: "images/shp_012.jpg",
    searchQuery: "정육점 한우 돼지고기 매장 간판 붉은조명",
    summary: {
      ko: "신선한 한우 & 암퇘지 생고기 정육점",
      en: "Traditional Butcher Shop (Fresh Beef & Pork)",
      zh: "鲜肉专营肉铺（精选韩牛与土猪肉精肉店）",
      ja: "精肉店・お肉屋さん（韓牛＆豚肉スライス）"
    },
    description: {
      ko: "붉은 쇼케이스 조명 아래 최고급 1++ 한우 소고기와 생삼겹살, 목살을 원하는 두께와 무게(근, g)로 즉석에서 썰어 파는 한국의 전통 고기 전문 상점입니다.",
      en: "Neighborhood butcher identified by radiant red showcase lights, cutting fresh Hanwoo prime beef and thick pork bellies to your exact weight and thickness.",
      zh: "在标志性红光冷柜下现切极品韩牛、土猪五花肉和梅花肉，按克数或'斤（600g）'称量销售的新鲜生肉铺。",
      ja: "赤く照らされたショーケースが目印で、最高級の韓牛やサムギョプサルを好みの厚さや重さでスライスしてくれるお肉屋さんです。"
    },
    visitTips: {
      ko: [
        "한국의 고기 무게 단위 1근은 600g입니다 (예: '삼겹살 한 근 주세요')",
        "고기를 사면 곁들여 먹을 파채와 참소스 파채 양념을 무료로 챙겨주는 정육점이 많습니다"
      ],
      en: [
        "Korean meat weight is measured in 'geun' (1 geun = 600 grams) — perfect for sizing BBQ portions",
        "Butchers often gift complimentary scallion salad packs and savory soy dressing along with your meat purchase"
      ],
      zh: [
        "韩国生肉的传统计量单位1斤等于600克（例如对老板说：'请切一斤五花肉'）",
        "买烤肉用生肉时，老板大多会免费赠送切好的葱丝包和特调凉拌葱丝酱料包"
      ],
      ja: [
        "韓国の肉の単位「1斤（クン）」は600gです（例：「サムギョプサルをハンクンください」）",
        "お肉を買うと、焼き肉用の長ネギの千切りとタレを無料でサービスしてくれる店が多いです"
      ]
    },
    difficulty: "intermediate",
    tags: ["정육점", "삼겹살", "한우", "고기"]
  },
  {
    id: "shp_013",
    nameKorean: "세탁소 / 크린토피아",
    pronunciationRoman: "Setakso / Cleantopia",
    category: "shopping",
    imageUrl: "images/shp_013.jpg",
    searchQuery: "크린토피아 동네세탁소 매장 간판 외관",
    summary: {
      ko: "정장 드라이클리닝 & 운동화 세탁 전문점",
      en: "Dry Cleaner & Sneaker Laundry Service",
      zh: "干洗店与运动鞋专业清洗养护连锁",
      ja: "クリーニング店（ドライ＆スニーカー洗濯）"
    },
    description: {
      ko: "고급 정장 코트와 패딩 드라이클리닝, 찌든 때가 낀 스니커즈 운동화 세탁, 바지 수선을 전문적으로 맡아 깨끗하게 비닐 포장해 주는 세탁 전문점입니다.",
      en: "Full-service dry cleaner cleaning coats, puffy down jackets, leather garments, and muddy sneakers with pressing and alteration services.",
      zh: "专门承接高档西服毛呢大衣干洗、羽绒服深层护理、球鞋机洗翻新以及衣物缝补改裁的专业干洗店。",
      ja: "スーツやコートのドライクリーニング、汚れたスニーカーの丸洗い、衣服のサイズ直しなどを頼める街のクリーニング店です。"
    },
    visitTips: {
      ko: [
        "무인 코인빨래방과 달리 옷을 맡겨두면 2~3일 뒤 깨끗하게 다림질되어 비닐 포장 상태로 찾아갈 수 있습니다",
        "운동화를 맡기면 밑창까지 깨끗하게 살균 건조되어 새 신발처럼 수령할 수 있습니다"
      ],
      en: [
        "Unlike self-serve laundromats, staff press and package your garments in pristine garment bags within 2-3 days",
        "Dropped-off sneakers are sanitized, washed, and dried thoroughly like brand new"
      ],
      zh: [
        "不同于投币式自助洗衣房，这里将衣物交由师傅，2~3天后即可取回熨烫平整且套有防尘袋的干净衣物",
        "球鞋送洗后会经过深层去污和紫外线烘干除臭，取回时洁净如新"
      ],
      ja: [
        "コインランドリーとは異なり、預けておけば2〜3日後にアイロンがけされビニール包装で受け取れます",
        "スニーカーを預けるとソールまでしっかり殺菌洗浄・乾燥され、新品のように綺麗になります"
      ]
    },
    difficulty: "beginner",
    tags: ["세탁소", "크린토피아", "드라이클리닝", "운동화"]
  },
  {
    id: "shp_014",
    nameKorean: "철물점 / 열쇠도장",
    pronunciationRoman: "Cheolmuljeom / Yeolsoe Dojang",
    category: "shopping",
    imageUrl: "images/shp_014.jpg",
    searchQuery: "동네 철물점 열쇠 도장 매장 간판 외관",
    summary: {
      ko: "만능 공구 철물 & 즉석 열쇠 복제·인감도장 제작",
      en: "Hardware Store, Key Duplication & Seal Engraving",
      zh: "五金日杂店（配钥匙与现刻印章专门店）",
      ja: "金物屋（ハードウェア工具＆合鍵複製・印鑑作成）"
    },
    description: {
      ko: "전구, 못, 접착제, 멀티탭, 공구 일체부터 방 열쇠 즉석 복제, 인감도장 및 만년도장 파기까지 골목길의 온갖 생활 수리를 책임지는 만물 철물점입니다.",
      en: "Handy corner hardware shop packed with electrical plugs, tools, screws, adhesives, alongside precision key copying and customized stamp carving.",
      zh: "汇集灯泡电线、螺丝扳手、五金工具及快速配钥匙、定制个人印章的胡同万能便民五金杂货铺。",
      ja: "電球、工具、延長タップの販売から、合鍵の即日作成、認め印や印鑑の彫刻まで手掛ける街の金物店です。"
    },
    visitTips: {
      ko: [
        "고장 난 형광등이나 부속품의 사진을 찍어서 주인 어르신께 보여주면 알맞은 교체 부품을 찾아주십니다",
        "열쇠 복제는 단 3분 만에 금속 기계로 즉석에서 깎아 만들어줍니다"
      ],
      en: [
        "Show a phone photo of your broken household fixture to the storekeeper and they will immediately pick the exact replacement",
        "Duplicate keys are cut on-site in less than 3 minutes using mechanical key cutters"
      ],
      zh: [
        "如果不确定零件型号，将损坏灯泡或水龙头的照片拍下出示给店主老板，老板会精准找出适配型号",
        "普通的机械钥匙复制只需短短3分钟即可现场用精密车床打磨完毕"
      ],
      ja: [
        "切れた電球や部品の写真を撮って店主に見せると、ぴったり合う代替品を選んでくれます",
        "鍵の合鍵作成は専用マシンを使ってわずか3分程度で即座に作ってもらえます"
      ]
    },
    difficulty: "intermediate",
    tags: ["철물점", "열쇠", "도장", "공구"]
  },
  {
    id: "shp_015",
    nameKorean: "꽃집 (플라워샵)",
    pronunciationRoman: "Kkot-jip (Flower Shop)",
    category: "shopping",
    imageUrl: "images/shp_015.jpg",
    searchQuery: "골목 꽃집 플라워샵 매장 간판 외관",
    summary: {
      ko: "향기로운 생화 꽃다발 & 인테리어 화분 숍",
      en: "Boutique Flower Shop & Plant Studio",
      zh: "精品鲜花花艺工坊与室内绿植盆栽店",
      ja: "フラワーショップ・花屋さん（花束＆観葉植物）"
    },
    description: {
      ko: "화사한 장미와 튤립 등 계절 생화 꽃다발, 축하 화환, 공기정화 식물 화분을 아름다운 리본과 포장지로 정성껏 디자인해 주는 감성 플라워 스튜디오입니다.",
      en: "Aesthetic floral boutique curating hand-tied bouquets of seasonal roses and tulips, congratulatory wreaths, and charming potted greenery.",
      zh: "将新鲜玫瑰、郁金香等时令鲜花用雅致包装纸点缀精美花束，并销售室内空气净化绿植的温馨花艺店。",
      ja: "季節のバラやチューリップなどの花束、お祝い用スタンド花、インテリア観葉植物をセンス良くラッピングしてくれる花屋さんです。"
    },
    visitTips: {
      ko: [
        "원하는 가격대(예: 3만 원, 5만 원)를 말하면 플로리스트가 어울리는 꽃을 조합해 즉석 꽃다발을 만들어 줍니다",
        "꽃 줄기 끝에 물주머니(오아시스) 처리를 요청하면 여행 중에도 시들지 않고 오랫동안 싱싱합니다"
      ],
      en: [
        "State your desired budget (e.g. 30,000 or 50,000 KRW) and the florist will instantly arrange a custom matching bouquet",
        "Ask for a water pouch at the stems so blossoms stay fresh throughout your sightseeing day"
      ],
      zh: [
        "只要告诉花艺师你的预算金额（如3万或5万韩元），店员就会现场根据预算色彩搭配定制花束",
        "包装时可告知需要'保水袋（水袋处理）'，花茎浸在水囊中可确保一整天游玩都不凋谢"
      ],
      ja: [
        "予算（例：3万ウォン、5万ウォン）を伝えると、フローリストが色合いを合わせて即座に花束を作ってくれます",
        "保水処理（茎に水袋をつけること）をお願いすると、移動中も枯れずに鮮度を保てます"
      ]
    },
    difficulty: "beginner",
    tags: ["꽃집", "꽃다발", "생화", "화분"]
  },
  {
    id: "shp_016",
    nameKorean: "K-POP 굿즈 & 음반 매장 (위드뮤 / K타운4U)",
    pronunciationRoman: "K-POP Goods & Record Store",
    category: "shopping",
    imageUrl: "images/shp_016.jpg",
    searchQuery: "위드뮤 케이타운포유 K-POP 굿즈 음반 매장 간판 외관",
    summary: {
      ko: "아이돌 앨범, 공식 응원봉 & 포토카드 굿즈숍",
      en: "Official K-POP Albums & Merchandise Mega Store",
      zh: "K-POP官方专辑、应援棒与小卡周边专卖店",
      ja: "K-POP公式グッズ＆CDアルバムメガストア"
    },
    description: {
      ko: "BTS, 블랙핑크, 뉴진스, 스트레이키즈 등 글로벌 K-POP 아이돌의 정규 앨범, 미개봉 한정판 굿즈, 공식 응원봉, 포토카드 홀더를 총망라한 K-POP 성지입니다.",
      en: "Pop culture haven packed with official Korean idol CD albums, exclusive concert light sticks, collectible photo cards, and posters.",
      zh: "汇聚防弹少年团、BLACKPINK、NewJeans等当红偶像正规专辑、官方应援棒应援物及稀有小卡周边的追星圣地。",
      ja: "世界的人気アイドルの公式CDアルバム、コンサート用応援ペンライト、トレカホルダー、ポスターが勢揃いする聖地です。"
    },
    visitTips: {
      ko: [
        "매장 내 전용 앨범 개봉 테이블에서 앨범을 뜯어 랜덤 포토카드를 바로 확인하는 문화가 있습니다",
        "일정 금액 이상 구매 시 텍스 리펀(Tax Refund) 면세 혜택 영수증을 즉시 발급받으세요"
      ],
      en: [
        "Take advantage of the in-store 'unboxing table' to tear open shrink-wrap and check your mystery photo cards immediately",
        "Present your foreign passport at the cash register to claim instant Tax Refund shopping savings"
      ],
      zh: [
        "店内设有专门的拆专桌，许多粉丝在结账后会当场拆开专辑查验抽中的随机成员小卡",
        "凭外国护照购物满额可享受现场即时退税（Tax Refund）优惠"
      ],
      ja: [
        "店内の専用開封スペースで、購入後すぐにCDを開けてランダム封入トレカを確認するファンで賑わっています",
        "パスポートを提示すればその場で即時免税（Tax Refund）手続きを受けられます"
      ]
    },
    difficulty: "beginner",
    tags: ["KPOP", "아이돌", "앨범", "응원봉"]
  },
  {
    id: "shp_017",
    nameKorean: "신발 매장 (ABC마트 / 슈마커)",
    pronunciationRoman: "Sinbal Maejang (ABC Mart)",
    category: "shopping",
    imageUrl: "images/shp_017.jpg",
    searchQuery: "ABC마트 슈마커 대형 신발 매장 간판 외관",
    summary: {
      ko: "스니커즈 & 러닝화 멀티 브랜드 슈즈 스토어",
      en: "Multi-Brand Sneaker & Footwear Superstore",
      zh: "多品牌运动鞋与潮流球鞋量贩连锁店",
      ja: "ABCマート・シューズメガストア（スニーカー）"
    },
    description: {
      ko: "나이키, 아디다스, 뉴발란스, 반스, 컨버스 등 전 세계 유명 스니커즈와 부츠, 슬리퍼를 한자리에서 신어보고 비교 구매할 수 있는 대형 신발 멀티숍입니다.",
      en: "Giant multi-brand shoe retailer stocking the latest sneakers, running shoes, and sandals from Nike, Adidas, New Balance, and Vans.",
      zh: "汇集耐克、阿迪达斯、新百伦、Vans等国际名牌热门球鞋、跑鞋和休闲拖鞋的综合大型鞋城。",
      ja: "ナイキ、アディダス、ニューバランスなどの人気スニーカーやサンダルを一堂に集め、試し履きして買える大型シューズショップです。"
    },
    visitTips: {
      ko: [
        "한국의 신발 사이즈는 밀리미터(mm) 단위를 사용합니다 (예: 240mm = US 7 Women / 270mm = US 9 Men)",
        "원하는 신발 박스 밑에 적힌 사이즈가 없으면 직원에게 '이 사이즈로 신어볼 수 있나요?'라고 요청하세요"
      ],
      en: [
        "Shoe sizes in Korea are measured precisely in millimeters (e.g. 240mm = US 7 Women / 270mm = US 9 Men)",
        "Ask a store clerk 'Can I try this size on?' if your exact size is not displayed on the open racks"
      ],
      zh: [
        "韩国鞋码统一采用毫米（mm）为单位计算（如240mm约为38码，270mm约为42.5码）",
        "如果在样品架旁没找到合适尺码，可以唤来店员出示鞋子并询问能否拿试穿码"
      ],
      ja: [
        "韓国の靴のサイズはミリメートル（mm）表記です（例：240mm = 約24cm）",
        "店頭にサイズがない場合は、スタッフに声をかけると倉庫から在庫を持ってきてくれます"
      ]
    },
    difficulty: "beginner",
    tags: ["신발", "스니커즈", "ABC마트", "쇼핑"]
  },
  {
    id: "shp_018",
    nameKorean: "네일샵 (네일아트)",
    pronunciationRoman: "Nail Shop (Nail Art)",
    category: "shopping",
    imageUrl: "images/shp_018.jpg",
    searchQuery: "네일샵 네일아트 매장 간판 외관",
    summary: {
      ko: "K-뷰티 젤네일 아트 & 손발톱 케어 살롱",
      en: "K-Beauty Gel Nail Art & Nail Care Salon",
      zh: "K-Beauty韩系美甲美睫与指甲护理沙龙",
      ja: "韓国ネイルサロン（ジェルネイル・ハンドケア）"
    },
    description: {
      ko: "정교한 스톤 파츠와 그러데이션, 시럽 젤네일, 큐티클 기본 정리 등 최신 유행하는 트렌디한 K-네일아트 시술을 받는 뷰티 힐링 전문 숍입니다.",
      en: "Chic beauty studio offering delicate Korean gel manicures—featuring dazzling gem crystals, syrup ombres, and cuticle nail treatments.",
      zh: "提供韩系渐变果冻胶美甲、法式镶钻贴片以及手部死皮精细养护的高品质美甲美学工作室。",
      ja: "繊細なグラデーション、シロップネイル、スワロフスキーパーツなど、最新の韓国トレンドネイルアートが受けられるサロンです。"
    },
    visitTips: {
      ko: [
        "네일샵은 1:1 예약제가 많으므로 카카오톡이나 인스타그램 DM으로 사진과 함께 사전 예약하는 것이 좋습니다",
        "이달의 아트(Monthly Art) 디자인을 고르면 정가보다 훨씬 저렴한 할인 가격에 시술받을 수 있습니다"
      ],
      en: [
        "Bookings are usually 1-on-1, so direct message them on Instagram with a photo in advance to reserve a slot",
        "Choosing designs from the 'Monthly Art (이달의 아트)' collection offers premium sets at significant discounts"
      ],
      zh: [
        "美甲店多采取一对一预约制，建议通过Instagram或KakaoTalk提前出示心仪款式图确认档期",
        "选择当月的'本月特惠款（이달의 아트）'套餐，可以用远低于普通定制的价格享受华丽设计"
      ],
      ja: [
        "1対1の予約制が多いため、インスタグラムのDMなどで希望のデザイン写真を添えて事前予約するのが確実です",
        "「今月の定額デザイン（이달의 아트）」を選ぶと、通常よりかなりお得な割引価格で施術を受けられます"
      ]
    },
    difficulty: "intermediate",
    tags: ["네일샵", "젤네일", "K뷰티", "네일아트"]
  },
  {
    id: "shp_019",
    nameKorean: "휴대폰 대리점 (SKT / KT / LGU+)",
    pronunciationRoman: "Hyudaepon Daerijeom",
    category: "shopping",
    imageUrl: "images/shp_019.jpg",
    searchQuery: "SK텔레콤 KT LG유플러스 대리점 매장 간판 외관",
    summary: {
      ko: "이동통신사 선불 유심(USIM) & 스마트폰 공식 대리점",
      en: "Mobile Telecom Carrier Store (Prepaid SIM & eSIM)",
      zh: "三大移动通信官方营业厅（预付费USIM卡与手机专卖）",
      ja: "携帯キャリアショップ（プリペイドSIM・eSIM相談）"
    },
    description: {
      ko: "대한민국 3대 이동통신사(SK텔레콤, KT, LG유플러스) 매장으로, 최신 삼성 갤럭시 스마트폰 체험 및 외국인 관광객용 선불 USIM/eSIM 데이터 개통 상담을 진행합니다.",
      en: "Authorized telecom retailer representing major network providers, handling travel prepaid SIM/eSIM activations and Galaxy smartphone accessories.",
      zh: "韩国三大电信巨头官方授权门店，提供三星旗舰手机体验、以及外国旅客短期上网预付费SIM卡/eSIM开通业务。",
      ja: "韓国の3大通信キャリアの正規販売店で、最新のGalaxyスマートフォンの展示や、旅行者向けプリペイドSIM・eSIMの相談ができます。"
    },
    visitTips: {
      ko: [
        "선불 유심 구매나 본인 명의 개통 시 여권(Passport) 원본 지참이 필수입니다",
        "공항에서 미처 데이터를 구매하지 못했다면 도심 대리점에서 충전식 유심 카드를 개통할 수 있습니다"
      ],
      en: [
        "You must present your physical foreign passport to legally register a local prepaid phone SIM",
        "If you missed getting roaming at the airport, drop by to buy local prepaid data packages"
      ],
      zh: [
        "购买或办理预付费电话卡时，依照法律规定必须出示外国护照原件进行实名登记",
        "如果在机场忘记办理移动网络，可以在市区的营业厅临时补办按日计费的流量电话卡"
      ],
      ja: [
        "プリペイドSIMカードの購入や開通には、必ずパスポート原本の提示が必要です",
        "空港でSIMカードを買い忘れた場合でも、市内のキャリアショップでデータSIMの契約が可能です"
      ]
    },
    difficulty: "beginner",
    tags: ["휴대폰", "유심", "eSIM", "통신사"]
  },
  {
    id: "shp_020",
    nameKorean: "대형서점 (교보문고 / 영풍문고)",
    pronunciationRoman: "Daehyeong Seo-jeom (Kyobo / YP Books)",
    category: "shopping",
    imageUrl: "images/shp_020.jpg",
    searchQuery: "교보문고 영풍문고 대형서점 매장 간판 외관",
    summary: {
      ko: "베스트셀러, 한국어 학습서 & 감성 문구 대형 서점",
      en: "Mega Bookstore & Lifestyle Stationery Complex",
      zh: "大型综合书店（韩语学习教材、畅销书与精品文创）",
      ja: "大型書店（教保文庫・韓国語教材・デザイン文具）"
    },
    description: {
      ko: "수십만 권의 도서와 베스트셀러, 외국인을 위한 한국어 교재, 고급 만년필, K-디자인 팬시 문구 및 음반을 조용히 둘러보고 읽을 수 있는 지성의 복합 문화 서점입니다.",
      en: "Sprawling subterranean cultural bookstore stocked with thousands of books, Korean language learning textbooks, stationery, and quiet reading desks.",
      zh: "集海量畅销书、外国人专用韩语教材、小众设计文具和静谧阅读空间于一体的韩国标志性综合文化巨型书店。",
      ja: "ベストセラー書籍、外国人向けの韓国語学習テキスト、洗練された文房具などが揃い、静かに読書を楽しめる大型複合書店です。"
    },
    visitTips: {
      ko: [
        "한국어 학습 코너(Korean for Foreigners)에 단계별 한국어 회화 및 TOPIK 교재가 잘 구비되어 있습니다",
        "서점 한쪽에 마련된 대형 원목 테이블(카우리 테이블)에서 누구나 편하게 책을 읽을 수 있습니다"
      ],
      en: [
        "Browse the dedicated 'Korean for Foreigners' section for step-by-step TOPIK test workbooks and phrasebooks",
        "Feel free to sit and read without purchase at the massive public reading tables"
      ],
      zh: [
        "设有专门的'外国人韩语学习专柜'，备有从初级会话到TOPIK各等级考级权威教材",
        "店内中央的大型原木阅读长桌免费向所有读者开放，可以自由坐下静心翻阅书籍"
      ],
      ja: [
        "「外国人向け韓国語」コーナーには、初心者向け会話集やTOPIK対策テキストが充実しています",
        "店内に設置された大きな木製読書テーブルで、購入前の本も自由に座って読むことができます"
      ]
    },
    difficulty: "beginner",
    tags: ["서점", "교보문고", "한국어교재", "문구"]
  },
  {
    id: "shp_021",
    nameKorean: "로또 복권 판매점",
    pronunciationRoman: "Lotto Bokgwon Panmaejeom",
    category: "shopping",
    imageUrl: "images/shp_021.jpg",
    searchQuery: "로또판매점 복권방 매장 간판 외관",
    summary: {
      ko: "로또 6/45 & 스피또 즉석 복권 공식 판매처",
      en: "Official National Lottery & Scratch Ticket Kiosk",
      zh: "乐透彩票代销点（韩国官方Lotto与刮刮乐即开彩票）",
      ja: "宝くじ売り場（ロト6/45・スクラッチくじ）"
    },
    description: {
      ko: "매주 토요일 추첨하는 한국 공식 숫자 추첨식 로또 6/45와 동전으로 긁어 즉석 당첨을 확인하는 스피또 복권을 구매할 수 있는 소형 가두 판매점입니다.",
      en: "Authorized lottery booth selling weekly Lotto 6/45 tickets as well as instant scratch-off tickets with prize drawings every Saturday night.",
      zh: "每周六晚开奖的韩国官方数字乐透彩票Lotto 6/45，以及用硬币刮开即开即兑奖的刮刮乐官方零售点。",
      ja: "毎週土曜日に抽せんが行われる韓国の公式ロト（6/45）や、コインで削ってその場で当たりがわかるスクラッチ宝くじの売り場です。"
    },
    visitTips: {
      ko: [
        "로또는 현금으로만 구매 가능합니다 (카드 결제 불가, 1줄당 1,000원)",
        "용지에 마킹하지 않고 '자동으로 5천원 어치 주세요'라고 말하면 무작위 번호로 빠르게 발행해 줍니다"
      ],
      en: [
        "Lottery tickets can strictly be bought with cash only (credit cards prohibited by law; 1,000 KRW per line)",
        "Simply say 'Jadong 5,000 won juseyo' (5,000 won quick-pick please) for computerized random numbers"
      ],
      zh: [
        "彩票依照法律严格限制只能使用韩币现金购买（无法刷卡，每注1,000韩元）",
        "无需手动画号，只需对售票员说'请机选5000韩元（자동 5천원）'即可快速出票"
      ],
      ja: [
        "宝くじは法律により現金でのみ購入可能です（カード不可、1ゲーム1,000ウォン）",
        "マークシートを書かずに「チャドン（自動）で5千ウォン分ください」と言えばコンピューターが番号を選んでくれます"
      ]
    },
    difficulty: "intermediate",
    tags: ["로또", "복권", "스피또", "현금"]
  },
  {
    id: "shp_022",
    nameKorean: "사설 환전소 (머니박스 등)",
    pronunciationRoman: "Saseol Hwanjeonso (Currency Exchange)",
    category: "shopping",
    imageUrl: "images/shp_022.jpg",
    searchQuery: "머니박스 사설환전소 명동 환전소 매장 간판 외관",
    summary: {
      ko: "외화 현금 환전 & 우대 환율 사설 환전소",
      en: "Private Foreign Currency Exchange (Best Rates)",
      zh: "民间正规货币兑换所（明洞弘大最优汇率兑换点）",
      ja: "公認両替所（マネーボックス・優遇レート両替所）"
    },
    description: {
      ko: "명동, 홍대 등 주요 외국인 밀집 지역에 위치하여 공항이나 일반 은행보다 수수료가 저렴하고 우대 환율로 달러, 엔화, 위안화를 한국 원화로 즉시 바꿔주는 환전소입니다.",
      en: "Licensed street currency exchange located in tourist hubs like Myeongdong, offering far superior exchange rates than airports with zero commission fees.",
      zh: "集中设立在明洞、东大门及弘大商圈的合法外币兑换所，汇率通常远优于机场和商业银行，可直接将外币现钞兑换成韩元。",
      ja: "明洞や弘大などの繁華街にあり、空港や一般銀行よりも手数料が安く有利なレートで外貨を韓国ウォンに両替できる両替所です。"
    },
    visitTips: {
      ko: [
        "합법적인 환전을 위해 외국인은 반드시 여권(Passport) 원본을 제시해야 합니다",
        "매장 앞 전광판에 실시간 적용 환율이 표시되어 있으므로 비교 후 거래하세요"
      ],
      en: [
        "You must present your physical passport for legal regulatory currency registration",
        "Compare real-time rates displayed on the digital rate board before finalizing the transaction"
      ],
      zh: [
        "进行合法外币兑换时，必须向柜台出示外国护照原件配合实名登记",
        "店铺门前LED显示屏会实时跳动显示当前买入汇率，可货比三家后再作兑换"
      ],
      ja: [
        "法令に基づき正規の両替を行うため、必ずパスポート原本の提示が求められます",
        "店頭の電子掲示板に当日のリアルタイム適用レートが表示されているので確認して利用しましょう"
      ]
    },
    difficulty: "beginner",
    tags: ["환전소", "원화", "환율", "여권"]
  },
  {
    id: "shp_023",
    nameKorean: "공영주차장 / 유료주차장",
    pronunciationRoman: "Gong-yeong Juchajang",
    category: "shopping",
    imageUrl: "images/shp_023.jpg",
    searchQuery: "공영주차장 파란색 P 표지판 주차장 입구 외관",
    summary: {
      ko: "무인 카드 사전 정산 공영·유료 주차 시설",
      en: "Public Parking Lot ('P' Sign & Automated Pay)",
      zh: "公共停车场（蓝色'P'标与自助扫码无感支付车场）",
      ja: "公営駐車場（青い「P」マーク・事前精算機）"
    },
    description: {
      ko: "파란색 원형 'P' 간판이 걸려 있는 공영 또는 민영 주차장으로, 렌터카나 차량을 안전하게 주차하고 출차 전 무인 키오스크에서 신용카드로 주차 요금을 정산하는 시설입니다.",
      en: "Public or private parking facility marked by the universal blue 'P' sign, featuring automatic license plate recognition and self-pay kiosks.",
      zh: "挂有醒目蓝色'P'字标志的公立或商业停车场，采用车牌自动识别技术，离场前需在无人自动缴费机刷卡结算。",
      ja: "青い丸の「P」マークが目印の駐車場で、レンタカーを安全に駐車し、出庫前に無人精算機でカード決済するシステムです。"
    },
    visitTips: {
      ko: [
        "대부분 현금을 받지 않는 '신용카드 전용 주차장'이므로 해외 결제 신용카드를 준비하세요",
        "출차하기 전에 주차장 로비의 무인 사전정산기에서 차량 번호 4자리를 입력해 정산하면 바가 자동으로 열립니다"
      ],
      en: [
        "Most garages are 100% cashless—be sure to have an international credit or debit card ready",
        "Input your 4-digit vehicle license plate number at the kiosk inside before heading to your car for quick gate exit"
      ],
      zh: [
        "大部分车场为'纯信用卡结算'无现金车场，请备好支持境外支付的信用卡",
        "取车前请先在电梯口处的无人事前缴费机上输入车牌后4位数字缴费，出口道闸将自动抬杆放行"
      ],
      ja: [
        "ほとんどの駐車場が現金不可の「カード専用」となっているため、クレジットカードをご用意ください",
        "出庫する前にロビーの事前精算機で車のナンバー下4桁を入力して精算するとスムーズに出庫できます"
      ]
    },
    difficulty: "beginner",
    tags: ["주차장", "공영주차장", "렌터카", "카드전용"]
  },

  // ==========================================
  // 4. 놀거리 / 문화 / 교통 & 편의시설 (12개: lei_012 ~ lei_023)
  // ==========================================
  {
    id: "lei_012",
    nameKorean: "영화관 (CGV / 롯데시네마 / 메가박스)",
    pronunciationRoman: "Yeonghwagwan (Cinema / CGV)",
    category: "leisure",
    imageUrl: "images/lei_012.jpg",
    searchQuery: "CGV 롯데시네마 메가박스 영화관 입구 간판 외관",
    summary: {
      ko: "최신 K-무비 상영 & 캐러멜 팝콘 대형 멀티플렉스",
      en: "Multiplex Movie Theater (CGV / Megabox / Cinema)",
      zh: "大型多厅影城（CGV与乐天影院，观影爆米花娱乐城）",
      ja: "映画館（CGV・メガボックス・シネマコンプレックス）"
    },
    description: {
      ko: "IMAX, 4DX 등 특수 상영관과 푹신한 리클라이너 좌석에서 최신 한국 영화 및 할리우드 블록버스터를 관람하고, 달콤한 캐러멜 팝콘을 즐기는 멀티플렉스 영화관입니다.",
      en: "Modern multiplex showing the latest Korean films and global hits, boasting cutting-edge IMAX, 4DX screens, and sweet gourmet popcorn concessions.",
      zh: "配备IMAX超大银幕、4DX动感特效厅和真皮电动躺椅，同步放映韩国热门大片及好莱坞电影的现代化巨幕影城。",
      ja: "IMAXや4DXシアターを備え、最新の韓国映画や世界的大作を上映し、香ばしいキャラメルポップコーンを楽しめるシネコンです。"
    },
    visitTips: {
      ko: [
        "외국 영화는 한글 자막으로 상영되며, 한국 영화는 대부분 자막이 없으므로 예매 시 확인하세요",
        "티켓 매표소 키오스크에서 '반반 팝콘(달콤+어니언 등)'을 주문해 두 가지 맛을 즐겨보세요"
      ],
      en: [
        "Foreign films are screened in original audio with Korean subtitles; Korean films rarely have English subs unless specified",
        "Order 'Half & Half Popcorn' at the kiosk to savor two flavors (e.g. sweet caramel and savory onion) in one bucket"
      ],
      zh: [
        "海外影片通常保留原声配韩文字幕；韩国本土电影通常无英文字幕，购票时请留意语言说明",
        "在自助小食机上可以选购'双拼爆米花（Half & Half）'，一桶同时享受甜味与洋葱芝士味"
      ],
      ja: [
        "外国映画は原語音声に韓国語字幕で上映されます。韓国映画は原則字幕がないため予約時に確認してください",
        "売店のキオスクで「半々ポップコーン（キャラメル＋オニオンなど）」を頼むと2つの味を楽しめます"
      ]
    },
    difficulty: "beginner",
    tags: ["영화관", "CGV", "팝콘", "문화"]
  },
  {
    id: "lei_013",
    nameKorean: "스크린골프장 (골프존)",
    pronunciationRoman: "Screen Golf (Golfzon)",
    category: "leisure",
    imageUrl: "images/lei_013.jpg",
    searchQuery: "골프존 스크린골프 골프존파크 매장 간판 외관",
    summary: {
      ko: "실내 3D 시뮬레이터 가상 골프 라운딩",
      en: "Indoor 3D Virtual Screen Golf Lounge",
      zh: "室内高尔夫模拟器会所（Golfzon推杆对局）",
      ja: "スクリーンゴルフ（室内バーチャルゴルフ練習場）"
    },
    description: {
      ko: "초고화질 3D 대형 스크린과 스윙 플레이트를 갖춘 쾌적한 개별 룸에서 날씨와 상관없이 전 세계 명문 골프 코스를 실제로 치듯 라운딩하는 한국의 인기 여가 공간입니다.",
      en: "High-tech private simulator suites where you drive and putt on realistic 3D projected courses with swing sensors, drinks, and snacks.",
      zh: "配备超高清3D环幕感应系统与多角度坡度动感击球台，不受风雨影响、与好友在包厢内切磋球技的室内虚拟高尔夫球馆。",
      ja: "超高精細3Dスクリーンと可動式スイングプレートを備えた個室で、天候に関わらずラウンド体験ができる人気のインドアゴルフ施設です。"
    },
    visitTips: {
      ko: [
        "골프채, 골프 장갑, 골프화를 매장에서 무료로 대여해 주므로 맨몸으로 가도 즐길 수 있습니다",
        "룸 안에서 인터폰으로 음료, 피자, 치킨 등을 주문해 먹으면서 게임을 즐기는 것이 묘미입니다"
      ],
      en: [
        "Clubs, shoes, and gloves are loaned free of charge—no need to bring your own heavy gear",
        "Order pizza, chicken, or cold beverages directly into your private game bay via the in-room intercom"
      ],
      zh: [
        "店内免费提供男女球杆、专用高尔夫手套和球鞋租赁，空手前往即可畅玩",
        "通过包厢内的分机电话可以直接叫点炸鸡、披萨和冰爽饮料，边吃边比杆趣味十足"
      ],
      ja: [
        "ゴルフクラブ、シューズ、グローブを無料で貸し出してくれるため、手ぶらで訪れても楽しめます",
        "個室内の内線電話でピザやチキン、ドリンクを注文し、飲食しながらプレイするのが定番です"
      ]
    },
    difficulty: "intermediate",
    tags: ["스크린골프", "골프존", "실내스포츠", "여가"]
  },
  {
    id: "lei_014",
    nameKorean: "헬스장 / 피트니스 (헬스 & PT)",
    pronunciationRoman: "Hel-seu-jang (Fitness & Gym)",
    category: "leisure",
    imageUrl: "images/lei_014.jpg",
    searchQuery: "피트니스 헬스장 헬스 PT 매장 간판 외관",
    summary: {
      ko: "웨이트 트레이닝 기구 & 1:1 퍼스널 트레이닝 센터",
      en: "Fitness Gym & 1:1 Personal Training Center",
      zh: "健身房与力量训练中心（器械健身与私教中心）",
      ja: "フィットネスジム（ウエイトトレーニング＆PTジム）"
    },
    description: {
      ko: "최신 덤벨과 바벨, 천국의 계단(스텝밀), 러닝머신 및 샤워실을 완비하여 여행 중에도 건강한 운동 루틴을 유지할 수 있는 피트니스 클럽입니다.",
      en: "Modern workout facility furnished with free weights, cardio machines, stairmasters, and private showers to keep your fitness momentum while traveling.",
      zh: "配备齐全的深蹲架、哑铃、跑步机、楼梯机及淋浴间，供旅行中保持锻炼习惯的专业健身中心。",
      ja: "最新の筋トレマシン、ステアマスター（階段マシン）、ランニングマシン、シャワー室を完備したフィットネスクラブです。"
    },
    visitTips: {
      ko: [
        "여행자는 1회 운동이 가능한 '일일권(1 Day Pass)'을 구매하여 입장할 수 있습니다 (보통 1만~2만 원)",
        "헬스장 내에서는 실외에서 신지 않은 깨끗한 전용 실내 운동화를 착용해야 합니다"
      ],
      en: [
        "Travelers can purchase a '1-Day Pass (일일권)' for around 10,000 to 20,000 KRW without a long-term membership",
        "You must bring an extra pair of clean, indoor-only sneakers to protect gym floors"
      ],
      zh: [
        "旅行者无需办理年卡，直接购买'单日体验票（일일권）'即可入场锻炼（通常1万~2万韩元）",
        "入场必须自备一双从未在室外穿着过的干净室内运动鞋更换后方可锻炼"
      ],
      ja: [
        "旅行者は会員登録なしで利用できる「一日券（デイパス）」を購入して入場できます（通常1万〜2万ウォン）",
        "館内では外履きとは別の、清潔な室内用スニーカーの着用が義務付けられています"
      ]
    },
    difficulty: "beginner",
    tags: ["헬스장", "피트니스", "일일권", "운동"]
  },
  {
    id: "lei_015",
    nameKorean: "기구 필라테스 / 요가원",
    pronunciationRoman: "Pilates / Yoga Studio",
    category: "leisure",
    imageUrl: "images/lei_015.jpg",
    searchQuery: "기구필라테스 요가원 스튜디오 간판 외관",
    summary: {
      ko: "리포머 체형 교정 기구 필라테스 & 요가 스튜디오",
      en: "Reformer Equipment Pilates & Yoga Studio",
      zh: "大器械普拉提与形体瑜伽塑形馆",
      ja: "マシンピラティス＆ヨガスタジオ（体幹リフォーマー）"
    },
    description: {
      ko: "리포머, 캐딜락, 바렐 등 전문 기구를 활용하여 코어 근육을 강화하고 굽은 자세를 교정하며 마음의 힐링을 얻는 프리미엄 바디 트레이닝 스튜디오입니다.",
      en: "Holistic wellness studio featuring Pilates reformers, cadillacs, and yoga mats designed to strengthen core stability and restore posture balance.",
      zh: "利用核心床（Reformer）、凯迪拉克床等专业器械强化核心肌群、改善体态平衡并舒缓压力的身心疗愈工坊。",
      ja: "リフォーマーなどの専用マシンを使ってインナーマッスルを鍛え、姿勢矯正とリフレッシュを図るピラティス＆ヨガ教室です。"
    },
    visitTips: {
      ko: [
        "안전과 미끄럼 방지를 위해 바닥에 실리콘 돌기가 있는 필라테스 전용 토삭스(미끄럼 방지 양말) 착용이 필수입니다",
        "소규모 그룹 레슨이나 1:1 체험 레슨을 사전에 예약할 수 있습니다"
      ],
      en: [
        "Non-slip grip socks with silicone studs on the soles are strictly required for safety on reformer springs",
        "Book a one-time trial private session or small-group mat class in advance"
      ],
      zh: [
        "为防止在器械脚踏板上滑倒，必须穿戴足底带有防滑硅胶颗粒的普拉提专用防滑袜（Toe-socks）",
        "通常支持提前预约单次1对1私教体验或精品小班垫上课程"
      ],
      ja: [
        "スリップ防止のため、足裏に滑り止めが付いたピラティス専用グリップソックスの着用が必要です",
        "少人数のグループレッスンや体験レッスンを事前に予約して受講できます"
      ]
    },
    difficulty: "intermediate",
    tags: ["필라테스", "요가", "체형교정", "운동"]
  },
  {
    id: "lei_016",
    nameKorean: "VR 체험존 / 메타버스 게임장",
    pronunciationRoman: "VR Experience Zone",
    category: "leisure",
    imageUrl: "images/lei_016.jpg",
    searchQuery: "VR체험관 가상현실 VR스테이션 매장 간판 외관",
    summary: {
      ko: "VR 헤드셋 착용 롤러코스터 & 인터랙티브 슈팅 게임장",
      en: "Virtual Reality (VR) Theme Park & Arcade",
      zh: "VR虚拟现实互动体验馆与沉浸式射击射击乐园",
      ja: "VR体験ゾーン（バーチャルコースター・VRシューティング）"
    },
    description: {
      ko: "초경량 가상현실 헤드셋(HMD)을 착용하고 아찔한 고층 빌딩 외줄 타기, 좀비 서바이벌 슈팅, 모션 체어 롤러코스터를 온몸으로 실감 나게 즐기는 첨단 오락 공간입니다.",
      en: "Futuristic entertainment arcade where you strap on VR headsets to experience heart-pounding plank walking, zombie shootouts, and 4D roller coasters.",
      zh: "佩戴高清VR头显与体感手柄，置身摩天大楼独木桥、丧尸包围射击及4D震动动感过山车的沉浸式前沿科技游乐场。",
      ja: "VRゴーグルを装着して高層ビルの綱渡りやゾンビシューティング、動くモーションチェアでジェットコースターを体感できる最新アミューズメントです。"
    },
    visitTips: {
      ko: [
        "입장 시 헤드셋의 위생을 위해 제공되는 눈가 보호용 안대 마스크를 착용하세요",
        "어지럼증(멀미)을 느끼면 즉시 손을 들어 안내 요원에게 알리고 기기를 벗으세요"
      ],
      en: [
        "Put on the disposable sanitary eye mask provided at the entrance before strapping on the shared headsets",
        "If you experience motion sickness or dizziness, raise your hand immediately for attendant assistance"
      ],
      zh: [
        "为保障个人卫生，佩戴公共VR设备前请先戴上工作人员分发的一次性无纺布眼罩",
        "若游戏中出现严重头晕眩晕感，请立即举手示意安全员协助摘下设备"
      ],
      ja: [
        "衛生管理のため、入場時に配られる使い捨てのアイマスクを着用してからVR機器を装着します",
        "VR酔いを感じた場合は、無理をせずすぐに手を挙げてスタッフに合図してください"
      ]
    },
    difficulty: "beginner",
    tags: ["VR", "가상현실", "게임", "놀거리"]
  },
  {
    id: "lei_017",
    nameKorean: "고속버스터미널 / 시외버스터미널",
    pronunciationRoman: "Gosok Bus Terminal",
    category: "leisure",
    imageUrl: "images/lei_017.jpg",
    searchQuery: "서울고속버스터미널 버스터미널 건물 간판 외관",
    summary: {
      ko: "전국 주요 도시 연결 장거리 우등·고속버스 승차장",
      en: "Express & Intercity Bus Terminal (Domestic Travel Hub)",
      zh: "高速长途汽车客运站（通达全国的豪华客车乘车总站）",
      ja: "高速バスターミナル・市外バスターミナル"
    },
    description: {
      ko: "부산, 전주, 속초, 강릉 등 대한민국 전역의 도시로 직행하는 우등·프리미엄 고속버스를 탑승하는 대형 교통 허브로, 지하 쇼핑몰과 식당가가 결합된 복합 터미널입니다.",
      en: "Vast intercity transportation hub with comfortable express buses traveling nationwide to Busan, Sokcho, and Gyeongju, connected to subterranean mega malls.",
      zh: "开往釜山、全州、束草等全国各大旅游名城的高速豪华客车始发集散枢纽，地下连通大型潮流购物中心。",
      ja: "釜山、全州、江陵など韓国全土へ向かう優等・プレミアム高速バスが発着する一大交通拠点で、巨大地下ショッピング街も併設されています。"
    },
    visitTips: {
      ko: [
        "좌석이 비행기 일등석처럼 160도 젖혀지는 '프리미엄 버스'를 타면 장거리 이동도 편안합니다",
        "출발 10분 전까지 승차 홈(번호)에 대기하여 모바일 QR코드 티켓을 스캔하고 탑승하세요"
      ],
      en: [
        "Opt for 'Premium Buses' with private curtains and 160-degree reclining pods for exceptional long-haul comfort",
        "Arrive at your numbered boarding gate 10 minutes prior and scan your QR ticket at the door scanner"
      ],
      zh: [
        "推荐选择座椅可160度平躺且带隔断帘的'高端豪华客车（Premium Bus）'，长途奔波极其舒适",
        "请在发车前10分钟到达对应乘车闸口，在上车门处的扫码器上出示车票QR码自动核销"
      ],
      ja: [
        "飛行機のファーストクラスのようにリクライニングできる「プレミアムバス」を選ぶと長距離移動も極めて快適です",
        "出発10分前までに乗車ホームへ行き、入口の端末にQRコードをタッチして乗車してください"
      ]
    },
    difficulty: "beginner",
    tags: ["터미널", "고속버스", "지방여행", "교통"]
  },
  {
    id: "lei_018",
    nameKorean: "서울자전거 따릉이 대여소",
    pronunciationRoman: "Seoul Ddareungi Bike Rental",
    category: "leisure",
    imageUrl: "images/lei_018.jpg",
    searchQuery: "서울자전거 따릉이 대여소 초록색 자전거 거치대",
    summary: {
      ko: "서울시 공공 무인 자전거 대여 & 반납 거치대",
      en: "Seoul Public Bike (Ddareungi) Rental Station",
      zh: "首尔公共自行车'叮铃铃（따릉이）'无人租借站",
      ja: "ソウル市公共自転車「タルンイ」貸出ステーション"
    },
    description: {
      ko: "지하철역 출구와 한강 공원 곳곳에 설치된 초록색 공공 무인 자전거 거치대로, 스마트폰 앱을 통해 1시간 1,000원에 언제 어디서나 빌리고 자유롭게 반납할 수 있습니다.",
      en: "Iconic green municipal bike-sharing stations stationed near metro exits and Han River parks, rent-and-returnable via smartphone for just 1,000 KRW/hour.",
      zh: "遍布地铁口与汉江公园旁的浅绿色城市公共自行车站点，通过手机应用仅需1000韩元/小时即可随时随地取还车。",
      ja: "地下鉄の出口や漢江公園のあちこちにある緑色の無人レンタサイクルステーションで、スマホアプリから1時間1,000ウォンで手軽に利用できます。"
    },
    visitTips: {
      ko: [
        "'따릉이' 앱에서 외국인 회원 가입 후 신용카드로 일일 이용권을 결제하고 자전거 안장 아래 QR코드를 스캔하여 잠금을 풉니다",
        "한강 자전거 전용 도로를 따라 시원한 강바람을 맞으며 라이딩하는 코스를 추천합니다"
      ],
      en: [
        "Download the official 'Ddareungi' app, purchase a 1-day pass via credit card, and scan the QR code beneath the seat to unlock",
        "Ride along the scenic Han River dedicated bicycle trails to soak in beautiful city skylines"
      ],
      zh: [
        "下载'Ddareungi'客户端，使用境外信用卡购买单日使用券，扫一扫车座下方的QR二维码即可开锁",
        "非常推荐沿着汉江专用水岸自行车道迎风骑行，两岸首尔城市天际线尽收眼底"
      ],
      ja: [
        "「タルンイ」アプリで外国人向け1日券を購入し、サドル下のQRコードをスキャンするとロックが解除されます",
        "漢江沿いの自転車専用道路を風を感じながら走るサイクリングコースが爽快です"
      ]
    },
    difficulty: "beginner",
    tags: ["따릉이", "자전거", "한강", "공공교통"]
  },
  {
    id: "lei_019",
    nameKorean: "택시 승강장 (TAXI STAND)",
    pronunciationRoman: "Taxi Seung-gangjang",
    category: "leisure",
    imageUrl: "images/lei_019.jpg",
    searchQuery: "택시승강장 taxi stand 표지판 노란색 일반택시",
    summary: {
      ko: "주황·은색 일반택시 & 모범택시 공식 대기선",
      en: "Official Taxi Stand (Standard Orange & Black Deluxe)",
      zh: "出租车乘车点（标准橙银色与模范出租车排队区）",
      ja: "タクシー乗り場（一般オレンジ＆模範タクシー乗車口）"
    },
    description: {
      ko: "기차역, 백화점, 호텔 앞 도로변에 설치된 공식 택시 승차 대기선으로, 지나가는 택시를 잡지 않고 차례대로 안전하게 탑승할 수 있는 지정 승강장입니다.",
      en: "Dedicated curbside taxi pickup lane situated near stations and shopping centers where passengers queue up safely to board awaiting cabs.",
      zh: "设在高铁站、大商场和酒店门前的正规出租车排队上车专线，无需在马路上扬手招车即可有序登车。",
      ja: "駅前や百貨店の前に設けられた正規のタクシー乗り場で、手を挙げて止めることなく順番に安全に乗車できるスポットです。"
    },
    visitTips: {
      ko: [
        "택시 앞 유리창에 빨간색 '빈차' 불이 켜져 있는 차량을 탑승하세요 ('예약' 불빛은 카카오T 호출 차량입니다)",
        "한국의 모든 택시는 티머니 교통카드 및 신용카드로 간편하게 결제할 수 있습니다"
      ],
      en: [
        "Hail or board cabs with glowing red '빈차 (Vacant)' signs illuminated on their front dashboards",
        "All taxis in Korea accept international credit cards and T-money transit cards"
      ],
      zh: [
        "请认准挡风玻璃右侧亮起红色'빈차（空车）'发光字样的车辆（若显示蓝色'예약'则为已被叫车的网约车）",
        "全韩国所有出租车均支持T-money交通卡或国际信用卡刷卡付费"
      ],
      ja: [
        "フロントガラスに赤い「빈차（空車）」のランプが点灯しているタクシーに乗車してください",
        "韓国のすべてのタクシーでT-money交通カードやクレジットカード決済が利用可能です"
      ]
    },
    difficulty: "beginner",
    tags: ["택시", "택시승강장", "빈차", "티머니"]
  },
  {
    id: "lei_020",
    nameKorean: "기차역 (KTX / SRT 철도역)",
    pronunciationRoman: "Gichayeok (KTX Train Station)",
    category: "leisure",
    imageUrl: "images/lei_020.jpg",
    searchQuery: "서울역 용산역 KTX 기차역 건물 간판 외관",
    summary: {
      ko: "최고시속 300km 한국 고속철도 KTX 탑승역",
      en: "KTX & SRT High-Speed Train Station (Intercity Railway)",
      zh: "高铁火车站（最高时速300km韩国高铁KTX始发枢纽）",
      ja: "鉄道駅（KTX・SRT韓国高速鉄道メガターミナル）"
    },
    description: {
      ko: "서울에서 부산까지 2시간 15분 만에 주파하는 초고속 열차 KTX와 SRT를 탑승하는 국가 주요 철도역(서울역, 용산역 등)으로, 매표소와 푸드코트가 마련되어 있습니다.",
      en: "Major high-speed bullet train hub (e.g. Seoul Station) whisking passengers across the peninsula to Busan in just 2 hours and 15 minutes.",
      zh: "从首尔飞驰至釜山仅需2小时15分的最高时速300公里国家高铁KTX与SRT中心车站，内部设有换乘大厅及特色美食广场。",
      ja: "ソウルから釜山までわずか2時間15分で結ぶ最高時速300kmの高速鉄道KTX・SRTが発着する巨大ターミナル駅です。"
    },
    visitTips: {
      ko: [
        "한국 기차역에는 별도의 개찰구 티켓 검표구가 없어 승차권에 적힌 타는 곳(트랙 번호)으로 바로 이동해 탑승합니다",
        "기차 안에서 먹을 수 있는 옛날 도시락과 호두과자를 역사 내 매점에서 구매해 즐겨보세요"
      ],
      en: [
        "Korean train stations operate without ticket turnstiles—walk directly to your indicated track number and board",
        "Buy freshly baked walnut cakes (hodu-gwaja) and lunchboxes from concourse snack stalls to enjoy on board"
      ],
      zh: [
        "韩国高铁站没有实体检票闸机，凭购票信息直接步行至对应站台号码（Track）直接登车即可",
        "进站前推荐在站内买一盒热腾腾的新鲜核桃糕（호두과자）或铁路便当在车厢上品尝"
      ],
      ja: [
        "韓国の駅には改札口のゲートがなく、切符に記載されたホーム番号へそのまま向かって乗車する「信用乗車方式」です",
        "駅構内の売店で焼きたてのクルミ饅頭（ホドゥグァジャ）やお弁当を買って車内で食べるのが旅の醍醐味です"
      ]
    },
    difficulty: "beginner",
    tags: ["KTX", "기차역", "서울역", "고속철도"]
  },
  {
    id: "lei_021",
    nameKorean: "물품보관함 / T-Locker (지하철 코인라커)",
    pronunciationRoman: "Mulpum Bogwanham (T-Locker)",
    category: "leisure",
    imageUrl: "images/lei_021.jpg",
    searchQuery: "지하철 물품보관함 T라커 T-Locker 보관함 외관",
    summary: {
      ko: "지하철역 무인 전자식 캐리어 & 짐 보관함",
      en: "Subway Automated Luggage Locker (T-Locker)",
      zh: "地铁智能电子行李寄存柜（支持大号旅行箱寄存）",
      ja: "地下鉄コインロッカー・手荷物預かり機（T-Locker）"
    },
    description: {
      ko: "지하철 역사 내에 24시간 운영되는 무인 전자 보관함으로, 무거운 여행 캐리어와 쇼핑백을 터치스크린과 신용카드로 간편하게 보관하고 홀가분하게 여행할 수 있는 시설입니다.",
      en: "Touchscreen electronic luggage lockers scattered across Seoul metro stations accommodating everything from heavy rollaways to shopping bags.",
      zh: "遍布地铁站厅内、24小时运作的智能电子储物柜，支持手机扫码或刷卡存放厚重大号旅行箱与随身行李。",
      ja: "地下鉄駅構内に設置された24時間利用可能な無人電子ロッカーで、重いスーツケースやお土産を預けて手ぶらで観光できます。"
    },
    visitTips: {
      ko: [
        "중형 및 대형 보관함에는 28인치 대형 여행용 캐리어도 넉넉하게 들어갑니다",
        "보관 시 화면에 설정한 비밀번호 6자리 또는 모바일 앱 영수증 QR코드를 잃어버리지 않도록 사진을 찍어두세요"
      ],
      en: [
        "Large-sized lockers comfortably accommodate even oversized 28-inch check-in suitcases",
        "Snap a photo of your generated 6-digit passcode or QR receipt code so you never lose retrieval credentials"
      ],
      zh: [
        "中号和大号存包柜足以轻松塞进28寸大号国际托运拉杆箱",
        "存入时请务必用手机拍下屏幕显示的6位数取件密码或条形码存根以防遗忘"
      ],
      ja: [
        "大型ロッカーは28インチの大型スーツケースもすっぽり収まるサイズ設計になっています",
        "荷物を預けた際に画面に表示される6桁の暗証番号やQRコードの控えを写真に撮っておきましょう"
      ]
    },
    difficulty: "beginner",
    tags: ["물품보관함", "코인라커", "캐리어", "지하철"]
  },
  {
    id: "lei_022",
    nameKorean: "버스정류장 (BIT 버스도착안내기)",
    pronunciationRoman: "Beoseu Jeongnyujang (Bus Stop)",
    category: "leisure",
    imageUrl: "images/lei_022.jpg",
    searchQuery: "버스정류장 버스도착안내단말기 BIT 표지판 정류소 외관",
    summary: {
      ko: "실시간 버스 도착 LED 전광판 & 온열 의자 버스 정류소",
      en: "Bus Stop & Real-Time Arrival Information Display (BIT)",
      zh: "公交车站（配备实时到站LED显示屏与冬季温热长椅）",
      ja: "バス停留所（リアルタイム到着案内LED＆温熱ベンチ）"
    },
    description: {
      ko: "노선 번호별 실시간 도착 잔여 시간(분)과 혼잡도를 알려주는 디지털 전광판, 겨울철 온열 의자와 여름철 쿨링 쉼터가 결합된 첨단 스마트 버스 승강장입니다.",
      en: "State-of-the-art bus shelter equipped with digital LED screens showing exact bus arrival minutes, alongside heated winter benches.",
      zh: "配备动态LED电子显示屏实时倒计时各路公交到站分钟数，冬季还备有暖心电发热坐凳的现代化智能候车亭。",
      ja: "各路線の到着予測時間（分）と混雑状況を知らせるLED電光掲示板や、冬の温熱ベンチを備えたハイテクバス停です。"
    },
    visitTips: {
      ko: [
        "탑승할 때와 하차할 때 모두 단말기에 교통카드(티머니)를 태그해야 환승 할인 혜택을 받습니다",
        "겨울철 버스정류장 의자는 온열 기능이 켜져 있어 따뜻하게 앉아서 버스를 기다릴 수 있습니다"
      ],
      en: [
        "Tap your T-money card both when boarding AND disembarking to receive free subway/bus transfer discounts",
        "During winter, benches are electrically heated so feel free to sit and stay warm"
      ],
      zh: [
        "上下公交车时均需在刷卡机上各刷一次交通卡（T-money），才能享受30分钟内换乘免费折扣",
        "韩国冬天的公交车站长椅大多具有自动通电加热保暖功能，候车时可安心暖和入座"
      ],
      ja: [
        "乗り換え割引を受けるには、乗車時と降車時の両方で端末にT-moneyカードをタッチしてください",
        "冬の間は停留所のベンチが電熱で温められているため、暖かく座ってバスを待つことができます"
      ]
    },
    difficulty: "beginner",
    tags: ["버스", "버스정류장", "티머니", "대중교통"]
  },
  {
    id: "lei_023",
    nameKorean: "공중화장실 (개방화장실)",
    pronunciationRoman: "Gongjung Hwajangsil",
    category: "leisure",
    imageUrl: "images/lei_023.jpg",
    searchQuery: "개방화장실 공중화장실 표지판 픽토그램 외관",
    summary: {
      ko: "남녀 구분 무료 개방 공공 청결 화장실",
      en: "Public Restroom (Clean & Free Open Facility)",
      zh: "公共卫生间（男女独立免费开放洁净洗手间）",
      ja: "公衆トイレ（開放トイレ・清潔な無料トイレ）"
    },
    description: {
      ko: "지하철역 내부, 시민 공원, 구청 빌딩 등에 설치되어 누구나 무료로 이용할 수 있는 위생적이고 안전한 비데 완비 공공 개방 화장실입니다.",
      en: "Spotless, safe, and free restrooms located inside subway stations, parks, and civic buildings, complete with heated bidet seats and soap dispensers.",
      zh: "遍布地铁站内、公园和公共建筑内部，配备恒温智能马桶盖、洗手液并免费向公众开放的高标准清洁洗手间。",
      ja: "地下鉄の駅構内や公園、商業施設にあり、誰でも無料で利用できる清潔で温水洗浄便座が整った公衆トイレです。"
    },
    visitTips: {
      ko: [
        "한국의 지하철역 화장실은 대부분 개찰구 안팎에 모두 위치하여 역무원 호출 없이도 편리하게 이용할 수 있습니다",
        "사용한 화장지는 변기에 바로 넣고 물을 내려주세요 (쓰레기통 없는 화장실 문화)"
      ],
      en: [
        "Almost all metro stations have free public restrooms located near fare gates",
        "Flush used toilet paper directly down the toilet bowl—Korea strictly practices a bin-free modern plumbing culture"
      ],
      zh: [
        "首尔各大地铁站均设有免刷卡进出的公厕，如在收费闸机内也可直接使用",
        "请将使用过的卫生纸直接投入马桶内冲走（韩国普及'无垃圾桶洗手间'文明水循环）"
      ],
      ja: [
        "韓国の地下鉄駅のトイレは改札口付近に必ず設置されており、誰でも気軽に利用できます",
        "使用済みのトイレットペーパーはゴミ箱ではなく、直接便器に流してください（水洗化推進）"
      ]
    },
    difficulty: "beginner",
    tags: ["화장실", "공중화장실", "지하철", "편의시설"]
  }
];

// Write this module to disk
module.exports = { NEW_50_SIGNS };

console.log('Successfully defined all 50 new signs!');
console.log('Category breakdown:');
const counts = {};
NEW_50_SIGNS.forEach(s => counts[s.category] = (counts[s.category] || 0) + 1);
console.log(counts);
