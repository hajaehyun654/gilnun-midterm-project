import type { SignId, SignItem } from '../model/SignItem';
import type { UserProgress } from './LearningDomain';
import { addCalendarDays, isDateKey, localDateKey } from './LocalDate';
import { smartReviewSummary } from './SmartReviewDomain';

export const travelMissionIds = ['restaurant_order', 'emergency_help', 'transit', 'shopping'] as const;
export type GoalPeriod = 'daily' | 'weekly' | 'monthly';
export interface DailyGoal {
  readonly date: string;
  readonly kind: 'review' | 'new' | 'rest';
  readonly target: number;
  readonly learnedIds: readonly SignId[];
  readonly eligibleIds: readonly SignId[];
  readonly complete: boolean;
}
export interface GoalState {
  readonly schemaVersion: 1;
  readonly daily?: DailyGoal;
  readonly dailyDates: readonly string[];
  readonly weeklyStarts: readonly string[];
  readonly monthly: Readonly<Record<string, { readonly missionId: string; readonly completedOn: string }>>;
}
export const emptyGoals = (): GoalState => ({ schemaVersion: 1, dailyDates: [], weeklyStarts: [], monthly: {} });
export function weekStart(date: Date): string {
  return addCalendarDays(localDateKey(date), -((date.getDay() + 6) % 7));
}
const distinctDays = (progress: UserProgress, date: Date) => {
  const today = localDateKey(date), start = weekStart(date);
  return [...new Set(progress.learningDates)].filter(day => day >= start && day <= today).length;
};

/** Freeze today's kind before counting the next accepted activity. Awards never undo progress. */
export function advanceGoals(before: UserProgress, after: UserProgress, signs: readonly SignItem[], date: Date, completedMissionId?: string): UserProgress {
  const today = localDateKey(date);
  if (!isDateKey(today)) return after;
  const state = before.goals ?? emptyGoals();
  let daily = state.daily;
  if (daily?.date !== today) {
    const review = smartReviewSummary(before, date);
    const eligibleIds = signs.filter(sign => !before.learnedSignIds.includes(sign.id) && !before.reviewSignIds.includes(sign.id)).map(sign => sign.id);
    daily = { date: today, kind: review.total > 0 ? 'review' : eligibleIds.length ? 'new' : 'rest',
      target: review.total > 0 ? review.total : Math.min(5, eligibleIds.length), learnedIds: [], eligibleIds, complete: false };
  }
  if (!daily.complete) {
    if (daily.kind === 'new') {
      const fresh = after.learnedSignIds.filter(id => daily!.eligibleIds.includes(id));
      const learnedIds = [...new Set([...daily.learnedIds, ...fresh])].slice(0, daily.target);
      daily = { ...daily, learnedIds, complete: learnedIds.length >= daily.target };
    } else if (daily.kind === 'review') {
      const review = smartReviewSummary(after, date);
      // Until a set starts, the goal follows the same pending workload as Smart
      // review. Ordinary study/quiz may clear that work before a set is created.
      // A started set still requires its own recall answers, even if its cards
      // have since been learned elsewhere. Keep the completed target afterwards.
      daily = { ...daily, target: review.total || daily.target,
        complete: review.complete || (!review.day && review.available === 0) };
    } else daily = { ...daily, complete: true };
  }
  const dailyDates = daily.complete && daily.kind !== 'rest' ? [...new Set([...state.dailyDates, today])].sort() : state.dailyDates;
  const start = weekStart(date);
  const weeklyStarts = distinctDays(after, date) >= 3 ? [...new Set([...state.weeklyStarts, start])].sort() : state.weeklyStarts;
  const month = today.slice(0, 7);
  const monthly = completedMissionId && travelMissionIds.includes(completedMissionId as typeof travelMissionIds[number]) && !state.monthly[month]
    ? { ...state.monthly, [month]: { missionId: completedMissionId, completedOn: today } } : state.monthly;
  const goals: GoalState = { schemaVersion: 1, daily, dailyDates, weeklyStarts, monthly };
  return JSON.stringify(after.goals) === JSON.stringify(goals) ? after : { ...after, goals };
}

