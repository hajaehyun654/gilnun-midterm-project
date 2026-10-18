import type { Category, MissionDefinition, SignId, SignItem } from '../../core/model/SignItem';
export type QuizMode = 'normal' | 'speed';
export type QuizScope = { type: 'all' } | { type: 'category'; category: Category } | { type: 'mission'; missionId: string };
export interface QuizQuestion { readonly target: SignId; readonly options: readonly SignId[] }
function shuffled<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
  return copy;
}
export function buildQuestions(signs: readonly SignItem[], missions: readonly MissionDefinition[], scope: QuizScope, random = Math.random): readonly QuizQuestion[] {
  const mission = scope.type === 'mission' ? missions.find(item => item.id === scope.missionId) : undefined;
  const pool = scope.type === 'mission' ? (mission?.signIds ?? []).map(id => signs.find(sign => sign.id === id)).filter((sign): sign is SignItem => !!sign)
    : signs.filter(sign => scope.type === 'all' || sign.category === scope.category);
  if (!pool.length) throw new Error('Empty quiz scope');
  return shuffled(pool, random).slice(0, 15).map(target => {
    const same = shuffled(signs.filter(sign => sign.id !== target.id && sign.category === target.category), random).slice(0, 1);
    const other = shuffled(signs.filter(sign => sign.category !== target.category), random).slice(0, 2);
    if (same.length !== 1 || other.length !== 2) throw new Error('Insufficient quiz options');
    return { target: target.id, options: shuffled([target, ...same, ...other], random).map(sign => sign.id) };
  });
}
