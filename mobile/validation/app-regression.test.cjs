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
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    const localRequire = name => {
      if (Object.hasOwn(mocks, name)) return mocks[name];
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
  session.setPhotoVisible(session.imageToken(), true);
  return { ...f, session, recorded, effects, questions };
}

function goalsFixture() {
  const f = fixture();
  return { ...f, g: f.load('src/core/progress/GoalDomain.ts'), d: f.load('src/core/progress/LearningDomain.ts'), s: f.load('src/core/progress/SmartReviewDomain.ts') };
}
test('daily new-sign goals freeze their pool, count unique learning, and survive review then learning', () => {
  const { g, d } = goalsFixture(), date = reviewDate('2026-10-22');
  let p = g.advanceGoals(d.emptyProgress(), d.emptyProgress(), signs, date);
  assert.equal(p.goals.daily.kind, 'new'); assert.equal(p.goals.daily.target, 5);
  const apply = (id, decision) => { p = g.advanceGoals(p, d.applyDecision(p, id, decision, date), signs, date); };
  apply('res_001', 'review'); assert.equal(g.goalSummary(p, signs, date).daily.current, 0);
  apply('res_001', 'learned'); apply('res_001', 'review'); apply('res_001', 'learned');
  assert.equal(g.goalSummary(p, signs, date).daily.current, 1);
  for (let i = 2; i <= 5; i++) apply(`res_00${i}`, 'learned');
  assert.equal(g.goalSummary(p, signs, date).daily.complete, true);
  apply('res_002', 'review'); assert.equal(p.goals.dailyDates.length, 1);
  assert.equal(g.goalSummary(p, signs, date).daily.complete, true);
});
test('daily goals prefer smart review and either recall outcome counts toward completion', () => {
  const { g, d, s } = goalsFixture(), date = reviewDate('2026-10-22');
  let p = s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ['res_001', 'res_002'] }, date);
  p = g.advanceGoals(p, p, signs, date); assert.equal(p.goals.daily.kind, 'review');
  p = s.startDailyReview(p, date);
  const first = s.gradeDailyReview(p, 'res_001', 'forgotten', '2026-10-22', date);
  p = g.advanceGoals(p, first, signs, date); assert.equal(g.goalSummary(p, signs, date).daily.current, 1);
  p = g.advanceGoals(p, s.gradeDailyReview(p, 'res_002', 'remembered', '2026-10-22', date), signs, date);
  assert.equal(p.goals.daily.complete, true); assert.deepEqual(plain(p.goals.dailyDates), ['2026-10-22']);
});
test('daily review total follows the frozen smart set when its limit is changed before starting', () => {
  const { g, d, s } = goalsFixture(), date = reviewDate('2026-10-22');
  let p = s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: signs.slice(0, 10).map(x => x.id) }, date);
  p = g.advanceGoals(p, p, signs, date);
  p = { ...p, smartReview: { ...p.smartReview, limit: 10 } }; p = s.startDailyReview(p, date);
  assert.equal(g.goalSummary(p, signs, date).daily.total, 10);
});
test('QA-018: unstarted review goal totals follow both limit changes and smaller due pools', async () => {
  const { d, s } = goalsFixture(), date = new Date();
  for (const count of [3, 6, 12]) {
    const p = s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: signs.slice(0, count).map(x => x.id) }, date);
    const { store } = await smartStore(p);
    for (const limit of [10, 5, 10]) {
      assert.equal(store.setSmartReviewLimit(limit, date), true); await store.flush();
      assert.equal(store.getGoals(date).daily.total, Math.min(limit, count));
      assert.equal(store.getGoals(date).daily.total, store.getSmartReview(date).total);
    }
  }
});
test('QA-018: started and completed review goal totals stay fixed through reset and limit changes', async () => {
  const { d, s } = goalsFixture(), date = new Date(), today = d.localDateKey(date), ids = signs.slice(0, 6).map(x => x.id);
  const { store } = await smartStore(s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ids }, date));
  store.setSmartReviewLimit(10, date); await store.flush(); store.startSmartReview(date); await store.flush();
  assert.equal(store.setSmartReviewLimit(5, date), false); assert.equal(store.getGoals(date).daily.total, 6);
  for (const id of ids) { store.answerSmartReview(id, 'remembered', today, date); await store.flush(); }
  assert.equal(store.getGoals(date).daily.complete, true);
  store.restartAll(); await store.flush(); store.setSmartReviewLimit(5, date); await store.flush();
  assert.equal(store.getGoals(date).daily.total, 6); assert.equal(store.getGoals(date).daily.current, 6);
  assert.equal(store.getGoals(date).badges.daily, 1);
});
test('QA-019: ordinary review can finish an unstarted daily review goal and survives save, restore and Undo', async () => {
  const { d, s } = goalsFixture(), date = new Date(), ids = signs.slice(0, 6).map(x => x.id); let disk;
  const { store } = await smartStore(s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ids }, date), async value => { disk = plain(value); });
  store.selectSource({ type: 'review' });
  for (const id of ids) { assert.equal(store.decide(id, 'learned', date), true); await store.flush(); }
  assert.equal(store.getSmartReview(date).available, 0); assert.equal(store.getSmartReview(date).day, undefined);
  assert.equal(store.getGoals(date).daily.complete, true); assert.equal(store.getGoals(date).badges.daily, 1);
  const restored = await smartStore(disk.progress); assert.equal(restored.store.getGoals(date).daily.complete, true);
  assert.equal(store.undo(), true); await store.flush();
  assert.equal(store.getSmartReview(date).available, 1); assert.equal(store.getGoals(date).daily.complete, true);
  assert.equal(store.getGoals(date).badges.daily, 1);
});
test('QA-019: partial ordinary review updates the pending target and leaves a completable smart set', async () => {
  const { d, s } = goalsFixture(), date = new Date(), today = d.localDateKey(date), ids = signs.slice(0, 6).map(x => x.id);
  const { store } = await smartStore(s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ids }, date));
  store.selectSource({ type: 'review' });
  for (const id of ids.slice(0, 2)) { store.decide(id, 'learned', date); await store.flush(); }
  assert.equal(store.getGoals(date).daily.complete, false); assert.equal(store.getGoals(date).daily.total, 4);
  assert.equal(store.startSmartReview(date), true); await store.flush();
  for (const id of ids.slice(2)) { store.answerSmartReview(id, 'forgotten', today, date); await store.flush(); }
  assert.equal(store.getGoals(date).daily.current, 4); assert.equal(store.getGoals(date).daily.total, 4);
  assert.equal(store.getGoals(date).daily.complete, true); assert.equal(store.getGoals(date).badges.daily, 1);
});
test('QA-019: ordinary quiz correct answers also finish the unstarted goal, while wrong answers do not', async () => {
  const { d, s } = goalsFixture(), date = new Date(), ids = signs.slice(0, 6).map(x => x.id); let disk;
  const { store } = await smartStore(s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ids }, date), async value => { disk = plain(value); });
  for (const id of ids) { store.recordQuizAnswer(id, false, date); await store.flush(); }
  assert.equal(store.getGoals(date).daily.complete, false);
  for (const id of ids) { store.recordQuizAnswer(id, true, date); await store.flush(); }
  assert.equal(store.getGoals(date).daily.complete, true); assert.equal(store.getGoals(date).badges.daily, 1);
  const restored = await smartStore(disk.progress); assert.equal(restored.store.getGoals(date).daily.complete, true);
});
test('QA-019: a previously stuck saved goal recovers on load, but started sets still require every recall answer', async () => {
  const { g, d, s } = goalsFixture(), date = new Date(), today = d.localDateKey(date), ids = signs.slice(0, 2).map(x => x.id);
  let p = s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ids }, date); p = g.advanceGoals(p, p, signs, date);
  for (const id of ids) p = d.applyDecision(p, id, 'learned', date);
  assert.equal(p.goals.daily.complete, false);
  const restored = await smartStore(p); assert.equal(restored.store.getGoals(date).daily.complete, true);
  const { store } = await smartStore(s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ids }, date));
  store.startSmartReview(date); await store.flush();
  for (const id of ids) { store.recordQuizAnswer(id, true, date); await store.flush(); }
  assert.equal(store.getSmartReview(date).available, 0); assert.equal(store.getGoals(date).daily.complete, false);
  assert.equal(store.getGoals(date).daily.total, 2);
  for (const id of ids) { store.answerSmartReview(id, 'forgotten', today, date); await store.flush(); }
  assert.equal(store.getGoals(date).daily.complete, true); assert.equal(store.getGoals(date).badges.daily, 1);
});
test('daily goals use fewer remaining new signs and rest does not award an unearned badge', () => {
  const { g, d, s } = goalsFixture(), date = reviewDate('2026-10-22');
  let p = s.seedSmartReview({ ...d.emptyProgress(), learnedSignIds: signs.slice(2).map(x => x.id) }, date);
  p = g.advanceGoals(p, p, signs, date); assert.equal(p.goals.daily.target, 2);
  let all = s.seedSmartReview({ ...d.emptyProgress(), learnedSignIds: signs.map(x => x.id) }, date);
  all = g.advanceGoals(all, all, signs, date);
  assert.equal(all.goals.daily.kind, 'rest'); assert.equal(all.goals.daily.complete, true); assert.equal(all.goals.dailyDates.length, 0);
});
test('weekly goals use Monday calendar boundaries and distinct actual activity dates', () => {
  const { g, d } = goalsFixture(), date = reviewDate('2026-10-25');
  let p = { ...d.emptyProgress(), learningDates: ['2026-10-18', '2026-10-19', '2026-10-19', '2026-10-21', '2026-10-25', '2026-10-26'] };
  p = g.advanceGoals(p, p, signs, date);
  assert.equal(g.weekStart(date), '2026-10-19'); assert.equal(g.goalSummary(p, signs, date).weekly.current, 3);
  assert.equal(g.goalSummary(p, signs, date).weekly.complete, true);
  const monday = reviewDate('2026-10-26'), next = g.advanceGoals(p, p, signs, monday);
  assert.equal(g.goalSummary(next, signs, monday).weekly.complete, false); assert.equal(g.goalSummary(next, signs, monday).weekly.current, 1);
  assert.equal(next.goals.weeklyStarts.length, 1);
});
test('month rollover preserves learning and awards while resetting the monthly objective', () => {
  const { g, d } = goalsFixture(); let p = d.applyDecision(d.emptyProgress(), 'res_001', 'learned', reviewDate('2026-12-31'));
  p = g.advanceGoals(p, p, signs, reviewDate('2026-12-31'), 'transit');
  assert.equal(g.goalSummary(p, signs, reviewDate('2026-12-31')).monthly.complete, true);
  const next = g.advanceGoals(p, p, signs, reviewDate('2027-01-01'));
  assert.equal(g.goalSummary(next, signs, reviewDate('2027-01-01')).monthly.complete, false);
  assert.deepEqual(plain(next.learnedSignIds), ['res_001']); assert.equal(Object.keys(next.goals.monthly).length, 1);
  assert.equal(g.weekStart(reviewDate('2027-01-01')), '2026-12-28');
});
test('monthly awards accept known missions once per month and ignore invalid IDs', () => {
  const { g, d } = goalsFixture(), date = reviewDate('2026-10-22');
  let p = g.advanceGoals(d.emptyProgress(), d.emptyProgress(), signs, date, 'invalid'); assert.equal(Object.keys(p.goals.monthly).length, 0);
  p = g.advanceGoals(p, p, signs, date, missions[0].id); p = g.advanceGoals(p, p, signs, date, missions[1].id);
  assert.equal(p.goals.monthly['2026-10'].missionId, missions[0].id); assert.equal(Object.keys(p.goals.monthly).length, 1);
  assert.deepEqual(plain(g.travelMissionIds), missions.map(x => x.id));
});
test('v2 migration preserves smart schedules, daily set, language and original progress', async () => {
  const { d, s } = goalsFixture(), date = reviewDate('2026-10-22');
  const p = s.startDailyReview(s.seedSmartReview({ ...d.emptyProgress(), reviewSignIds: ['res_001'], learningDates: ['2026-10-19'] }, date), date);
  const raw = { ...plain(p), schemaVersion: 2 }, f = repositoryFixture(JSON.stringify(raw));
  const result = await f.repository.restore(new Set(signs.map(x => x.id)));
  assert.equal(result.issues.length, 0); assert.equal(result.value.progress.schemaVersion, 3); assert.equal(result.value.settings.language, 'zh');
  assert.deepEqual(plain(result.value.progress.smartReview), raw.smartReview);
  assert.deepEqual(plain(result.value.progress.reviewSignIds), raw.reviewSignIds); assert.deepEqual(plain(result.value.progress.learningDates), raw.learningDates);
});
test('goal decoder filters corrupt records and refuses future versions', () => {
  const { g } = goalsFixture(), issues = [];
  const result = g.decodeGoals({ schemaVersion: 1, dailyDates: ['2026-10-22', 'bad', '2026-10-22'], weeklyStarts: ['2026-10-19', '2026-10-20'],
    monthly: { '2026-10': { missionId: 'transit', completedOn: '2026-10-22' }, '2026-11': { missionId: 'invalid', completedOn: '2026-11-01' } },
    daily: { date: '2026-10-22', kind: 'new', target: 99, learnedIds: [], eligibleIds: [], complete: false } }, new Set(signs.map(x => x.id)), issues);
  assert.equal(result.daily, undefined); assert.equal(result.dailyDates.length, 1); assert.equal(result.weeklyStarts.length, 1); assert.equal(Object.keys(result.monthly).length, 1);
  assert.ok(issues.length >= 4); assert.throws(() => g.decodeGoals({ schemaVersion: 2 }, new Set(), []), /future/);
});
test('goal state round trips without duplicate achievements or damaged input warnings', () => {
  const { g, d } = goalsFixture(), date = reviewDate('2026-10-22'); let p = g.advanceGoals(d.emptyProgress(), d.emptyProgress(), signs, date);
  for (const sign of signs.slice(0, 5)) p = g.advanceGoals(p, d.applyDecision(p, sign.id, 'learned', date), signs, date);
  const decoded = d.decodeSaved(JSON.stringify(p), '{"schemaVersion":1,"language":"ko"}', new Set(signs.map(x => x.id)));
  assert.equal(decoded.issues.length, 0); assert.deepEqual(plain(decoded.value.progress.goals), plain(p.goals));
  assert.equal(g.advanceGoals(decoded.value.progress, decoded.value.progress, signs, date).goals.dailyDates.length, 1);
});
test('store persists goal progress with learning, preserves it across Undo, and retries failed writes', async () => {
  const { d } = goalsFixture(); let fail = false, disk;
  const { store } = await smartStore(d.emptyProgress(), async value => { if (fail) throw Error('full'); disk = plain(value); });
  const date = new Date(); assert.equal(store.decide('res_001', 'learned', date), true); await store.flush();
  assert.equal(disk.progress.goals.daily.learnedIds.length, 1);
  assert.equal(store.undo(), true); await store.flush(); assert.equal(store.getGoals(date).daily.current, 1);
  assert.equal(store.decide('res_001', 'learned', date), true); await store.flush(); assert.equal(store.getGoals(date).daily.current, 1);
  fail = true; assert.equal(store.decide('res_002', 'learned', date), true); await flush();
  assert.equal(store.getSnapshot().saveError, true); assert.equal(store.decide('res_003', 'learned', date), false);
  fail = false; await store.retrySave(); assert.equal(disk.progress.goals.daily.learnedIds.length, 2);
});
test('mission quiz awards share the accepted last-answer save, even when the final answer is wrong', async () => {
  const { d } = goalsFixture(), mission = missions[0], date = new Date(); let disk;
  const { store } = await smartStore({ ...d.emptyProgress(), learnedSignIds: mission.signIds }, async value => { disk = plain(value); });
  assert.equal(store.recordQuizAnswer(mission.signIds[0], false, date), true); await store.flush(); assert.equal(store.getGoals(date).monthly.complete, false);
  assert.equal(store.recordQuizAnswer(mission.signIds.at(-1), false, date, mission.id), true); await store.flush();
  assert.equal(store.getGoals(date).monthly.complete, true); assert.equal(disk.progress.goals.monthly[d.localDateKey(date).slice(0, 7)].missionId, mission.id);
  assert.equal(store.recordQuizAnswer('res_001', true, date, 'invalid'), false);
  const restored = await smartStore(disk.progress); assert.equal(restored.store.getGoals(date).monthly.complete, true);
});
test('quiz passes final-answer mission context once and partial or paused quizzes cannot complete goals', () => {
  const f = fixture(), records = [], { QuizSession } = f.load('src/features/quiz/QuizSession.ts');
  const q = new QuizSession({ record: (...args) => { records.push(args); return true; }, feedback() {}, stopAudio() {} });
  q.setEnvironment(true, true); q.start('normal', { type: 'mission', missionId: 'transit' }, signs.slice(0, 2).map(x => ({ target: x.id, options: [x.id, 'eme_001', 'shp_001', 'lei_001'] })));
  q.photoReady(q.imageToken()); q.answer('res_001'); assert.equal(records[0][2].final, false); q.next();
  q.photoReady(q.imageToken()); q.setEnvironment(false, true); assert.equal(q.answer('res_002'), false);
  q.setEnvironment(true, true); assert.equal(q.answer('res_002'), true); assert.equal(q.answer('res_002'), false);
  assert.equal(records.length, 2); assert.equal(records[1][2].scope.missionId, 'transit'); assert.equal(records[1][2].final, true);
});
test('all four goal language packs have matching keys and parameters', () => {
  const { goalMessages } = fixture().load('src/core/i18n/goalMessages.ts');
  for (const language of ['ko', 'zh', 'ja']) {
    assert.deepEqual(Object.keys(goalMessages[language]).sort(), Object.keys(goalMessages.en).sort());
    for (const key of Object.keys(goalMessages.en)) assert.deepEqual(goalMessages[language][key].match(/\{\w+\}/g)?.sort(), goalMessages.en[key].match(/\{\w+\}/g)?.sort());
  }
});
test('explicit restart replans an unfinished review goal and preserves earned awards', async () => {
  const { d, s } = goalsFixture(), date = new Date(), today = d.localDateKey(date);
  let p = s.seedSmartReview({ ...d.emptyProgress(), learnedSignIds: signs.map(x => x.id) }, date);
  p = { ...p, smartReview: { ...p.smartReview, cards: { ...p.smartReview.cards, res_001: { stage: 0, dueOn: today, forgottenCount: 0 } } } };
  const { store } = await smartStore(p); assert.equal(store.getGoals().daily.kind, 'review');
  assert.equal(store.restartAll(), true); await store.flush();
  assert.equal(store.getGoals().daily.kind, 'new'); assert.equal(store.getGoals().daily.total, 5);
  for (const sign of signs.slice(0, 5)) { assert.equal(store.decide(sign.id, 'learned'), true); await store.flush(); }
  assert.equal(store.getGoals().badges.daily, 1);
  assert.equal(store.restartAll(), true); await store.flush(); assert.equal(store.getGoals().daily.complete, true); assert.equal(store.getGoals().badges.daily, 1);
});
test('monthly final-answer failure blocks input and retry saves the award only once', async () => {
  const { d } = goalsFixture(), date = new Date(), mission = missions[0]; let fail = false, disk;
  const { store } = await smartStore({ ...d.emptyProgress(), learnedSignIds: mission.signIds }, async value => { if (fail) throw Error('full'); disk = plain(value); });
  fail = true; assert.equal(store.recordQuizAnswer(mission.signIds.at(-1), true, date, mission.id), true); await flush();
  assert.equal(store.getSnapshot().saveError, true); assert.equal(store.recordQuizAnswer(mission.signIds.at(-1), true, date, mission.id), false);
  fail = false; await store.retrySave(); assert.equal(Object.keys(disk.progress.goals.monthly).length, 1);
  assert.equal(store.getGoals().badges.monthly, 1);
});
test('learning decisions are exclusive; repeated review moves to the queue tail', () => {
  const { emptyProgress, applyDecision } = fixture().load('src/core/progress/LearningDomain.ts');
  let p = applyDecision(emptyProgress(), 'res_001', 'learned');
  p = applyDecision(p, 'res_001', 'review'); p = applyDecision(p, 'res_002', 'review'); p = applyDecision(p, 'res_001', 'review');
  assert.deepEqual(plain(p.reviewSignIds), ['res_002', 'res_001']); assert.equal(p.learnedSignIds.length, 0);
  p = applyDecision(p, 'res_001', 'learned'); assert.deepEqual(plain(p.reviewSignIds), ['res_002']);
});