export function goalSummary(progress: UserProgress, signs: readonly SignItem[], date = new Date()) {
  const seeded = advanceGoals(progress, progress, signs, date), state = seeded.goals!;
  const daily = state.daily!, review = smartReviewSummary(progress, date);
  const today = localDateKey(date), week = weekStart(date), month = today.slice(0, 7);
  const dailyTotal = daily.target;
  const dailyCurrent = daily.complete ? dailyTotal : daily.kind === 'review' ? review.completed : daily.learnedIds.length;
  return { today, week, month, daily: { ...daily, current: dailyCurrent, total: dailyTotal },
    weekly: { current: Math.min(3, distinctDays(progress, date)), total: 3, complete: state.weeklyStarts.includes(week) },
    monthly: { current: state.monthly[month] ? 1 : 0, total: 1, complete: !!state.monthly[month] },
    badges: { daily: state.dailyDates.length, weekly: state.weeklyStarts.length, monthly: Object.keys(state.monthly).length } };
}

const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
export function decodeGoals(value: unknown, validIds: ReadonlySet<string>, issues: string[]): GoalState | undefined {
  if (value === undefined) return undefined;
  if (!object(value)) { issues.push('goals:object'); return undefined; }
  if (typeof value.schemaVersion === 'number' && value.schemaVersion > 1) throw new Error('Unsupported future goal version');
  if (value.schemaVersion !== 1) { issues.push('goals:version'); return undefined; }
  const dates = (field: string, monday = false) => {
    const raw = value[field];
    const result = Array.isArray(raw) ? [...new Set(raw.filter((key): key is string => isDateKey(key)
      && (!monday || new Date(`${key}T12:00:00`).getDay() === 1)))].sort() : [];
    if (!Array.isArray(raw) || raw.length !== result.length) issues.push(`goals:${field}`);
    return result;
  };
  const dailyDates = dates('dailyDates'), weeklyStarts = dates('weeklyStarts', true);
  const monthly: Record<string, { missionId: string; completedOn: string }> = {};
  if (!object(value.monthly)) issues.push('goals:monthly');
  for (const [month, award] of Object.entries(object(value.monthly) ? value.monthly : {})) {
    if (isDateKey(`${month}-01`) && object(award) && isDateKey(award.completedOn) && award.completedOn.startsWith(`${month}-`)
      && travelMissionIds.includes(award.missionId as typeof travelMissionIds[number])) {
      monthly[month] = { missionId: award.missionId as string, completedOn: award.completedOn };
    } else issues.push('goals:month');
  }
  let daily: DailyGoal | undefined;
  const raw = value.daily;
  if (raw !== undefined) {
    if (object(raw) && isDateKey(raw.date) && ['new', 'review', 'rest'].includes(raw.kind as string)
      && Number.isInteger(raw.target) && Number(raw.target) >= 0 && Number(raw.target) <= 10
      && (raw.kind === 'rest' ? raw.target === 0 : Number(raw.target) > 0 && (raw.kind !== 'new' || Number(raw.target) <= 5))
      && typeof raw.complete === 'boolean' && Array.isArray(raw.learnedIds) && Array.isArray(raw.eligibleIds)) {
      const learnedIds = [...new Set(raw.learnedIds.filter((id): id is SignId => typeof id === 'string' && validIds.has(id)))].slice(0, Number(raw.target));
      const eligibleIds = [...new Set(raw.eligibleIds.filter((id): id is SignId => typeof id === 'string' && validIds.has(id)))];
      if (learnedIds.length !== raw.learnedIds.length) issues.push('goals:ids');
      if (eligibleIds.length !== raw.eligibleIds.length) issues.push('goals:eligible');
      daily = { date: raw.date, kind: raw.kind as DailyGoal['kind'], target: Number(raw.target), learnedIds, eligibleIds,
        complete: dailyDates.includes(raw.date) || (raw.kind === 'new' ? learnedIds.length >= Number(raw.target) : raw.kind === 'rest' || raw.complete) };
    } else issues.push('goals:daily');
  }
  return { schemaVersion: 1, daily, dailyDates, weeklyStarts, monthly };
}
