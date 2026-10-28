const en = {
  syntheticSignNotice: 'Composite sign image for learning',
  searchSigns: 'Search by Korean name, romanization, or meaning', searchClear: 'Clear search', searchResultCount: '{count} results',
  searchEmpty: 'No matching signs', searchEmptyHint: 'Try another word or category.',
  quizDifficulty: 'Question difficulty', quizBeginnerHint: 'Beginner: choices include different categories.',
  quizIntermediateHint: 'Intermediate: two other choices are from the same category.',
  quizAdvancedHint: 'Advanced: all choices are from the same category.',
  quizNextQuestion: 'Next question', quizShowResults: 'Show results',
};
export const improvementMessages: Record<'en' | 'ko' | 'zh' | 'ja', Record<keyof typeof en, string>> = {
  en,
  ko: {
    syntheticSignNotice: '학습용 합성 간판',
    searchSigns: '한글·로마자·뜻으로 검색', searchClear: '검색어 지우기', searchResultCount: '검색 결과 {count}개',
    searchEmpty: '검색 조건에 맞는 간판이 없어요', searchEmptyHint: '다른 검색어나 카테고리를 선택해 주세요.',
    quizDifficulty: '문제 난이도', quizBeginnerHint: '초급: 서로 다른 카테고리의 보기를 함께 제시해요.',
    quizIntermediateHint: '중급: 같은 카테고리의 오답 보기 2개를 제시해요.',
    quizAdvancedHint: '고급: 모든 보기를 같은 카테고리에서 제시해요.',
    quizNextQuestion: '다음 문제', quizShowResults: '결과 보기',
  },
  zh: {
    syntheticSignNotice: '学习用合成招牌',
    searchSigns: '按韩文、罗马字或含义搜索', searchClear: '清除搜索词', searchResultCount: '{count} 个结果',
    searchEmpty: '没有匹配的招牌', searchEmptyHint: '请尝试其他关键词或类别。',
    quizDifficulty: '题目难度', quizBeginnerHint: '初级：选项包含不同类别。',
    quizIntermediateHint: '中级：两个错误选项来自相同类别。', quizAdvancedHint: '高级：全部选项来自相同类别。',
    quizNextQuestion: '下一题', quizShowResults: '查看结果',
  },
  ja: {
    syntheticSignNotice: '学習用の合成看板',
    searchSigns: 'ハングル・ローマ字・意味で検索', searchClear: '検索語を消す', searchResultCount: '検索結果 {count} 件',
    searchEmpty: '条件に合う看板はありません', searchEmptyHint: '別のキーワードやカテゴリーを選んでください。',
    quizDifficulty: '問題の難易度', quizBeginnerHint: '初級：異なるカテゴリーの選択肢も出題します。',
    quizIntermediateHint: '中級：同じカテゴリーの不正解の選択肢が2つあります。', quizAdvancedHint: '上級：すべて同じカテゴリーから出題します。',
    quizNextQuestion: '次の問題', quizShowResults: '結果を見る',
  },
};
