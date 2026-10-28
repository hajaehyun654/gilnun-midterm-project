const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const app = path.resolve(__dirname, '..');

function fixture(mocks = {}) {
  const cache = new Map();
  function load(relative) {
    let file = path.resolve(app, relative);
    if (!path.extname(file)) file += fs.existsSync(file + '.ts') ? '.ts' : '.tsx';
    if (Object.hasOwn(mocks, file)) return mocks[file];
    if (cache.has(file)) return cache.get(file).exports;
    const module = { exports: {} }; cache.set(file, module);
    const source = fs.readFileSync(file, 'utf8');
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    const localRequire = name => {
      if (Object.hasOwn(mocks, name)) return mocks[name];
      if (name.startsWith('.')) return load(path.resolve(path.dirname(file), name));
      throw new Error(`Unexpected native dependency: ${name}`);
    };
    vm.runInNewContext(`(function(require,module,exports){${code}\n})`, { console }, { filename: file })(localRequire, module, module.exports);
    return module.exports;
  }
  return { load };
}
const jsx = (type, props) => ({ type, props });
function find(node, id) {
  if (!node || typeof node !== 'object') return;
  if (node.props?.testID === id) return node;
  for (const child of [node.props?.children].flat(Infinity)) {
    const match = find(child, id); if (match) return match;
  }
}
function dialog(language, firstSelection) {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  const m = {
    'react/jsx-runtime': { jsx, jsxs: jsx },
    'react-native': { Pressable: 'Pressable', ScrollView: 'ScrollView', Text: 'Text', View: 'View', StyleSheet: { create: x => x } },
    'react-native-safe-area-context': { SafeAreaView: 'SafeAreaView' },
    [path.join(app, 'src/core/i18n/I18nProvider.tsx')]: { languageNames: { ko: '한국어', en: 'English', zh: '简体中文', ja: '日本語' }, useI18n: () => ({ t: key => messages[language][key], language, ready: true, pickerOpen: true, firstSelection, chooseLanguage() {}, closePicker() {} }) },
    [path.join(app, 'src/core/audio/AudioService.ts')]: { audioService: {} },
    [path.join(app, 'src/core/progress/LearningBootstrap.tsx')]: { useLearning: () => ({ canAct: true }) },
    [path.join(app, 'src/core/ui/LightModal.tsx')]: { LightModal: 'LightModal' },
  };
  return find(fixture(m).load('src/core/i18n/LanguageControls.tsx').LanguageDialog(), 'language-confirm').props.children.props.children;
}

for (const [language, done] of Object.entries({ ko: '완료', en: 'Done', zh: '完成', ja: '完了' })) test(`QA-010: ${language} first selection and later changes have distinct confirmation labels`, () => {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  assert.equal(dialog(language, true), messages[language].confirm);
  assert.equal(dialog(language, false), done);
});

test('QA-010: language picker keeps onboarding mode until closing, then reopens as settings', async () => {
  for (const saved of [undefined, 'ja']) {
    let offset = 0, mounting = true, effect;
    const values = [];
    const react = {
      createContext: () => ({ Provider: 'Provider' }),
      useState(initial) { const index = offset++; if (!(index in values)) values[index] = typeof initial === 'function' ? initial() : initial; return [values[index], next => { values[index] = next; }]; },
      useEffect(fn) { if (mounting) effect = fn; }, useCallback: fn => fn,
    };
    const settings = { readLanguage: async () => saved, writeLanguage: async () => {} };
    const f = fixture({ react, 'react/jsx-runtime': { jsx, jsxs: jsx }, 'expo-localization': { getLocales: () => [{ languageCode: 'en' }] }, [path.join(app, 'src/core/progress/LearningRuntime.ts')]: { persistentLanguageSettings: {}, learningStore: {} } });
    const { I18nProvider } = f.load('src/core/i18n/I18nProvider.tsx');
    const render = () => { offset = 0; return I18nProvider({ settings }).props.value; };
    render(); effect(); await Promise.resolve(); mounting = false;
    let value = render(); assert.equal(value.firstSelection, !saved);
    if (saved) { value.openPicker(); value = render(); }
    value.chooseLanguage('zh'); value = render(); assert.equal(value.firstSelection, !saved);
    value.closePicker(); value = render(); assert.equal(value.firstSelection, false);
    value.openPicker(); value = render(); assert.equal(value.firstSelection, false); assert.equal(value.pickerOpen, true);
  }
});

for (const [issue, language, key, expected] of [
  ['QA-012', 'ko', 'quizTitle', '얼마나 알고 있는지 확인해 볼까요?'],
  ['QA-013', 'en', 'searchSigns', 'Search by Korean name, romanization, or meaning'],
  ['QA-021', 'ko', 'goalDailyNewHint', '새 간판을 오른쪽으로 넘기거나 퀴즈에서 정답을 맞히면 목표에 반영돼요. 같은 간판은 한 번만 세며, 오늘 목표는 유지돼요.'],
  ['QA-021', 'en', 'goalDailyNewHint', 'Swipe a new sign to the right, or answer its quiz question correctly. Each sign counts once. The target stays fixed for the day.'],
  ['QA-021', 'zh', 'goalDailyNewHint', '将新招牌向右滑动，或在测验中答对，即可计入目标。同一招牌只计一次，今日目标保持不变。'],
  ['QA-021', 'ja', 'goalDailyNewHint', '新しい看板を右にスワイプするか、クイズで正解しましょう。同じ看板は1回だけ数えます。今日の目標は変わりません。'],
]) test(`${issue}: corrected ${language}.${key} is used by the exported catalog`, () => {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  assert.equal(messages[language][key], expected);
});

