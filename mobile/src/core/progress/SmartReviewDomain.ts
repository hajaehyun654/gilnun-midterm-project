import type { SignId } from '../model/SignItem';
import type { UserProgress } from './LearningDomain';
import { addCalendarDays, isDateKey, localDateKey } from './LocalDate';

export type ReviewLimit = 5 | 10;
export type ReviewOutcome = 'remembered' | 'forgotten';
export interface ReviewSchedule {
  readonly stage: number;
  readonly dueOn: string;
  readonly lastReviewedOn?: string;
  readonly forgottenCount: number;
}
export interface DailyReview {
  readonly date: string;
  readonly limit: ReviewLimit;
  readonly ids: readonly SignId[];
  readonly outcomes: Readonly<Partial<Record<SignId, ReviewOutcome>>>;
}
export interface SmartReviewState {
  readonly schemaVersion: 1;
  readonly limit: ReviewLimit;
  readonly cards: Readonly<Partial<Record<SignId, ReviewSchedule>>>;
  readonly day?: DailyReview;
}
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30] as const;
export const emptySmartReview = (): SmartReviewState => ({ schemaVersion: 1, limit: 5, cards: {} });

export function seedSmartReview(progress: UserProgress, date = new Date()): UserProgress {
  const today = localDateKey(date);
  const current = progress.smartReview ?? emptySmartReview();
  const cards = { ...current.cards };
  let changed = !progress.smartReview;
  for (const id of progress.learnedSignIds) if (!cards[id]) {
    cards[id] = { stage: 0, dueOn: addCalendarDays(today, 1), forgottenCount: 0 }; changed = true;
  }
  for (const id of progress.reviewSignIds) if (!cards[id]) {
    cards[id] = { stage: 0, dueOn: today, forgottenCount: 0 }; changed = true;
  }
  return changed ? { ...progress, smartReview: { ...current, cards } } : progress;
}

// Ordinary study/quiz grades initialize or reset schedules; only a smart-review
// recall advances an interval. Seeing a card again does not prove spaced recall.
export function scheduleDecision(state: SmartReviewState | undefined, id: SignId, learned: boolean, date: Date): SmartReviewState {
  const current = state ?? emptySmartReview(), today = localDateKey(date);
  const previous = current.cards[id];
  const tomorrow = addCalendarDays(today, 1);
  const dueOn = learned ? (previous && previous.dueOn > tomorrow ? previous.dueOn : tomorrow)
    : previous?.lastReviewedOn && previous.lastReviewedOn >= today ? tomorrow : today;
  const card: ReviewSchedule = {
    stage: learned ? previous?.stage ?? 0 : 0, dueOn,
    lastReviewedOn: previous?.lastReviewedOn,
    forgottenCount: previous?.forgottenCount ?? 0,
  };
  return { ...current, cards: { ...current.cards, [id]: card } };
}

export function smartReviewSummary(progress: UserProgress, date = new Date()) {
  const today = localDateKey(date), state = progress.smartReview ?? emptySmartReview();
  const reviewIds = new Set(progress.reviewSignIds);
  const knownIds = [...new Set([...progress.reviewSignIds, ...progress.learnedSignIds])];
  const candidates = knownIds.filter(id => {
    const card = state.cards[id];
    return card ? card.dueOn <= today && (!card.lastReviewedOn || card.lastReviewedOn < today) : reviewIds.has(id);
  }).sort((a, b) => Number(reviewIds.has(b)) - Number(reviewIds.has(a))
    || (state.cards[a]?.dueOn ?? today).localeCompare(state.cards[b]?.dueOn ?? today)
    || (state.cards[b]?.forgottenCount ?? 0) - (state.cards[a]?.forgottenCount ?? 0)
    || knownIds.indexOf(a) - knownIds.indexOf(b));
  const day = state.day?.date === today ? state.day : undefined;
  const done = day ? day.ids.filter(id => day.outcomes[id] !== undefined) : [];
  const remembered = done.filter(id => day?.outcomes[id] === 'remembered').length;
  const pending = day?.ids.filter(id => day.outcomes[id] === undefined) ?? [];
  const currentId = pending[0];
  const reason = currentId && reviewIds.has(currentId) ? 'practice'
    : currentId && (state.cards[currentId]?.dueOn ?? today) < today ? 'overdue' : 'scheduled';
  return { today, limit: state.limit, day, available: candidates.length, candidates,
    total: day?.ids.length ?? Math.min(state.limit, candidates.length), completed: done.length,
    remembered, forgotten: done.length - remembered, currentId, reason,
    complete: !!day && day.ids.length > 0 && pending.length === 0 };
}

