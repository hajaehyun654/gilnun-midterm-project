import { deepFreeze, type SignId } from '../../core/model/SignItem';
import type { QuizDifficulty, QuizMode, QuizQuestion, QuizScope } from './QuizDomain';
export type QuizPhase = 'selection' | 'countdown' | 'loading' | 'question' | 'exposure' | 'occluded' | 'feedback' | 'complete';
export interface QuizSnapshot {
  readonly session: number; readonly mode: QuizMode; readonly difficulty: QuizDifficulty; readonly scope?: QuizScope;
  readonly questions: readonly QuizQuestion[]; readonly index: number; readonly phase: QuizPhase;
  readonly remaining: number; readonly correct: number; readonly score: number; readonly selected?: SignId;
  readonly paused: boolean; readonly imageReady: boolean; readonly imageError: boolean; readonly attempt: number;
  readonly photoVisible: boolean;
}
interface QuizPorts { record(id: SignId, correct: boolean, context?: { scope?: QuizScope; final: boolean }): boolean; feedback(correct: boolean): void; stopAudio(): void }
const timed = (phase: QuizPhase) => ['countdown', 'exposure', 'feedback'].includes(phase);
export class QuizSession {
  private value: QuizSnapshot = deepFreeze({ session: 0, mode: 'normal', difficulty: 'beginner', questions: [], index: 0, phase: 'selection', remaining: 0, correct: 0, score: 0, paused: true, imageReady: false, imageError: false, attempt: 0, photoVisible: false });
  private listeners = new Set<() => void>();
  private visible = false;
  private writable = false;
  private deadline = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private generation = 0;
  private answering = false;
  constructor(private readonly ports: QuizPorts, private readonly now = () => performance.now()) {}
  getSnapshot = () => this.value;
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  private publish(patch: Partial<QuizSnapshot>) { this.value = deepFreeze({ ...this.value, ...patch, paused: !this.visible || !this.writable }); this.listeners.forEach(listener => listener()); }
  private clear() { this.generation++; if (this.timer !== undefined) clearTimeout(this.timer); this.timer = undefined; }
  private run() {
    this.clear();
    if (this.value.paused || !timed(this.value.phase) || (this.value.phase === 'exposure' && !this.value.photoVisible) || (this.value.phase === 'feedback' && this.value.mode === 'normal')) return;
    this.deadline = this.now() + this.value.remaining;
    const token = this.generation;
    const tick = () => {
      if (token !== this.generation || this.value.paused) return;
      const remaining = Math.max(0, this.deadline - this.now());
      if (!remaining) { this.advance(); return; }
      this.publish({ remaining });
      // Subscribers can synchronously pause/reset the session while publishing.
      if (token === this.generation && !this.value.paused) this.timer = setTimeout(tick, Math.min(50, remaining));
    };
    this.timer = setTimeout(tick, Math.min(50, this.value.remaining));
  }
  setEnvironment = (visible: boolean, writable: boolean) => {
    if (visible === this.visible && writable === this.writable) return;
    const remaining = this.timer !== undefined ? Math.max(0, this.deadline - this.now()) : this.value.remaining;
    if (this.visible && !visible) this.ports.stopAudio();
    this.visible = visible; this.writable = writable;
    this.clear(); this.publish({ remaining }); this.run();
  };
  reset = (mode = this.value.mode, difficulty = this.value.difficulty) => {
    this.clear(); this.ports.stopAudio();
    this.publish({ session: this.value.session + 1, mode, difficulty, scope: undefined, questions: [], index: 0, phase: 'selection', remaining: 0, correct: 0, score: 0, selected: undefined, imageReady: false, imageError: false, attempt: 0, photoVisible: false });
  };
  start = (mode: QuizMode, scope: QuizScope, questions: readonly QuizQuestion[], difficulty = this.value.difficulty) => {
    this.reset(mode, difficulty);
    this.publish({ scope, questions, phase: mode === 'speed' ? 'countdown' : 'loading', remaining: mode === 'speed' ? 5000 : 0 }); this.run();
  };
  imageToken = () => `${this.value.session}:${this.value.index}:${this.value.attempt}`;
  setPhotoVisible = (token: string, photoVisible: boolean) => {
    if (token !== this.imageToken() || this.value.photoVisible === photoVisible || ['selection', 'complete'].includes(this.value.phase)) return;
    const remaining = this.timer !== undefined ? Math.max(0, this.deadline - this.now()) : this.value.remaining;
    this.clear(); this.publish({ photoVisible, remaining });
    if (this.value.phase === 'loading' && this.value.imageReady) this.reveal();
    else this.run();
  };
  photoReady = (token: string) => {
    if (token !== this.imageToken() || ['selection', 'feedback', 'complete'].includes(this.value.phase)) return;
    this.publish({ imageReady: true, imageError: false });
    if (this.value.phase === 'loading') this.reveal();
  };
  photoFailed = (token: string) => {
    if (token !== this.imageToken() || ['selection', 'complete', 'feedback'].includes(this.value.phase)) return;
    const remaining = this.timer !== undefined ? Math.max(0, this.deadline - this.now()) : this.value.remaining;
    this.clear();
    this.publish({ imageReady: false, imageError: true, phase: this.value.phase === 'countdown' ? 'countdown' : 'loading', remaining: this.value.phase === 'countdown' ? remaining : 0 }); this.run();
  };
  retryPhoto = () => { if (this.value.paused || !this.value.imageError) return; this.publish({ attempt: this.value.attempt + 1, imageError: false, imageReady: false, photoVisible: false }); };
  private reveal() {
    this.clear();
    if (this.value.mode === 'speed' && !this.value.photoVisible) { this.publish({ phase: 'loading', remaining: 0 }); return; }
    this.publish({ phase: this.value.mode === 'speed' ? 'exposure' : 'question', remaining: this.value.mode === 'speed' ? 1500 : 0 }); this.run();
  }
  replay = () => { if (!this.value.paused && this.value.phase === 'occluded' && this.value.imageReady) this.reveal(); };
  next = () => {
    if (this.value.paused || this.answering || this.value.mode !== 'normal' || this.value.phase !== 'feedback') return;
    this.advance();
  };
  answer = (selected: SignId) => {
    const state = this.value, question = state.questions[state.index];
    if (state.paused || this.answering || !question || !['question', 'exposure', 'occluded'].includes(state.phase) || !state.imageReady || !question.options.includes(selected)) return false;
    this.answering = true;
    try {
      const correct = selected === question.target;
      if (!this.ports.record(question.target, correct, { scope: state.scope, final: state.index + 1 === state.questions.length })) return false;
      this.clear();
      this.publish({ selected, phase: 'feedback', correct: state.correct + (correct ? 1 : 0), score: state.score + (correct && state.mode === 'speed' ? 100 : 0), remaining: state.mode === 'normal' ? 0 : correct ? 1400 : 1600 });
      this.ports.feedback(correct); this.run(); return true;
    } finally { this.answering = false; }
  };
  private advance() {
    this.clear();
    if (this.value.phase === 'countdown') { if (this.value.imageReady) this.reveal(); else this.publish({ phase: 'loading', remaining: 0 }); }
    else if (this.value.phase === 'exposure') this.publish({ phase: 'occluded', remaining: 0 });
    else if (this.value.phase === 'feedback') {
      this.ports.stopAudio();
      if (this.value.index + 1 === this.value.questions.length) this.publish({ phase: 'complete', remaining: 0 });
      else this.publish({ index: this.value.index + 1, selected: undefined, phase: 'loading', remaining: 0, imageReady: false, imageError: false, attempt: 0, photoVisible: false });
    }
  }
}
