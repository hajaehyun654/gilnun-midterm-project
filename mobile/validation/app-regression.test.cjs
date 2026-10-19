const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const app = path.resolve(__dirname, '..');
const signs = JSON.parse(fs.readFileSync(path.join(app, '../데이터/sample_signs.json'), 'utf8'));
const missions = JSON.parse(fs.readFileSync(path.join(app, '../데이터/missions.json'), 'utf8'));
const plain = value => JSON.parse(JSON.stringify(value));
const flush = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };

function fixture(mocks = {}) {
  let now = 0, next = 0;
  const timers = new Map(), cache = new Map();
  const context = vm.createContext({ console, __DEV__: false, performance: { now: () => now },
    setTimeout: (fn, delay = 0) => { const id = ++next; timers.set(id, { fn, at: now + delay }); return id; },
    clearTimeout: id => timers.delete(id),
  });
  function load(relative) {
    const file = path.resolve(app, relative);
    if (mocks[file]) return mocks[file];
    if (cache.has(file)) return cache.get(file).exports;
    const module = { exports: {} }; cache.set(file, module);
    const source = fs.readFileSync(file, 'utf8');
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
    const localRequire = name => {
      if (name.startsWith('.')) return load(path.resolve(path.dirname(file), name + '.ts'));
      throw new Error(`Unexpected native dependency: ${name}`);
    };
    vm.runInContext(`(function(require,module,exports){${code}\n})`, context, { filename: file })(localRequire, module, module.exports);
    return module.exports;
  }
  return { load, timers, tick(ms) {
    const end = now + ms;
    let steps = 0;
    while (true) {
      const due = [...timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
      if (!due) break;
      assert.ok(++steps < 20000, 'timer loop');
      now = due[1].at; timers.delete(due[0]); due[1].fn();
    }
    now = end;
  } };
}
function quiz(mode = 'normal', count = 2) {
  const f = fixture(), recorded = [], effects = [];
  const { QuizSession } = f.load('src/features/quiz/QuizSession.ts');
  const session = new QuizSession({ record: (id, correct) => { recorded.push({ id, correct }); return true; }, feedback: correct => effects.push(correct), stopAudio() {} });
  const questions = signs.slice(0, count).map(sign => ({ target: sign.id, options: [sign.id, 'eme_001', 'shp_001', 'lei_001'] }));
  session.setEnvironment(true, true); session.start(mode, { type: 'all' }, questions);
  return { ...f, session, recorded, effects, questions };
}
test('learning decisions are exclusive; repeated review moves to the queue tail', () => {
  const { emptyProgress, applyDecision } = fixture().load('src/core/progress/LearningDomain.ts');
  let p = applyDecision(emptyProgress(), 'res_001', 'learned');
  p = applyDecision(p, 'res_001', 'review'); p = applyDecision(p, 'res_002', 'review'); p = applyDecision(p, 'res_001', 'review');
  assert.deepEqual(plain(p.reviewSignIds), ['res_002', 'res_001']); assert.equal(p.learnedSignIds.length, 0);
  p = applyDecision(p, 'res_001', 'learned'); assert.deepEqual(plain(p.reviewSignIds), ['res_002']);
});
test('storage recovery filters corrupt IDs/dates and prioritizes review; future schema is refused', () => {
  const { decodeSaved } = fixture().load('src/core/progress/LearningDomain.ts');
  const ids = new Set(signs.map(s => s.id));
  const result = decodeSaved(JSON.stringify({ schemaVersion: 1, learnedSignIds: ['res_001', 'invalid', 'res_001'], reviewSignIds: ['res_001'], learningDates: ['2026-02-30', '2026-10-19', '2026-10-19'] }), '{bad', ids);
  assert.equal(result.value.progress.learnedSignIds.length, 0); assert.deepEqual(plain(result.value.progress.learningDates), ['2026-10-19']); assert.ok(result.issues.length >= 4);
  assert.throws(() => decodeSaved('{"schemaVersion":2}', null, ids), /future/);
});
test('deck scopes preserve mission/review order and tier priority', () => {
  const d = fixture().load('src/core/progress/LearningDomain.ts');
  const progress = d.applyDecision(d.emptyProgress(), 'res_001', 'review');
  const all = d.activeDeck(signs, missions, progress, { type: 'all' });
  assert.equal(all.length, 149); assert.ok(!all.some(s => s.id === 'res_001'));
  const ranks = { core: 0, supplemental: 1, optional: 2 };
  assert.ok(all.every((s, i) => !i || ranks[all[i - 1].learningTier] <= ranks[s.learningTier]));
  assert.deepEqual(plain(d.activeDeck(signs, missions, progress, { type: 'mission', missionId: missions[0].id }).map(s => s.id)), missions[0].signIds.filter(id => id !== 'res_001'));
});
test('badges and mission unlock are recalculated after an incorrect answer', () => {
  const d = fixture().load('src/core/progress/LearningDomain.ts');
  let p = { ...d.emptyProgress(), learnedSignIds: signs.map(s => s.id) };
  assert.equal(d.summarize(signs, missions, p).badges.all, true);
  p = d.applyDecision(p, missions[0].signIds[0], 'review');
  const result = d.summarize(signs, missions, p);
  assert.equal(result.badges.all, false); assert.equal(result.missions[0].isQuizUnlocked, false); assert.equal(result.badges.beginner, true);
});
test('streak uses today or yesterday and handles month boundaries', () => {
  const d = fixture().load('src/core/progress/LearningDomain.ts');
  const p = { ...d.emptyProgress(), learningDates: ['2026-09-29', '2026-09-30'] };
  assert.equal(d.streak(p, new Date(2026, 9, 1)), 2); assert.equal(d.streak(p, new Date(2026, 9, 2)), 0);
});
test('all quiz scopes have distinct targets and balanced, distinct options', () => {
  const { buildQuestions } = fixture().load('src/features/quiz/QuizDomain.ts');
  const scopes = [{ type: 'all' }, ...['restaurant', 'emergency', 'shopping', 'leisure'].map(category => ({ type: 'category', category })), ...missions.map(m => ({ type: 'mission', missionId: m.id }))];
  const byId = new Map(signs.map(s => [s.id, s]));
  for (let run = 0; run < 30; run++) for (const scope of scopes) {
    const questions = buildQuestions(signs, missions, scope);
    assert.equal(questions.length, scope.type === 'mission' ? missions.find(m => m.id === scope.missionId).signIds.length : 15);
    assert.equal(new Set(questions.map(q => q.target)).size, questions.length);
    for (const q of questions) {
      assert.equal(new Set(q.options).size, 4); assert.ok(q.options.includes(q.target));
      const target = byId.get(q.target);
      assert.equal(q.options.filter(id => byId.get(id).category === target.category).length, 2);
      if (scope.type === 'category') assert.equal(target.category, scope.category);
      if (scope.type === 'mission') assert.ok(missions.find(m => m.id === scope.missionId).signIds.includes(q.target));
    }
  }
});
test('normal quiz completes 15 questions with exactly one grade per question', () => {
  const f = quiz('normal', 15);
  for (const q of f.questions) {
    f.session.photoReady(f.session.imageToken()); assert.equal(f.session.answer(q.target), true); assert.equal(f.session.answer(q.target), false); f.session.next();
  }
  assert.equal(f.session.getSnapshot().phase, 'complete'); assert.equal(f.recorded.length, 15); assert.equal(f.session.getSnapshot().correct, 15); assert.equal(f.timers.size, 0);
});
test('speed quiz waits five seconds and 1.5 seconds; replay has no score penalty', () => {
  const f = quiz('speed'); f.session.photoReady(f.session.imageToken());
  f.tick(4999); assert.equal(f.session.getSnapshot().phase, 'countdown'); f.tick(1); assert.equal(f.session.getSnapshot().phase, 'exposure');
  f.tick(1500); assert.equal(f.session.getSnapshot().phase, 'occluded'); f.session.replay(); f.tick(1500);
  assert.equal(f.session.answer(f.questions[0].target), true); assert.equal(f.session.getSnapshot().score, 100);
});
for (const phase of ['countdown', 'exposure', 'feedback']) test(`pause/resume preserves remaining ${phase} time`, () => {
  const f = quiz('speed'); f.session.photoReady(f.session.imageToken());
  if (phase !== 'countdown') f.tick(5000);
  if (phase === 'feedback') f.session.answer(f.questions[0].target);
  f.tick(250); f.session.setEnvironment(false, true);
  const remaining = f.session.getSnapshot().remaining;
  f.tick(60000); assert.equal(f.session.getSnapshot().remaining, remaining);
  f.session.setEnvironment(true, true); f.tick(remaining - 1); assert.equal(f.session.getSnapshot().phase, phase); f.tick(1); assert.notEqual(f.session.getSnapshot().phase, phase);
});
test('image errors and stale callbacks never grade or reveal a different question', () => {
  const f = quiz('speed'); const old = f.session.imageToken(); f.session.photoFailed(old); f.tick(5000);
  assert.equal(f.session.getSnapshot().phase, 'loading'); assert.equal(f.session.answer(f.questions[0].target), false);
  f.session.retryPhoto(); f.session.photoReady(old); assert.equal(f.session.getSnapshot().imageReady, false);
  f.session.photoReady(f.session.imageToken()); assert.equal(f.session.getSnapshot().remaining, 1500); assert.equal(f.recorded.length, 0);
});
test('a reentrant pause during a timer notification leaves no stale timer', () => {
  const f = quiz('speed'); f.session.photoReady(f.session.imageToken()); f.tick(5000);
  let paused = false;
  f.session.subscribe(() => { if (!paused && f.session.getSnapshot().remaining < 1500) { paused = true; f.session.setEnvironment(false, true); } });
  f.tick(50); assert.equal(f.timers.size, 0);
  f.tick(60000); f.session.setEnvironment(true, true); assert.equal(f.session.getSnapshot().remaining, 1450);
});
test('storage blocks inputs; a confirmed quiz clears old Undo without changing card scope', async () => {
  const f = fixture(); const d = f.load('src/core/progress/LearningDomain.ts');
  const { LearningStore } = f.load('src/core/progress/LearningStore.ts');
  let reject = false;
  const store = new LearningStore({ restore: async () => ({ value: { progress: d.emptyProgress(), settings: { schemaVersion: 1 } }, issues: [] }), save: async () => { if (reject) throw Error('disk full'); } }, signs, missions);
  assert.equal(store.decide('res_001', 'learned'), false); await store.initialize();
  assert.equal(store.decide('res_001', 'learned'), true); assert.equal(store.decide('res_002', 'learned'), false); await store.flush();
  assert.equal(store.getSnapshot().undoCount, 1); store.selectSource({ type: 'category', category: 'restaurant' });
  reject = true; assert.equal(store.recordQuizAnswer('eme_001', false), true); await flush();
  assert.equal(store.getSnapshot().saveError, true); assert.equal(store.getSnapshot().undoCount, 0); assert.equal(store.getSnapshot().source.category, 'restaurant'); assert.equal(store.undo(), false);
  reject = false; await store.retrySave(); assert.equal(store.getSnapshot().saveError, false); assert.ok(store.getSnapshot().value.progress.reviewSignIds.includes('eme_001'));
});
test('all four language packs preserve keys and interpolation parameters', () => {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  const keys = Object.keys(messages.en).sort();
  for (const lang of ['ko', 'en', 'zh', 'ja']) {
    assert.deepEqual(Object.keys(messages[lang]).sort(), keys);
    for (const key of keys) {
      assert.ok(messages[lang][key].trim(), `${lang}.${key}`);
      const params = text => [...text.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');
      assert.equal(params(messages[lang][key]), params(messages.en[key]), `${lang}.${key}`);
    }
  }
});
test('stopping a correct-answer chime must not start pronunciation', async () => {
  const listeners = new Set(); let state = { phase: 'idle', source: null, finished: false }, spoken = 0;
  const emit = next => { state = next; [...listeners].forEach(fn => fn()); };
  const audio = { getSnapshot: () => state, subscribe: fn => { listeners.add(fn); return () => listeners.delete(fn); },
    stop: async () => { emit({ phase: 'idle', source: null, finished: false }); },
    playQuizSuccessDing: async () => emit({ phase: 'playing', source: 'sfx', finished: false }), playQuizWrongBuzzer: async () => {}, speakKorean: async () => { spoken++; } };
  const f = fixture({
    [path.join(app, 'src/core/audio/AudioService.ts')]: { audioService: audio },
    [path.join(app, 'src/core/data/signCatalog.ts')]: { signs, missions },
    [path.join(app, 'src/core/progress/LearningRuntime.ts')]: { learningStore: { recordQuizAnswer: () => true } },
  });
  const { quizSession: s } = f.load('src/features/quiz/QuizRuntime.ts');
  s.setEnvironment(true, true); s.start('normal', { type: 'all' }, [{ target: 'res_001', options: ['res_001', 'res_002', 'eme_001', 'shp_001'] }]); s.photoReady(s.imageToken()); s.answer('res_001');
  await audio.stop(); assert.equal(spoken, 0);
  s.reset(); s.start('normal', { type: 'all' }, [{ target: 'res_001', options: ['res_001'] }]); s.photoReady(s.imageToken()); s.answer('res_001');
  emit({ phase: 'idle', source: null, finished: true }); assert.equal(spoken, 1);
});
for (const mission of missions) test(`mission ${mission.id} completes its entire speed quiz`, () => {
  const f = quiz('speed');
  const questions = f.load('src/features/quiz/QuizDomain.ts').buildQuestions(signs, missions, { type: 'mission', missionId: mission.id });
  f.session.start('speed', { type: 'mission', missionId: mission.id }, questions);
  f.session.photoReady(f.session.imageToken()); f.tick(5000);
  for (const question of questions) {
    f.session.photoReady(f.session.imageToken()); f.tick(1500); assert.equal(f.session.getSnapshot().phase, 'occluded');
    assert.equal(f.session.answer(question.target), true); f.tick(1400);
  }
  assert.equal(f.session.getSnapshot().phase, 'complete'); assert.equal(f.session.getSnapshot().score, questions.length * 100); assert.equal(f.recorded.length, mission.signIds.length);
});
test('failed grade writes do not award points or play a feedback sound', () => {
  const f = fixture(); const { QuizSession } = f.load('src/features/quiz/QuizSession.ts'); let effects = 0;
  const session = new QuizSession({ record: () => false, feedback: () => { effects++; }, stopAudio() {} });
  session.setEnvironment(true, true); session.start('normal', { type: 'all' }, [{ target: 'res_001', options: ['res_001'] }]); session.photoReady(session.imageToken());
  assert.equal(session.answer('res_001'), false); assert.equal(session.getSnapshot().phase, 'question'); assert.equal(session.getSnapshot().score, 0); assert.equal(effects, 0);
});
test('a reset invalidates old image callbacks and countdowns', () => {
  const f = quiz('speed'); const old = f.session.imageToken(); f.tick(500); f.session.reset(); f.session.photoReady(old); f.tick(60000);
  assert.equal(f.session.getSnapshot().phase, 'selection'); assert.equal(f.session.getSnapshot().imageReady, false); assert.equal(f.timers.size, 0);
});
test('mission wrong answers lock new attempts while preserving the ongoing session', async () => {
  const mocks = {}, f = fixture(mocks), d = f.load('src/core/progress/LearningDomain.ts');
  const { LearningStore } = f.load('src/core/progress/LearningStore.ts');
  const mission = missions[0];
  const store = new LearningStore({ restore: async () => ({ value: { progress: { ...d.emptyProgress(), learnedSignIds: mission.signIds }, settings: { schemaVersion: 1 } }, issues: [] }), save: async () => {} }, signs, missions);
  await store.initialize();
  mocks[path.join(app, 'src/core/progress/LearningRuntime.ts')] = { learningStore: store };
  mocks[path.join(app, 'src/core/data/signCatalog.ts')] = { signs, missions };
  mocks[path.join(app, 'src/core/audio/AudioService.ts')] = { audioService: { stop: async () => {}, playQuizWrongBuzzer: async () => {}, playQuizSuccessDing: async () => {}, subscribe: () => () => {}, getSnapshot: () => ({ phase: 'idle', source: null }) } };
  const { quizSession: session, startQuiz, canStartQuiz } = f.load('src/features/quiz/QuizRuntime.ts');
  const writable = () => { const state = store.getSnapshot(); session.setEnvironment(true, !state.saving && !state.saveError); };
  store.subscribe(writable); writable(); const scope = { type: 'mission', missionId: mission.id };
  assert.equal(startQuiz(scope, 'normal'), true); session.photoReady(session.imageToken());
  const question = session.getSnapshot().questions[0]; session.answer(question.options.find(id => id !== question.target)); await store.flush();
  assert.equal(canStartQuiz(scope), false); assert.equal(startQuiz(scope), false); assert.equal(session.getSnapshot().phase, 'feedback');
  session.next(); assert.equal(session.getSnapshot().index, 1); assert.equal(session.getSnapshot().phase, 'loading');
  session.photoReady(session.imageToken()); assert.equal(session.answer(session.getSnapshot().questions[1].target), true); await store.flush();
});
