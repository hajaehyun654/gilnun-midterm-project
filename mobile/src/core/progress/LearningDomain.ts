import { categories, type Category, type Language, type MissionDefinition, type SignId, type SignItem } from '../model/SignItem';
import { isDateKey, localDateKey } from './LocalDate';
import { decodeSmartReview, scheduleDecision, type SmartReviewState } from './SmartReviewDomain';
import { decodeGoals, type GoalState } from './GoalDomain';
export { isDateKey, localDateKey } from './LocalDate';

export interface UserProgress {
  readonly schemaVersion: 3;
  readonly learnedSignIds: readonly SignId[];
  readonly reviewSignIds: readonly SignId[];
  readonly learningDates: readonly string[];
  readonly smartReview?: SmartReviewState;
  readonly goals?: GoalState;
}
export interface UserSettings { readonly schemaVersion: 1; readonly language?: Language }
export interface SavedLearning { readonly progress: UserProgress; readonly settings: UserSettings }
export type DeckSource = { readonly type: 'all' } | { readonly type: 'category'; readonly category: Category }
  | { readonly type: 'review' } | { readonly type: 'mission'; readonly missionId: string };
export type Decision = 'learned' | 'review';
export const emptyProgress = (): UserProgress => ({ schemaVersion: 3, learnedSignIds: [], reviewSignIds: [], learningDates: [] });

export function recordActivity(progress: UserProgress, date = new Date()): UserProgress {
  const key = localDateKey(date);
  return progress.learningDates.includes(key) ? progress : { ...progress, learningDates: [...progress.learningDates, key].sort() };
}
export function applyDecision(progress: UserProgress, id: SignId, decision: Decision, date = new Date()): UserProgress {
  const learned = progress.learnedSignIds.filter(item => item !== id);
  const review = progress.reviewSignIds.filter(item => item !== id);
  if (decision === 'learned') learned.push(id); else review.push(id);
  return recordActivity({ ...progress, learnedSignIds: learned, reviewSignIds: review,
    smartReview: scheduleDecision(progress.smartReview, id, decision === 'learned', date) }, date);
}
export function activeDeck(signs: readonly SignItem[], missions: readonly MissionDefinition[], progress: UserProgress, source: DeckSource): readonly SignItem[] {
  const learned = new Set(progress.learnedSignIds), review = new Set(progress.reviewSignIds);
  const byId = new Map(signs.map(sign => [sign.id, sign]));
  if (source.type === 'review') return progress.reviewSignIds.flatMap(id => { const item = byId.get(id); return item ? [item] : []; });
  if (source.type === 'mission') {
    const mission = missions.find(item => item.id === source.missionId);
    return (mission?.signIds ?? []).flatMap(id => { const item = byId.get(id); return item && !learned.has(id) && !review.has(id) ? [item] : []; });
  }
  const tier = { core: 0, supplemental: 1, optional: 2 };
  return signs.filter(sign => !learned.has(sign.id) && !review.has(sign.id) && (source.type !== 'category' || sign.category === source.category))
    .sort((a, b) => tier[a.learningTier] - tier[b.learningTier]);
}
export function streak(progress: UserProgress, today = new Date()): number {
  const dates = new Set(progress.learningDates);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!dates.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (dates.has(localDateKey(cursor))) { count++; cursor.setDate(cursor.getDate() - 1); }
  return count;
}
export function summarize(signs: readonly SignItem[], missions: readonly MissionDefinition[], progress: UserProgress, today = new Date()) {
  const learned = new Set(progress.learnedSignIds), review = new Set(progress.reviewSignIds);
  const count = (items: readonly SignItem[]) => {
    const completed = items.filter(sign => learned.has(sign.id)).length;
    return { learned: completed, total: items.length, review: items.filter(sign => review.has(sign.id)).length, percent: items.length ? Math.round(completed / items.length * 100) : 0, complete: items.length > 0 && completed === items.length };
  };
  const category = Object.fromEntries(categories.map(key => [key, count(signs.filter(sign => sign.category === key))])) as Record<Category, ReturnType<typeof count>>;
  const overall = count(signs);
  const mission = missions.map(item => {
    const completed = item.signIds.filter(id => learned.has(id)).length;
    const pendingReview = item.signIds.filter(id => review.has(id)).length;
    return { missionId: item.id, learned: completed, total: item.signIds.length, review: pendingReview, isQuizUnlocked: item.signIds.length > 0 && completed === item.signIds.length && pendingReview === 0 };
  });
  return { ...overall, streak: streak(progress, today), categories: category, missions: mission,
    badges: { beginner: true, dining: category.restaurant.complete, safety: category.emergency.complete, all: overall.complete } };
}

export function decodeSaved(progressRaw: string | null, settingsRaw: string | null, validIds: ReadonlySet<string>) {
  const issues: string[] = [];
  const parse = (raw: string | null, label: string, maximum: number): Record<string, unknown> => {
    if (raw === null) return {};
    let value: unknown;
    try { value = JSON.parse(raw); } catch { issues.push(`${label}:json`); return {}; }
    if (!value || typeof value !== 'object' || Array.isArray(value)) { issues.push(`${label}:object`); return {}; }
    const object = value as Record<string, unknown>;
    if (typeof object.schemaVersion === 'number' && object.schemaVersion > maximum) throw new Error('Unsupported future storage version');
    if (!Number.isInteger(object.schemaVersion) || Number(object.schemaVersion) < 1 || Number(object.schemaVersion) > maximum) issues.push(`${label}:version`);
    return object;
  };
  const rawProgress = parse(progressRaw, 'progress', 3), rawSettings = parse(settingsRaw, 'settings', 1);
  const ids = (field: string): SignId[] => {
    const value = rawProgress[field];
    if (!Array.isArray(value)) { if (progressRaw !== null) issues.push(field); return []; }
    const result = [...new Set(value.filter((id): id is SignId => typeof id === 'string' && validIds.has(id)))];
    if (result.length !== value.length) issues.push(field);
    return result;
  };
  const reviewSignIds = ids('reviewSignIds');
  const review = new Set(reviewSignIds);
  const learned = ids('learnedSignIds');
  const learnedSignIds = learned.filter(id => !review.has(id));
  if (learnedSignIds.length !== learned.length) issues.push('overlap');
  const dateValues = rawProgress.learningDates;
  const learningDates = Array.isArray(dateValues) ? [...new Set(dateValues.filter(isDateKey))].sort() : [];
  if (progressRaw !== null && (!Array.isArray(dateValues) || dateValues.length !== learningDates.length)) issues.push('learningDates');
  const language = ['ko', 'en', 'zh', 'ja'].includes(rawSettings.language as string) ? rawSettings.language as Language : undefined;
  if (rawSettings.language !== undefined && language === undefined) issues.push('language');
  const smartReview = decodeSmartReview(rawProgress.smartReview, validIds, issues);
  const goals = decodeGoals(rawProgress.goals, validIds, issues);
  const value: SavedLearning = { progress: { schemaVersion: 3, learnedSignIds, reviewSignIds, learningDates, smartReview, goals }, settings: { schemaVersion: 1, language } };
  return { value, issues, migrated: rawProgress.schemaVersion === 1 || rawProgress.schemaVersion === 2 };
}