const resetTokens = { ko: ['아직 달성하지 않은 일간 목표도 다시 설정', '달성한 목표와 받은 배지'], en: ['An unfinished daily goal will be reset', 'Completed goals and earned badges'], zh: ['重新设置尚未达成的每日目标', '已达成的目标、已获得的徽章'], ja: ['未達成の毎日の目標を設定し直します', '達成済みの目標、獲得したバッジ'] };

for (const phase of ['idle', 'playing']) test(`QA-020: ${phase} back controls stay outside the nested text scroll and pronunciation cannot grade a card`, async () => {
  const calls = [];
  let tapEnd;
  const tap = { enabled() { return this; }, maxDistance() { return this; }, blocksExternalGesture() { return this; }, runOnJS() { return this; }, onEnd(fn) { tapEnd = fn; return this; } };
  const audio = { state: { phase, source: phase === 'idle' ? null : 'mp3' }, speak: async (...args) => calls.push(args), stop: async () => {} };
  const native = { simultaneousWithExternalGesture() { return this; } };
  const f = fixture({
    react: { useCallback: fn => fn, useEffect() {}, useImperativeHandle() {}, useMemo: fn => fn(), useRef: current => ({ current }), useState: current => [current, () => {}] },
    'react/jsx-runtime': { jsx, jsxs: jsx },
    'react-native': { ActivityIndicator: 'ActivityIndicator', Animated: { Value: class { interpolate() { return 0; } }, View: 'Animated.View' }, Easing: {}, Image: 'Image', ScrollView: 'ScrollView', Text: 'Text', View: 'View', StyleSheet: { create: x => x, absoluteFill: {} } },
    'react-native-gesture-handler': { Gesture: { Native: () => native, Tap: () => tap }, GestureDetector: 'GestureDetector' },
    'expo-haptics': {},
    [path.join(app, 'src/core/ui/useMotionPreference.ts')]: { useMotionPreference: () => false },
    [path.join(app, 'src/core/data/generated/assets.ts')]: { signImages: {} },
    [path.join(app, 'src/core/i18n/I18nProvider.tsx')]: { useI18n: () => ({ t: key => key, language: 'ko' }) },
    [path.join(app, 'src/core/navigation/BackActions.tsx')]: { useBackActions: () => ({ registerOverlay() {} }) },
    [path.join(app, 'src/core/ui/SignImageNotice.tsx')]: { SignImageNotice: 'SignImageNotice' },
  });
  const sign = JSON.parse(fs.readFileSync(path.join(app, '../데이터/sample_signs.json'), 'utf8'))[0];
  const tree = f.load('src/features/study/FlipCardItem.tsx').FlipCardItem({ height: 420, blockers: [], moving: false, sign, active: true, disabled: false, audio, onTransitionChange() {}, onDecision() { throw Error('Pronunciation must not grade'); } });
  const scrolls = [];
  const walk = node => { if (!node || typeof node !== 'object') return; if (node.type === 'ScrollView') scrolls.push(node); for (const child of [node.props?.children].flat(Infinity)) walk(child); };
  walk(tree);
  assert.equal(scrolls.length, 1);
  assert.equal(find(scrolls[0], 'pronunciation-play-back'), undefined);
  assert.equal(find(scrolls[0], 'card-flip-back'), undefined);
  const footer = find(tree, 'card-back-controls');
  assert.ok(footer);
  const control = find(footer, 'pronunciation-play-back');
  const rendered = control.type(control.props).props.children;
  tapEnd({}, false);
  assert.deepEqual(calls, []);
  tapEnd({}, true);
  assert.deepEqual(calls, [[sign.nameKorean, sign.id]]);
  rendered.props.onAccessibilityAction({ nativeEvent: { actionName: 'activate' } });
  assert.equal(calls.length, 2);
  assert.equal(rendered.props.accessibilityRole, 'button');
  control.type({ ...control.props, disabled: true });
  tapEnd({}, true);
  assert.equal(calls.length, 2, 'Disabled control cannot activate');
  assert.equal(!!find(footer, 'pronunciation-stop-back'), phase === 'playing');
});

for (const [language, expected] of Object.entries(resetTokens)) test(`QA-017: ${language} reset warning distinguishes unfinished goals from completed goals and earned badges`, () => {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  for (const token of expected) assert.ok(messages[language].restartHint.includes(token), `${language}: ${token}`);
});

test('all localization keys and replacement variables stay aligned across four languages', () => {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  const keys = Object.keys(messages.en).sort();
  const variables = text => [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();
  for (const [language, catalog] of Object.entries(messages)) {
    assert.deepEqual(Object.keys(catalog).sort(), keys, language);
    for (const key of keys) { assert.ok(catalog[key].trim(), `${language}.${key}`); assert.deepEqual(variables(catalog[key]), variables(messages.en[key]), `${language}.${key}`); }
  }
});
