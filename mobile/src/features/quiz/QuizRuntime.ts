import { audioService } from '../../core/audio/AudioService';
import { missions, signs } from '../../core/data/signCatalog';
import { learningStore } from '../../core/progress/LearningRuntime';
import { buildQuestions, type QuizDifficulty, type QuizMode, type QuizScope } from './QuizDomain';
import { QuizSession } from './QuizSession';
let cancelFeedbackVoice: (() => void) | undefined;
function feedback(correct: boolean) {
  cancelFeedbackVoice?.();
  if (correct) {
    let heardEffect = false;
    const unsubscribe = audioService.subscribe(() => {
      const audio = audioService.getSnapshot();
      if (audio.source === 'sfx') heardEffect = true;
      else if (heardEffect) {
        unsubscribe(); cancelFeedbackVoice = undefined;
        const state = quizSession.getSnapshot();
        const sign = signs.find(item => item.id === state.questions[state.index]?.target);
        if (audio.phase === 'idle' && audio.finished && state.phase === 'feedback' && sign) void audioService.speakKorean(sign.nameKorean, sign.id).catch(() => {});
      }
    });
    cancelFeedbackVoice = unsubscribe;
  }
  void (correct ? audioService.playQuizSuccessDing() : audioService.playQuizWrongBuzzer()).catch(() => {});
}
export const quizSession = new QuizSession({
  record: (id, correct, context) => learningStore.recordQuizAnswer(id, correct, new Date(),
    context?.final && context.scope?.type === 'mission' ? context.scope.missionId : undefined),
  feedback,
  stopAudio: () => { cancelFeedbackVoice?.(); cancelFeedbackVoice = undefined; void audioService.stop().catch(() => {}); },
});
export function canStartQuiz(scope: QuizScope) {
  const state = learningStore.getSnapshot();
  return state.status === 'ready' && !state.saving && !state.saveError && (scope.type !== 'mission' || learningStore.getSummary().missions.some(item => item.missionId === scope.missionId && item.isQuizUnlocked));
}
export function startQuiz(scope: QuizScope, mode = quizSession.getSnapshot().mode): boolean {
  if (!canStartQuiz(scope)) return false;
  const questions = buildQuestions(signs, missions, scope, Math.random, quizSession.getSnapshot().difficulty);
  quizSession.start(mode, scope, questions); return true;
}
export function changeQuizDifficulty(difficulty: QuizDifficulty) {
  const state = quizSession.getSnapshot();
  if (!canStartQuiz({ type: 'all' }) || !['selection', 'complete'].includes(state.phase)) return;
  quizSession.reset(state.mode, difficulty);
}
export function changeQuizMode(mode: QuizMode) {
  if (!canStartQuiz({ type: 'all' })) return;
  const state = quizSession.getSnapshot();
  if (state.mode === mode) return;
  if (!state.scope || !startQuiz(state.scope, mode)) quizSession.reset(mode);
}
