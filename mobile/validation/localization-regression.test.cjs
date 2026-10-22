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
  ['QA-016', 'ja', 'goalDailyNewHint', '新しい看板で「わかる」を選ぶか、クイズで正解しましょう。同じ看板は1回だけ数えます。今日の目標は変わりません。'],
]) test(`${issue}: corrected ${language}.${key} is used by the exported catalog`, () => {
  const { messages } = fixture().load('src/core/i18n/messages.ts');
  assert.equal(messages[language][key], expected);
});

const resetTokens = { ko: ['아직 달성하지 않은 일간 목표도 다시 설정', '달성한 목표와 받은 배지'], en: ['An unfinished daily goal will be reset', 'Completed goals and earned badges'], zh: ['重新设置尚未达成的每日目标', '已达成的目标、已获得的徽章'], ja: ['未達成の毎日の目標を設定し直します', '達成済みの目標、獲得したバッジ'] };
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
