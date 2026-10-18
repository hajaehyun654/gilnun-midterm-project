const en = {
  gridTitle: 'Your sign collection', gridDescription: 'Signs you have learned appear in color.',
  collected: 'Collected', uncollected: 'Not collected', collectionCount: '{learned} / {total} collected',
  collectionStatuses: 'Collected {learned} · Review {review} · New {remaining}',
  gridItemLabel: '{name}, {category}, {status}, {current} of {total}', gridPhotoMissing: 'Photo unavailable',
};
export const pokedexMessages: Record<'en' | 'ko' | 'zh' | 'ja', Record<keyof typeof en, string>> = {
  en,
  ko: {
    gridTitle: '나의 간판 도감', gridDescription: '학습한 간판은 컬러 사진으로 보여요.',
    collected: '수집 완료', uncollected: '미수집', collectionCount: '{total}개 중 {learned}개 수집',
    collectionStatuses: '수집 {learned} · 복습 {review} · 새 간판 {remaining}',
    gridItemLabel: '{name}, {category}, {status}, 전체 {total}개 중 {current}번째', gridPhotoMissing: '사진 없음',
  },
  zh: {
    gridTitle: '我的招牌图鉴', gridDescription: '学过的招牌会显示彩色照片。',
    collected: '已收集', uncollected: '未收集', collectionCount: '已收集 {learned} / {total}',
    collectionStatuses: '已收集 {learned} · 待复习 {review} · 新招牌 {remaining}',
    gridItemLabel: '{name}，{category}，{status}，第 {current} 个，共 {total} 个', gridPhotoMissing: '暂无照片',
  },
  ja: {
    gridTitle: 'マイ看板図鑑', gridDescription: '学んだ看板はカラー写真で表示されます。',
    collected: '収集済み', uncollected: '未収集', collectionCount: '{total} 件中 {learned} 件を収集',
    collectionStatuses: '収集 {learned} · 復習 {review} · 新しい看板 {remaining}',
    gridItemLabel: '{name}、{category}、{status}、全 {total} 件中 {current} 番目', gridPhotoMissing: '写真なし',
  },
};