export function startDailyReview(progress: UserProgress, date: Date): UserProgress | undefined {
  const seeded = seedSmartReview(progress, date), summary = smartReviewSummary(seeded, date);
  if (summary.day) return seeded;
  if (!summary.available) return undefined;
  const state = seeded.smartReview!;
  return { ...seeded, smartReview: { ...state, day: { date: summary.today, limit: state.limit, ids: summary.candidates.slice(0, state.limit), outcomes: {} } } };
}

export function gradeDailyReview(progress: UserProgress, id: SignId, outcome: ReviewOutcome, expectedDay: string, date: Date): UserProgress | undefined {
  const summary = smartReviewSummary(progress, date);
  const state = progress.smartReview, day = summary.day;
  if (!state || !day || day.date !== expectedDay || summary.currentId !== id || !['remembered', 'forgotten'].includes(outcome)) return undefined;
  const previous = state.cards[id] ?? { stage: 0, dueOn: summary.today, forgottenCount: 0 };
  const stage = outcome === 'remembered' ? Math.min(previous.stage + 1, REVIEW_INTERVALS.length - 1) : 0;
  const card: ReviewSchedule = { stage, dueOn: addCalendarDays(summary.today, REVIEW_INTERVALS[stage]),
    lastReviewedOn: summary.today, forgottenCount: previous.forgottenCount + (outcome === 'forgotten' ? 1 : 0) };
  const learnedSignIds = progress.learnedSignIds.filter(item => item !== id), reviewSignIds = progress.reviewSignIds.filter(item => item !== id);
  if (outcome === 'remembered') learnedSignIds.push(id); else reviewSignIds.push(id);
  return { ...progress, learnedSignIds, reviewSignIds,
    learningDates: [...new Set([...progress.learningDates, summary.today])].sort(),
    smartReview: { ...state, cards: { ...state.cards, [id]: card }, day: { ...day, outcomes: { ...day.outcomes, [id]: outcome } } } };
}

const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
export function decodeSmartReview(value: unknown, validIds: ReadonlySet<string>, issues: string[]): SmartReviewState | undefined {
  if (value === undefined) return undefined;
  if (!object(value)) { issues.push('smartReview:object'); return undefined; }
  if (typeof value.schemaVersion === 'number' && value.schemaVersion > 1) throw new Error('Unsupported future smart review version');
  if (value.schemaVersion !== 1) { issues.push('smartReview:version'); return undefined; }
  const limit: ReviewLimit = value.limit === 10 ? 10 : 5;
  if (value.limit !== 5 && value.limit !== 10) issues.push('smartReview:limit');
  const cards: Partial<Record<SignId, ReviewSchedule>> = {};
  if (!object(value.cards)) issues.push('smartReview:cards');
  for (const [id, raw] of Object.entries(object(value.cards) ? value.cards : {})) {
    if (!validIds.has(id) || !object(raw) || !Number.isInteger(raw.stage) || Number(raw.stage) < 0 || Number(raw.stage) > 4
      || !isDateKey(raw.dueOn) || !Number.isSafeInteger(raw.forgottenCount) || Number(raw.forgottenCount) < 0
      || (raw.lastReviewedOn !== undefined && !isDateKey(raw.lastReviewedOn))) { issues.push(`smartReview:card:${id}`); continue; }
    cards[id as SignId] = { stage: Number(raw.stage), dueOn: raw.dueOn, lastReviewedOn: raw.lastReviewedOn as string | undefined, forgottenCount: Number(raw.forgottenCount) };
  }
  let day: DailyReview | undefined;
  if (value.day !== undefined) {
    const raw = value.day;
    if (object(raw) && isDateKey(raw.date) && (raw.limit === 5 || raw.limit === 10) && Array.isArray(raw.ids) && object(raw.outcomes)) {
      const ids = [...new Set(raw.ids.filter((id): id is SignId => typeof id === 'string' && validIds.has(id)))].slice(0, raw.limit);
      const outcomes: Partial<Record<SignId, ReviewOutcome>> = {};
      for (const id of ids) {
        if (raw.outcomes[id] === 'remembered' || raw.outcomes[id] === 'forgotten') outcomes[id] = raw.outcomes[id];
        else if (raw.outcomes[id] !== undefined) issues.push('smartReview:outcome');
      }
      // A valid same-day card timestamp also prevents replay if its outcome map was damaged.
      for (const id of ids) if (!outcomes[id] && cards[id]?.lastReviewedOn === raw.date) {
        outcomes[id] = cards[id]?.stage === 0 ? 'forgotten' : 'remembered'; issues.push('smartReview:recoveredOutcome');
      }
      if (ids.length !== raw.ids.length || Object.keys(raw.outcomes).some(id => !ids.includes(id as SignId))) issues.push('smartReview:dayIds');
      day = ids.length ? { date: raw.date, limit: raw.limit, ids, outcomes } : undefined;
      if (!ids.length) issues.push('smartReview:emptyDay');
    } else issues.push('smartReview:day');
  }
  return { schemaVersion: 1, limit, cards, day };
}