test('light modal applies dark status icons when the native window opens and preserves callbacks', () => {
  const calls = [], closed = () => {}, event = { nativeEvent: {} };
  const f = fixture({ 'react-native': { Modal: 'NativeModal', StatusBar: { setBarStyle: (...args) => calls.push(args) } },
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }) } });
  const { LightModal } = f.load('src/core/ui/LightModal.tsx');
  const rendered = LightModal({ visible: true, animationType: 'slide', onRequestClose: closed, onShow: value => calls.push(['shown', value]), children: 'content' });
  assert.equal(calls.length, 0); assert.equal(rendered.props.visible, true); assert.equal(rendered.props.children, 'content');
  assert.equal(rendered.props.onRequestClose, closed); rendered.props.onShow(event);
  assert.deepEqual(calls[0], ['dark-content', false]); assert.equal(calls[1][1], event); assert.equal(calls.length, 2);
});
test('light modal without an onShow callback can be reopened and reapplies the bar style', () => {
  let calls = 0;
  const f = fixture({ 'react-native': { Modal: 'NativeModal', StatusBar: { setBarStyle: () => calls++ } },
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }) } });
  const { LightModal } = f.load('src/core/ui/LightModal.tsx');
  const rendered = LightModal({ visible: false }); assert.equal(calls, 0);
  rendered.props.onShow({}); rendered.props.onShow({}); assert.equal(calls, 2);
});
test('tab bar reserves space for enlarged labels and safe area without capping font scale', () => {
  const { tabBarHeight } = fixture().load('src/core/ui/navigationLayout.ts');
  assert.equal(tabBarHeight(1, 24), 80); assert.equal(tabBarHeight(1.5, 24), 102); assert.equal(tabBarHeight(2, 24), 124);
  assert.ok(tabBarHeight(3, 24) > tabBarHeight(2, 24)); assert.equal(tabBarHeight(NaN, -1), 56);
});
test('review guidance names the actual localized choices and English count labels work with one sign', () => {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  for (const language of ['en', 'ko', 'zh', 'ja']) {
    const pack = messages[language];
    assert.ok(pack.smartJudgeHint.includes(pack.smartForgotten), language);
    assert.ok(pack.smartJudgeHint.includes(pack.smartRemembered), language);
  }
  assert.match(messages.en.smartJudgeHint, /before revealing/);
  assert.equal(messages.en.smartPlanHint.replace('{count}', '1'), 'Signs to revisit today: 1.');
  assert.equal(messages.en.reviewCount.replace('{count}', '1'), 'Signs to review: 1');
});
test('large-text tabs preserve selection, translated labels and cancellable navigation events', () => {
  let prevented = false; const events = [], navigated = [];
  const f = fixture({ 'react-native': { Pressable: 'Pressable', Text: 'Text', View: 'View', StyleSheet: { create: x => x } },
    'react-native-safe-area-context': { SafeAreaView: 'SafeAreaView' },
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) } });
  const { LargeTextTabBar } = f.load('src/core/navigation/LargeTextTabBar.tsx');
  const state = { index: 0, routes: [{ key: 'learn', name: 'Study' }, { key: 'review', name: 'Review' }] };
  const descriptors = { learn: { options: { title: 'Learn', tabBarButtonTestID: 'tab-study' } }, review: { options: { title: 'Review', tabBarAccessibilityLabel: 'Review list', tabBarButtonTestID: 'tab-review' } } };
  const rendered = LargeTextTabBar({ state, descriptors, navigation: { emit: event => { events.push(event); return { defaultPrevented: prevented }; }, navigate: (...args) => navigated.push(args) } });
  const buttons = rendered.props.children.props.children;
  assert.equal(buttons.length, 2); assert.equal(buttons[0].props.accessibilityState.selected, true);
  assert.equal(buttons[1].props.accessibilityLabel, 'Review list'); assert.equal(buttons[1].props.testID, 'tab-review');
  buttons[0].props.onPress(); assert.equal(navigated.length, 0);
  prevented = true; buttons[1].props.onPress(); assert.equal(navigated.length, 0);
  prevented = false; buttons[1].props.onPress(); assert.equal(navigated[0][0], 'Review');
  buttons[1].props.onLongPress(); assert.equal(events.at(-1).type, 'tabLongPress');
});

