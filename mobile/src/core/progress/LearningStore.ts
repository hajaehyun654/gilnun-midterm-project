import { deepFreeze, type Language, type MissionDefinition, type SignId, type SignItem } from '../model/SignItem';
import { activeDeck, applyDecision, emptyProgress, isDateKey, localDateKey, recordActivity, summarize, type DeckSource, type Decision, type SavedLearning, type UserProgress } from './LearningDomain';
import type { LearningRepositoryPort } from './LearningRepository';
import { emptySmartReview, gradeDailyReview, seedSmartReview, smartReviewSummary, startDailyReview, type ReviewLimit, type ReviewOutcome } from './SmartReviewDomain';
import { advanceGoals, goalSummary } from './GoalDomain';

type UndoEntry = { readonly progress: UserProgress; readonly source: DeckSource; readonly signId: SignId; readonly decision: Decision };
export interface LearningSnapshot {
  readonly status: 'loading' | 'ready' | 'error';
  readonly value: SavedLearning;
  readonly source: DeckSource;
  readonly deckVersion: number;
  readonly focusSignId?: SignId;
  readonly undoCount: number;
  readonly saving: boolean;
  readonly saveError: boolean;
  readonly recovered: boolean;
}
export class LearningStore {
  private snapshot: LearningSnapshot = deepFreeze({ status: 'loading', value: { progress: emptyProgress(), settings: { schemaVersion: 1 } }, source: { type: 'all' }, deckVersion: 0, undoCount: 0, saving: false, saveError: false, recovered: false });
  private listeners = new Set<() => void>();
  private history: UndoEntry[] = [];
  private queue: Promise<void> = Promise.resolve();
  private pending = 0;
  private restoring?: Promise<void>;
  private readonly ids: ReadonlySet<string>;
  constructor(private readonly repository: LearningRepositoryPort, private readonly signs: readonly SignItem[], private readonly missions: readonly MissionDefinition[], private readonly assetsReady: () => boolean = () => true) {
    this.ids = new Set(signs.map(sign => sign.id));
  }
  getSnapshot = () => this.snapshot;
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  private publish(patch: Partial<LearningSnapshot>) {
    this.snapshot = deepFreeze({ ...this.snapshot, ...patch });
    this.listeners.forEach(listener => listener());
  }
  initialize = (): Promise<void> => {
    if (this.snapshot.status === 'ready') return Promise.resolve();
    if (this.restoring) return this.restoring;
    this.publish({ status: 'loading' });
    this.restoring = Promise.resolve().then(async () => {
      try {
        if (this.signs.length !== 150 || this.ids.size !== 150 || !this.assetsReady() || this.missions.some(mission => mission.signIds.some(id => !this.ids.has(id)))) throw new Error('Invalid bundled catalog');
        const result = await this.repository.restore(this.ids);
        const seeded = seedSmartReview(result.value.progress);
        const progress = advanceGoals(seeded, seeded, this.signs, new Date());
        const value = { ...result.value, progress };
        if (progress !== result.value.progress) await this.repository.save(value);
        this.history = [];
        this.publish({ status: 'ready', value, recovered: result.issues.length > 0, undoCount: 0, saveError: false });
      } catch { this.publish({ status: 'error' }); }
    }).finally(() => { this.restoring = undefined; });
    return this.restoring;
  };
  private persist(value: SavedLearning): Promise<void> {
    this.pending++;
    this.publish({ saving: true });
    const job = this.queue.catch(() => {}).then(() => this.repository.save(value));
    this.queue = job.then(() => {
      this.pending--;
      this.publish({ saving: this.pending > 0, saveError: false });
    }, () => {
      this.pending--;
      this.publish({ saving: this.pending > 0, saveError: true });
    });
    return job;
  }
  private canAct() { return this.snapshot.status === 'ready' && !this.snapshot.saving && !this.snapshot.saveError; }
  private commit(progress: UserProgress, patch: Partial<LearningSnapshot> = {}, date = new Date(), completedMissionId?: string, goalBase = this.snapshot.value.progress) {
    const value = { progress: advanceGoals(goalBase, progress, this.signs, date, completedMissionId), settings: this.snapshot.value.settings };
    this.publish({ value, ...patch, undoCount: this.history.length });
    void this.persist(value).catch(() => {});
  }
  getDeck = () => activeDeck(this.signs, this.missions, this.snapshot.value.progress, this.snapshot.source);
  getSummary = (date = new Date()) => summarize(this.signs, this.missions, this.snapshot.value.progress, date);
  getSmartReview = (date = new Date()) => smartReviewSummary(this.snapshot.value.progress, date);
  getGoals = (date = new Date()) => goalSummary(this.snapshot.value.progress, this.signs, date);
  setSmartReviewLimit = (limit: ReviewLimit, date = new Date()) => {
    if (!this.canAct() || ![5, 10].includes(limit) || !isDateKey(localDateKey(date)) || this.getSmartReview(date).day) return false;
    const progress = this.snapshot.value.progress;
    this.commit({ ...progress, smartReview: { ...(progress.smartReview ?? emptySmartReview()), limit } }, {}, date);
    return true;
  };
  startSmartReview = (date = new Date()) => {
    if (!this.canAct() || !isDateKey(localDateKey(date))) return false;
    const progress = startDailyReview(this.snapshot.value.progress, date);
    if (!progress) return false;
    if (progress !== this.snapshot.value.progress) {
      // A frozen set must not become unseen through an older study Undo.
      this.history = [];
      this.commit(progress, {}, date);
    }
    return true;
  };
  answerSmartReview = (id: SignId, outcome: ReviewOutcome, expectedDay: string, date = new Date()) => {
    if (!this.canAct() || !this.ids.has(id) || !isDateKey(localDateKey(date))) return false;
    const progress = gradeDailyReview(this.snapshot.value.progress, id, outcome, expectedDay, date);
    if (!progress) return false;
    // A daily grade is final, like a quiz answer, so older card Undo cannot erase it.
    this.history = [];
    this.commit(progress, { focusSignId: undefined, deckVersion: this.snapshot.deckVersion + 1 }, date);
    return true;
  };
  getUndoDecision = () => this.history.at(-1)?.decision;
  selectSource = (source: DeckSource, focusSignId?: SignId) => {
    if (!this.canAct() || !['all', 'category', 'review', 'mission'].includes(source.type)) return false;
    if (source.type === 'category' && !this.signs.some(sign => sign.category === source.category)) return false;
    if (source.type === 'mission' && !this.missions.some(mission => mission.id === source.missionId)) return false;
    if (focusSignId && !activeDeck(this.signs, this.missions, this.snapshot.value.progress, source).some(sign => sign.id === focusSignId)) return false;
    this.publish({ source, focusSignId, deckVersion: this.snapshot.deckVersion + 1 }); return true;
  };
  decide = (id: SignId, decision: Decision, date = new Date(), fromQuiz = false, completedMissionId?: string) => {
    if (!this.canAct() || !['learned', 'review'].includes(decision) || !isDateKey(localDateKey(date)) || !this.ids.has(id) || (!fromQuiz && !this.getDeck().some(sign => sign.id === id))) return false;
    // A confirmed quiz grade ends the older card Undo chain; it must not erase
    // later quiz progress or restore a card outside the previous deck's scope.
    if (fromQuiz) this.history = [];
    else this.history.push({ progress: this.snapshot.value.progress, source: this.snapshot.source, signId: id, decision });
    if (this.history.length > 150) this.history.shift();
    this.commit(applyDecision(this.snapshot.value.progress, id, decision, date), { focusSignId: undefined }, date, fromQuiz ? completedMissionId : undefined);
    return true;
  };
  recordQuizAnswer = (id: SignId, correct: boolean, date = new Date(), completedMissionId?: string) => {
    if (completedMissionId && !this.missions.some(mission => mission.id === completedMissionId && mission.signIds.includes(id))) return false;
    return this.decide(id, correct ? 'learned' : 'review', date, true, completedMissionId);
  };
  recordActivity = (date = new Date()) => {
    if (!this.canAct() || !isDateKey(localDateKey(date))) return false;
    this.commit(recordActivity(this.snapshot.value.progress, date), {}, date); return true;
  };
  undo = () => {
    if (!this.canAct()) return false;
    const previous = this.history.pop();
    if (!previous) return false;
    const current = this.snapshot.value.progress;
    const smart = current.smartReview ?? emptySmartReview();
    const cards = { ...smart.cards };
    const schedule = previous.progress.smartReview?.cards[previous.signId];
    if (schedule) cards[previous.signId] = schedule; else delete cards[previous.signId];
    // Undo only this card's schedule; keep a daily set/limit created afterwards.
    this.commit({ ...previous.progress, learningDates: current.learningDates, smartReview: { ...smart, cards }, goals: current.goals }, { source: previous.source, focusSignId: previous.signId, deckVersion: this.snapshot.deckVersion + 1 });
    return true;
  };
  restartAll = () => {
    if (!this.canAct()) return false;
    this.history = [];
    const progress = this.snapshot.value.progress, smart = progress.smartReview ?? emptySmartReview();
    const cards = Object.fromEntries(Object.entries(smart.cards).filter(([id]) => progress.reviewSignIds.includes(id as SignId)));
    // Keep earned awards; rebuild an unfinished daily plan after explicitly resetting study.
    const goals = progress.goals?.daily?.complete ? progress.goals : progress.goals ? { ...progress.goals, daily: undefined } : undefined;
    const reset = { ...progress, learnedSignIds: [], smartReview: { ...smart, cards, day: undefined }, goals };
    const replanned = advanceGoals(reset, reset, this.signs, new Date());
    // commit must use the reset plan rather than the pre-reset daily assignment.
    this.commit(replanned, { source: { type: 'all' }, focusSignId: undefined, deckVersion: this.snapshot.deckVersion + 1 }, new Date(), undefined, replanned);
    return true;
  };
  writeLanguage = async (language: Language): Promise<void> => {
    if (this.snapshot.status !== 'ready' || this.snapshot.saveError || !['ko', 'en', 'zh', 'ja'].includes(language)) throw new Error('Storage unavailable');
    const value = { ...this.snapshot.value, settings: { schemaVersion: 1 as const, language } };
    this.publish({ value });
    await this.persist(value);
  };
  retrySave = async () => {
    if (this.snapshot.status !== 'ready' || this.snapshot.saving) return;
    await this.persist(this.snapshot.value);
  };
  flush = async () => { await this.queue; if (this.snapshot.saveError) throw new Error('Pending save failed'); };
  refreshClock = () => {
    if (this.canAct()) {
      const current = this.snapshot.value.progress;
      const next = advanceGoals(current, current, this.signs, new Date());
      if (next !== current) { this.commit(next); return; }
    }
    this.publish({});
  };
}
