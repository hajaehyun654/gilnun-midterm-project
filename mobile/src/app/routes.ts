export type RootTabParamList = {
  Study: undefined;
  Missions: undefined;
  Pokedex: undefined;
  Quiz: undefined;
  Review: undefined;
};

export type TabName = keyof RootTabParamList;

export const tabDefinitions = {
  Study: { label: 'study', icon: 'albums-outline', title: 'studyTitle', description: 'studyDescription', next: 'studyNext' },
  Missions: { label: 'missions', icon: 'flag-outline', title: 'missionsTitle', description: 'missionsDescription', next: 'missionsNext' },
  Pokedex: { label: 'pokedex', icon: 'grid-outline', title: 'pokedexTitle', description: 'pokedexDescription', next: 'pokedexNext' },
  Quiz: { label: 'quiz', icon: 'help-circle-outline', title: 'quizTitle', description: 'quizDescription', next: 'quizNext' },
  Review: { label: 'review', icon: 'repeat-outline', title: 'reviewTitle', description: 'reviewDescription', next: 'reviewNext' },
} as const;
