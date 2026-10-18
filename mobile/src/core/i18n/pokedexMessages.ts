const en = {
  gridTitle: 'Your sign collection', gridDescription: 'Signs you have learned appear in color.',
  collected: 'Collected', uncollected: 'Not collected', collectionCount: '{learned} / {total} collected',
  collectionStatuses: 'Collected {learned} · Review {review} · New {remaining}',
  collectionPercent: 'Collection {percent}%', badgesTitle: 'Your badges', badgeBeginner: 'First explorer', badgeBeginnerHint: 'Included when you begin your journey.', badgeDining: 'Food explorer', badgeDiningHint: 'Learn every Food & cafés sign.', badgeSafety: 'Safety expert', badgeSafetyHint: 'Learn every Safety, health & public services sign.', badgeAll: 'Sign master', badgeAllHint: 'Learn all 150 signs.', badgeUnlocked: 'Unlocked', badgeLocked: 'Locked', closeDetail: 'Close sign details', openDetailHint: 'Open the photo, meaning, tips, and pronunciation.',
    gridItemLabel: '{name}, {category}, {status}, {current} of {total}', gridPhotoMissing: 'Photo unavailable',
};
export const pokedexMessages: Record<'en' | 'ko' | 'zh' | 'ja', Record<keyof typeof en, string>> = {
  en,
  ko: {
    gridTitle: '나의 간판 도감', gridDescription: '학습한 간판은 컬러 사진으로 보여요.',
    collected: '수집 완료', uncollected: '미수집', collectionCount: '{total}개 중 {learned}개 수집',
    collectionStatuses: '수집 {learned} · 복습 {review} · 새 간판 {remaining}',
    collectionPercent: '수집률 {percent}%', badgesTitle: '나의 배지', badgeBeginner: '입문 탐험가', badgeBeginnerHint: '여행을 시작하는 누구에게나 기본으로 드려요.', badgeDining: '식당 정복자', badgeDiningHint: '음식·카페 간판을 모두 학습하면 열려요.', badgeSafety: '안전 마스터', badgeSafetyHint: '안전·의료·공공서비스 간판을 모두 학습하면 열려요.', badgeAll: '간판 마스터', badgeAllHint: '간판 150개를 모두 학습하면 열려요.', badgeUnlocked: '획득', badgeLocked: '잠김', closeDetail: '간판 상세정보 닫기', openDetailHint: '사진과 뜻, 이용 팁, 발음을 확인해요.',
    gridItemLabel: '{name}, {category}, {status}, 전체 {total}개 중 {current}번째', gridPhotoMissing: '사진 없음',
  },
  zh: {
    gridTitle: '我的招牌图鉴', gridDescription: '学过的招牌会显示彩色照片。',
    collected: '已收集', uncollected: '未收集', collectionCount: '已收集 {learned} / {total}',
    collectionStatuses: '已收集 {learned} · 待复习 {review} · 新招牌 {remaining}',
    collectionPercent: '收集率 {percent}%', badgesTitle: '我的徽章', badgeBeginner: '初级探索者', badgeBeginnerHint: '开始旅程即可获得。', badgeDining: '美食探索者', badgeDiningHint: '学会全部餐饮与咖啡招牌后解锁。', badgeSafety: '安全达人', badgeSafetyHint: '学会全部安全、医疗与公共服务招牌后解锁。', badgeAll: '招牌大师', badgeAllHint: '学会全部150个招牌后解锁。', badgeUnlocked: '已解锁', badgeLocked: '未解锁', closeDetail: '关闭招牌详情', openDetailHint: '查看照片、含义、使用提示并听发音。',
    gridItemLabel: '{name}，{category}，{status}，第 {current} 个，共 {total} 个', gridPhotoMissing: '暂无照片',
  },
  ja: {
    gridTitle: 'マイ看板図鑑', gridDescription: '学んだ看板はカラー写真で表示されます。',
    collected: '収集済み', uncollected: '未収集', collectionCount: '{total} 件中 {learned} 件を収集',
    collectionStatuses: '収集 {learned} · 復習 {review} · 新しい看板 {remaining}',
    collectionPercent: '収集率 {percent}%', badgesTitle: 'マイバッジ', badgeBeginner: 'はじめの探検家', badgeBeginnerHint: '旅を始める方に最初から贈られます。', badgeDining: 'グルメ探検家', badgeDiningHint: '飲食・カフェの看板をすべて覚えると獲得できます。', badgeSafety: '安全マスター', badgeSafetyHint: '安全・医療・公共サービスの看板をすべて覚えると獲得できます。', badgeAll: '看板マスター', badgeAllHint: '150件すべての看板を覚えると獲得できます。', badgeUnlocked: '獲得済み', badgeLocked: '未獲得', closeDetail: '看板の詳細を閉じる', openDetailHint: '写真、意味、利用のヒント、発音を確認します。',
    gridItemLabel: '{name}、{category}、{status}、全 {total} 件中 {current} 番目', gridPhotoMissing: '写真なし',
  },
};
