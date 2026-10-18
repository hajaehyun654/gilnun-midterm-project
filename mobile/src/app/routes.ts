export type RootTabParamList = {
  Study: undefined;
  Missions: undefined;
  Pokedex: undefined;
  Quiz: undefined;
  Review: undefined;
};

export type TabName = keyof RootTabParamList;

export const tabDefinitions = {
  Study: { label: '학습', icon: 'albums-outline', title: '간판 한 장으로 시작해요', description: '한국의 거리에서 만나는 간판을 하나씩 알아가요.', next: '간판 카드 학습을 준비하고 있어요.' },
  Missions: { label: '미션', icon: 'flag-outline', title: '여행 상황에 맞춰 배워요', description: '식당, 쇼핑, 대중교통, 도움이 필요한 순간까지.', next: '상황별 미션을 준비하고 있어요.' },
  Pokedex: { label: '도감', icon: 'grid-outline', title: '한국의 간판을 모아봐요', description: '배운 간판을 다시 보고, 장소와 이용 방법을 익혀요.', next: '간판 도감을 준비하고 있어요.' },
  Quiz: { label: '퀴즈', icon: 'help-circle-outline', title: '얼마나 알고 있는지 확인해요', description: '간판을 보고 어떤 곳인지 떠올려 보세요.', next: '간판 퀴즈를 준비하고 있어요.' },
  Review: { label: '복습 목록', icon: 'repeat-outline', title: '헷갈렸던 간판을 다시 봐요', description: '모르는 간판을 모아, 내 속도로 반복해서 배워요.', next: '저장한 복습 간판이 여기에 표시돼요.' },
} as const;