// Smart review uses the actual domain/store/repository sources and a local disk port.
const reviewDate = key => new Date(`${key}T12:00:00`);
function smartFixture() {
  const f = fixture();
  return { ...f, d: f.load('src/core/progress/LearningDomain.ts'), s: f.load('src/core/progress/SmartReviewDomain.ts') };
}
function reviewProgress(d, ids, day = '2026-10-20') {
  return ids.reduce((p, id) => d.applyDecision(p, id, 'review', reviewDate(day)), d.emptyProgress());
}
test('smart review migration preserves existing progress and seeds only missing schedules', () => {
  const { d, s } = smartFixture(), ids = new Set(signs.map(x => x.id));
  const decoded = d.decodeSaved(JSON.stringify({ schemaVersion: 1, learnedSignIds: ['res_001'], reviewSignIds: ['res_002'], learningDates: ['2026-10-19'] }), JSON.stringify({ schemaVersion: 1, language: 'ja' }), ids);
  assert.equal(decoded.migrated, true); assert.equal(decoded.value.progress.schemaVersion, 3);
  assert.equal(decoded.value.settings.language, 'ja'); assert.equal(decoded.issues.length, 0);
  const p = s.seedSmartReview(decoded.value.progress, reviewDate('2026-10-20'));
  assert.equal(p.smartReview.cards.res_001.dueOn, '2026-10-21'); assert.equal(p.smartReview.cards.res_002.dueOn, '2026-10-20');
  assert.equal(p.smartReview.cards.res_001.lastReviewedOn, undefined); assert.equal(p.smartReview.cards.res_002.forgottenCount, 0);
  assert.deepEqual(plain(p.learningDates), ['2026-10-19']); assert.equal(s.seedSmartReview(p, reviewDate('2026-10-21')), p);
});
test('smart review excludes unseen and future signs and respects priority and the daily cap', () => {
  const { d, s } = smartFixture();
  let p = reviewProgress(d, Array.from({ length: 12 }, (_, i) => `res_${String(i + 1).padStart(3, '0')}`));
  p = { ...p, learnedSignIds: ['eme_001', 'eme_002'], smartReview: { ...p.smartReview, cards: { ...p.smartReview.cards,
    res_002: { stage: 0, dueOn: '2026-10-19', forgottenCount: 0 },
    res_003: { stage: 0, dueOn: '2026-10-19', forgottenCount: 2 },
    eme_001: { stage: 1, dueOn: '2026-10-10', forgottenCount: 0 },
    eme_002: { stage: 1, dueOn: '2026-10-21', forgottenCount: 0 },
    shp_001: { stage: 0, dueOn: '2026-10-01', forgottenCount: 0 },
  } } };
  const summary = s.smartReviewSummary(p, reviewDate('2026-10-20'));
  assert.equal(summary.available, 13); assert.deepEqual(plain(summary.candidates.slice(0, 3)), ['res_003', 'res_002', 'res_001']);
  assert.ok(!summary.candidates.includes('eme_002')); assert.ok(!summary.candidates.includes('shp_001'));
  assert.equal(s.startDailyReview(p, reviewDate('2026-10-20')).smartReview.day.ids.length, 5);
  p = { ...p, smartReview: { ...p.smartReview, limit: 10 } };
  assert.equal(s.startDailyReview(p, reviewDate('2026-10-20')).smartReview.day.ids.length, 10);
});
test('smart review handles empty and undersized sets without adding unseen signs', () => {
  const { d, s } = smartFixture(), date = reviewDate('2026-10-20');
  assert.equal(s.startDailyReview(d.emptyProgress(), date), undefined);
  let p = d.applyDecision(d.emptyProgress(), 'res_001', 'learned', date);
  assert.equal(s.startDailyReview(p, date), undefined);
  p = s.startDailyReview(p, reviewDate('2026-10-21'));
  assert.deepEqual(plain(p.smartReview.day.ids), ['res_001']); assert.equal(p.smartReview.day.limit, 5);
});
test('smart review freezes the set despite later ordinary study and resumes pending order after decode', () => {
  const { d, s } = smartFixture(), date = reviewDate('2026-10-20');
  let p = s.startDailyReview(reviewProgress(d, ['res_001', 'res_002']), date);
  p = s.gradeDailyReview(p, 'res_001', 'remembered', '2026-10-20', date);
  p = d.applyDecision(p, 'res_003', 'review', date);
  const restored = d.decodeSaved(JSON.stringify(p), null, new Set(signs.map(x => x.id))).value.progress;
  assert.equal(s.startDailyReview(restored, date), restored);
  assert.deepEqual(plain(restored.smartReview.day.ids), ['res_001', 'res_002']);
  assert.equal(s.smartReviewSummary(restored, date).currentId, 'res_002'); assert.equal(s.smartReviewSummary(restored, date).completed, 1);
});
test('smart remembered intervals advance 3/7/14/30 and remain capped at 30', () => {
  const { d, s } = smartFixture(), { addCalendarDays } = fixture().load('src/core/progress/LocalDate.ts');
  let day = '2026-10-20', p = reviewProgress(d, ['res_001']);
  for (const interval of [3, 7, 14, 30, 30]) {
    const date = reviewDate(day); p = s.startDailyReview(p, date);
    p = s.gradeDailyReview(p, 'res_001', 'remembered', day, date);
    const next = addCalendarDays(day, interval);
    assert.equal(p.smartReview.cards.res_001.dueOn, next); assert.equal(p.reviewSignIds.length, 0);
    assert.deepEqual(plain(p.learnedSignIds), ['res_001']); assert.equal(s.startDailyReview(p, date), p);
    day = next;
  }
  assert.equal(p.smartReview.cards.res_001.stage, 4);
});
test('smart forgotten resets the stage and counts completion without replaying today', () => {
  const { d, s } = smartFixture(), date = reviewDate('2026-10-20');
  let p = reviewProgress(d, ['res_001']);
  p = { ...p, learnedSignIds: ['res_001'], reviewSignIds: [], smartReview: { ...p.smartReview, cards: { res_001: { stage: 4, dueOn: '2026-10-20', forgottenCount: 2 } } } };
  assert.equal(d.summarize(signs, missions, p, date).learned, 1);
  p = s.gradeDailyReview(s.startDailyReview(p, date), 'res_001', 'forgotten', '2026-10-20', date);
  const summary = s.smartReviewSummary(p, date);
  assert.equal(summary.complete, true); assert.equal(summary.completed, 1); assert.equal(summary.forgotten, 1); assert.equal(summary.remembered, 0);
  assert.equal(p.smartReview.cards.res_001.stage, 0); assert.equal(p.smartReview.cards.res_001.dueOn, '2026-10-21');
  assert.equal(p.smartReview.cards.res_001.forgottenCount, 3); assert.equal(p.learnedSignIds.length, 0);
  assert.deepEqual(plain(p.reviewSignIds), ['res_001']); assert.deepEqual(plain(p.learningDates), ['2026-10-20']);
  assert.equal(s.gradeDailyReview(p, 'res_001', 'forgotten', '2026-10-20', date), undefined);
});
test('smart grades reject duplicates, stale dates, wrong order and invalid outcomes', () => {
  const { d, s } = smartFixture(), date = reviewDate('2026-10-20');
  const p = s.startDailyReview(reviewProgress(d, ['res_001', 'res_002']), date);
  for (const args of [ ['res_002', 'remembered', '2026-10-20', date], ['res_001', 'other', '2026-10-20', date],
    ['res_001', 'remembered', '2026-10-19', date], ['res_001', 'remembered', '2026-10-20', reviewDate('2026-10-21')] ]) {
    assert.equal(s.gradeDailyReview(p, ...args), undefined);
  }
  assert.deepEqual(plain(s.startDailyReview(p, reviewDate('2026-10-21')).smartReview.day.ids), ['res_001', 'res_002']);
  assert.equal(s.smartReviewSummary(p, reviewDate('2026-10-19')).day, undefined);
});
test('ordinary study cannot advance smart intervals or repeat a smart-graded sign today', () => {
  const { d, s } = smartFixture(), date = reviewDate('2026-10-20');
  let p = s.gradeDailyReview(s.startDailyReview(reviewProgress(d, ['res_001']), date), 'res_001', 'remembered', '2026-10-20', date);
  p = d.applyDecision(p, 'res_001', 'learned', date); assert.equal(p.smartReview.cards.res_001.dueOn, '2026-10-23');
  assert.equal(p.smartReview.cards.res_001.stage, 1);
  p = d.applyDecision(p, 'res_001', 'review', date); assert.equal(p.smartReview.cards.res_001.dueOn, '2026-10-21');
  assert.equal(p.smartReview.cards.res_001.forgottenCount, 0); assert.equal(s.smartReviewSummary(p, date).available, 0);
});
test('calendar scheduling handles leap years, year/month changes and DST calendar days', () => {
  const { addCalendarDays, isDateKey } = fixture().load('src/core/progress/LocalDate.ts');
  for (const [day, count, expected] of [['2028-02-28', 1, '2028-02-29'], ['2027-02-28', 1, '2027-03-01'], ['2026-12-31', 1, '2027-01-01'], ['2026-03-07', 3, '2026-03-10'], ['2026-10-31', 3, '2026-11-03']]) assert.equal(addCalendarDays(day, count), expected);
  for (const invalid of ['2026-02-29', '2026-13-01', '2026-00-01', '2026-10-00', 'bad', null]) assert.equal(isDateKey(invalid), false);
});
test('smart storage recovery filters damaged fields and prevents replay of a recovered same-day result', () => {
  const { s } = smartFixture(), issues = [], ids = new Set(signs.map(x => x.id));
  const decoded = s.decodeSmartReview({ schemaVersion: 1, limit: 99, cards: {
    res_001: { stage: 1, dueOn: '2026-10-23', lastReviewedOn: '2026-10-20', forgottenCount: 0 },
    res_002: { stage: 9, dueOn: '2026-10-20', forgottenCount: 0 },
    invalid: { stage: 0, dueOn: '2026-10-20', forgottenCount: 0 },
  }, day: { date: '2026-10-20', limit: 5, ids: ['res_001', 'res_001', 'res_002', 'invalid'], outcomes: { res_001: 'broken', invalid: 'remembered' } } }, ids, issues);
  assert.equal(decoded.limit, 5); assert.equal(decoded.cards.res_002, undefined); assert.equal(decoded.cards.invalid, undefined);
  assert.deepEqual(plain(decoded.day.ids), ['res_001', 'res_002']); assert.equal(decoded.day.outcomes.res_001, 'remembered'); assert.ok(issues.length >= 5);
  assert.throws(() => s.decodeSmartReview({ schemaVersion: 2 }, ids, []), /future/);
});
async function smartStore(progress, save = async () => {}) {
  const f = smartFixture(), { LearningStore } = f.load('src/core/progress/LearningStore.ts');
  const store = new LearningStore({ restore: async () => ({ value: { progress: progress ?? f.d.emptyProgress(), settings: { schemaVersion: 1, language: 'ja' } }, issues: [] }), save }, signs, missions);
  await store.initialize(); return { ...f, store };
}
test('smart store locks the goal at start, clears older Undo and rejects actions until save settles', async () => {
  const { d } = smartFixture(), date = reviewDate('2026-10-20');
  const { store } = await smartStore(reviewProgress(d, ['res_001', 'res_002']));
  assert.equal(store.decide('res_003', 'review', date), true); await store.flush(); assert.equal(store.getSnapshot().undoCount, 1);
  assert.equal(store.setSmartReviewLimit(10, date), true); await store.flush();
  assert.equal(store.startSmartReview(date), true); assert.equal(store.getSnapshot().undoCount, 0);
  assert.equal(store.answerSmartReview('res_001', 'remembered', '2026-10-20', date), false); await store.flush();
  assert.equal(store.setSmartReviewLimit(5, date), false); assert.equal(store.undo(), false);
  assert.equal(store.answerSmartReview('res_001', 'remembered', '2026-10-20', date), true);
  assert.equal(store.answerSmartReview('res_001', 'remembered', '2026-10-20', date), false); await store.flush();
  assert.equal(store.getSmartReview(date).completed, 1);
});
test('smart store recovers a failed write without grading twice and restores pending progress after restart', async () => {
  const { d } = smartFixture(), date = reviewDate('2026-10-20'); let reject = false, disk;
  const { store } = await smartStore(reviewProgress(d, ['res_001', 'res_002']), async value => { if (reject) throw Error('disk full'); disk = plain(value); });
  store.startSmartReview(date); await store.flush(); reject = true;
  assert.equal(store.answerSmartReview('res_001', 'forgotten', '2026-10-20', date), true); await flush();
  assert.equal(store.getSnapshot().saveError, true); assert.equal(store.answerSmartReview('res_002', 'remembered', '2026-10-20', date), false);
  reject = false; await store.retrySave(); assert.equal(store.getSnapshot().saveError, false);
  assert.equal(disk.progress.smartReview.cards.res_001.forgottenCount, 1);
  const restored = await smartStore(disk.progress); assert.equal(restored.store.getSmartReview(date).currentId, 'res_002');
  assert.equal(restored.store.getSmartReview(date).completed, 1); assert.equal(restored.store.getSnapshot().value.settings.language, 'ja');
});
test('smart initialization does not unlock input when schedule migration cannot be saved', async () => {
  const { d } = smartFixture(); let reject = true;
  const { store } = await smartStore({ ...d.emptyProgress(), learnedSignIds: ['res_001'] }, async () => { if (reject) throw Error('disk full'); });
  assert.equal(store.getSnapshot().status, 'error'); assert.equal(store.startSmartReview(), false);
  reject = false; await store.initialize(); assert.equal(store.getSnapshot().status, 'ready');
});
function repositoryFixture(raw, settings = JSON.stringify({ schemaVersion: 1, language: 'zh' })) {
  const data = new Map([['@gilnun_user_progress_v1', raw], ['@gilnun_user_settings_v1', settings]]), writes = [];
  let reject = false;
  const storage = { multiGet: async keys => keys.map(key => [key, data.get(key) ?? null]),
    multiSet: async values => { if (reject) throw Error('disk full'); for (const [key, value] of values) { writes.push(key); data.set(key, value); } },
    setItem: async (key, value) => { if (reject) throw Error('disk full'); writes.push(key); data.set(key, value); } };
  const f = fixture({ '@react-native-async-storage/async-storage': storage });
  const { AsyncLearningRepository } = f.load('src/core/progress/LearningRepository.ts');
  return { repository: new AsyncLearningRepository(), data, writes, reject: value => { reject = value; } };
}
test('repository migrates clean v1 under the existing key without marking it damaged', async () => {
  const legacy = { schemaVersion: 1, learnedSignIds: ['res_001'], reviewSignIds: ['res_002'], learningDates: ['2026-10-19'] };
  const f = repositoryFixture(JSON.stringify(legacy)), result = await f.repository.restore(new Set(signs.map(x => x.id)));
  assert.equal(result.issues.length, 0); assert.equal(result.value.settings.language, 'zh');
  assert.equal(JSON.parse(f.data.get('@gilnun_user_progress_v1')).schemaVersion, 3);
  assert.deepEqual(JSON.parse(f.data.get('@gilnun_user_progress_v1')).learnedSignIds, legacy.learnedSignIds);
  assert.ok(!f.data.has('@gilnun_recovery_last_v1'));
});
test('repository refuses future progress, settings and smart schema without overwriting them', async () => {
  const progress = { schemaVersion: 2, learnedSignIds: [], reviewSignIds: [], learningDates: [] };
  for (const [p, settings] of [[{ ...progress, schemaVersion: 4 }, undefined], [{ ...progress, smartReview: { schemaVersion: 2 } }, undefined], [progress, '{"schemaVersion":2}'], [{ ...progress, goals: { schemaVersion: 2 } }, undefined]]) {
    const f = repositoryFixture(JSON.stringify(p), settings);
    await assert.rejects(f.repository.restore(new Set(signs.map(x => x.id))), /future/); assert.equal(f.writes.length, 0);
  }
});
test('repository backs up corrupt smart input before writing recovered progress', async () => {
  const raw = JSON.stringify({ schemaVersion: 2, learnedSignIds: ['res_001'], reviewSignIds: [], learningDates: [], smartReview: { schemaVersion: 1, limit: 200, cards: {} } });
  const f = repositoryFixture(raw), result = await f.repository.restore(new Set(signs.map(x => x.id)));
  assert.ok(result.issues.length); assert.equal(f.writes[0], '@gilnun_recovery_last_v1');
  assert.equal(JSON.parse(f.data.get('@gilnun_recovery_last_v1')).progressRaw, raw);
  assert.equal(JSON.parse(f.data.get('@gilnun_user_progress_v1')).smartReview.limit, 5);
});
test('repository leaves original legacy data untouched if its migration write fails', async () => {
  const raw = JSON.stringify({ schemaVersion: 1, learnedSignIds: ['res_001'], reviewSignIds: [], learningDates: [] });
  const f = repositoryFixture(raw); f.reject(true);
  await assert.rejects(f.repository.restore(new Set(signs.map(x => x.id))), /disk full/); assert.equal(f.data.get('@gilnun_user_progress_v1'), raw);
});
test('ordinary Undo preserves today smart set and goal, but restores only the affected schedule', async () => {
  const { d } = smartFixture(), date = reviewDate('2026-10-20');
  const { store } = await smartStore(reviewProgress(d, ['res_001', 'res_002']));
  store.startSmartReview(date); await store.flush();
  const day = plain(store.getSnapshot().value.progress.smartReview.day);
  store.decide('res_003', 'learned', date); await store.flush(); assert.equal(store.undo(), true); await store.flush();
  assert.equal(store.getSnapshot().value.progress.smartReview.cards.res_003, undefined);
  assert.deepEqual(plain(store.getSnapshot().value.progress.smartReview.day), day);
  assert.equal(store.getSnapshot().value.progress.smartReview.cards.res_001.dueOn, '2026-10-20');
});
test('reset keeps review schedules, goal, language and dates without replaying already graded signs', async () => {
  const { d } = smartFixture(), date = reviewDate('2026-10-20');
  const { store } = await smartStore(reviewProgress(d, ['res_001', 'res_002']));
  store.setSmartReviewLimit(10, date); await store.flush(); store.startSmartReview(date); await store.flush();
  store.answerSmartReview('res_001', 'forgotten', '2026-10-20', date); await store.flush();
  store.answerSmartReview('res_002', 'remembered', '2026-10-20', date); await store.flush();
  assert.equal(store.restartAll(), true); await store.flush(); const p = store.getSnapshot().value.progress;
  assert.equal(p.learnedSignIds.length, 0); assert.equal(p.smartReview.day, undefined); assert.equal(p.smartReview.limit, 10);
  assert.equal(p.smartReview.cards.res_002, undefined); assert.equal(p.smartReview.cards.res_001.lastReviewedOn, '2026-10-20');
  assert.equal(store.startSmartReview(date), false); assert.deepEqual(plain(p.learningDates), ['2026-10-20']);
});
test('all difficulty levels build distinct options in every quiz scope', () => {
  const { buildQuestions } = fixture().load('src/features/quiz/QuizDomain.ts'), byId = new Map(signs.map(s => [s.id, s]));
  const scopes = [{ type: 'all' }, ...['restaurant', 'emergency', 'shopping', 'leisure'].map(category => ({ type: 'category', category })), ...missions.map(m => ({ type: 'mission', missionId: m.id }))];
  for (const [difficulty, count] of [['beginner', 2], ['intermediate', 3], ['advanced', 4]]) for (const scope of scopes) {
    const questions = buildQuestions(signs, missions, scope, () => 0.4, difficulty);
    for (const q of questions) { assert.equal(new Set(q.options).size, 4); assert.ok(q.options.includes(q.target)); assert.equal(q.options.filter(id => byId.get(id).category === byId.get(q.target).category).length, count); }
  }
});
test('search matches Korean, Roman and selected-language content without mutating review order', () => {
  const { filterSigns } = fixture().load('src/core/data/searchSigns.ts'), before = plain(signs);
  for (const language of ['ko', 'en', 'zh', 'ja']) for (const sign of signs) {
    for (const query of [sign.nameKorean, sign.pronunciationRoman.toUpperCase(), sign.summary[language]]) assert.ok(filterSigns(signs, query, 'all', language).some(x => x.id === sign.id));
    assert.ok(filterSigns(signs, sign.nameKorean, sign.category, language).some(x => x.id === sign.id));
  }
  assert.equal(filterSigns(signs, 'impossible-sign-query-12345', 'all', 'en').length, 0); assert.deepEqual(plain(signs), before);
});
test('storage recovery filters corrupt IDs/dates and prioritizes review; future schema is refused', () => {
  const { decodeSaved } = fixture().load('src/core/progress/LearningDomain.ts');
  const ids = new Set(signs.map(s => s.id));
  const result = decodeSaved(JSON.stringify({ schemaVersion: 1, learnedSignIds: ['res_001', 'invalid', 'res_001'], reviewSignIds: ['res_001'], learningDates: ['2026-02-30', '2026-10-19', '2026-10-19'] }), '{bad', ids);
  assert.equal(result.value.progress.learnedSignIds.length, 0); assert.deepEqual(plain(result.value.progress.learningDates), ['2026-10-19']); assert.ok(result.issues.length >= 4);
  assert.throws(() => decodeSaved('{"schemaVersion":4}', null, ids), /future/);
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
  f.session.setPhotoVisible(f.session.imageToken(), true); f.session.photoReady(f.session.imageToken()); assert.equal(f.session.getSnapshot().remaining, 1500); assert.equal(f.recorded.length, 0);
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
  f.session.setPhotoVisible(f.session.imageToken(), true);
  f.session.photoReady(f.session.imageToken()); f.tick(5000);
  for (const question of questions) {
    f.session.setPhotoVisible(f.session.imageToken(), true); f.session.photoReady(f.session.imageToken()); f.tick(1500); assert.equal(f.session.getSnapshot().phase, 'occluded');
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
