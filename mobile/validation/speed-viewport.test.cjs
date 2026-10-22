const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

function fixture() {
  let now = 0, sequence = 0;
  const timers = new Map(), cache = new Map();
  const context = vm.createContext({ performance: { now: () => now },
    setTimeout(fn, delay) { const id = ++sequence; timers.set(id, { fn, at: now + delay }); return id; },
    clearTimeout(id) { timers.delete(id); },
  });
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const module = { exports: {} }; cache.set(file, module);
    const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
    vm.runInContext(`(function(require,module,exports){${code}\n})`, context)(name => load(path.resolve(path.dirname(file), name + '.ts')), module, module.exports);
    return module.exports;
  }
  const { QuizSession } = load(path.resolve(__dirname, '../src/features/quiz/QuizSession.ts'));
  const session = new QuizSession({ record: () => true, feedback() {}, stopAudio() {} });
  session.setEnvironment(true, true);
  session.start('speed', { type: 'all' }, [{ target: 'res_001', options: ['res_001'] }, { target: 'res_002', options: ['res_002'] }]);
  function tick(ms) {
    const end = now + ms;
    while (true) {
      const due = [...timers].filter(([, timer]) => timer.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
      if (!due) break;
      now = due[1].at; timers.delete(due[0]); due[1].fn();
    }
    now = end;
  }
  return { session, tick };
}

test('QA-001: loaded speed photo cannot consume exposure before viewport confirmation', () => {
  const { session, tick } = fixture();
  session.photoReady(session.imageToken()); tick(5000);
  assert.equal(session.getSnapshot().phase, 'loading');
  tick(10000); assert.equal(session.getSnapshot().phase, 'loading');
  session.setPhotoVisible(session.imageToken(), true);
  assert.equal(session.getSnapshot().phase, 'exposure');
  assert.equal(session.getSnapshot().remaining, 1500);
  tick(1499); assert.equal(session.getSnapshot().phase, 'exposure');
  tick(1); assert.equal(session.getSnapshot().phase, 'occluded');
});

test('QA-001: scrolling photo out of view pauses remaining exposure', () => {
  const { session, tick } = fixture(); const token = session.imageToken();
  session.setPhotoVisible(token, true); session.photoReady(token); tick(5300);
  session.setPhotoVisible(token, false);
  assert.equal(session.getSnapshot().remaining, 1200);
  tick(8000); assert.equal(session.getSnapshot().phase, 'exposure');
  assert.equal(session.getSnapshot().remaining, 1200);
  session.setPhotoVisible(token, true); tick(1200);
  assert.equal(session.getSnapshot().phase, 'occluded');
  session.setPhotoVisible(token, false); session.replay(); tick(3000);
  assert.equal(session.getSnapshot().phase, 'loading');
  session.setPhotoVisible(token, true); assert.equal(session.getSnapshot().remaining, 1500);
});

test('QA-001: each new photo needs its own layout and stale callbacks are ignored', () => {
  const { session, tick } = fixture(); const first = session.imageToken();
  session.setPhotoVisible(first, true); session.photoReady(first); tick(5000);
  session.answer('res_001'); tick(1400);
  const second = session.imageToken(); assert.notEqual(first, second);
  session.photoReady(second); session.setPhotoVisible(first, true); tick(5000);
  assert.equal(session.getSnapshot().phase, 'loading');
  session.setPhotoVisible(second, true); assert.equal(session.getSnapshot().remaining, 1500);
});
