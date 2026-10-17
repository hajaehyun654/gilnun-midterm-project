const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

// Extract script content
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) {
  console.error('No script tag found');
  process.exit(1);
}
const js = scriptMatch[1];

// DOM Mock Infrastructure
const elementsById = new Map();
const allElements = [];

function createMockElement(tag, id = '', className = '', dataset = {}) {
  const el = {
    tagName: tag.toUpperCase(),
    id: id,
    className: className,
    style: {},
    classList: {
      classes: new Set(className ? className.split(/\s+/).filter(Boolean) : []),
      add(c) { this.classes.add(c); el.className = [...this.classes].join(' '); },
      remove(c) { this.classes.delete(c); el.className = [...this.classes].join(' '); },
      contains(c) { return this.classes.has(c); },
      toggle(c, force) {
        if (force === true) this.classes.add(c);
        else if (force === false) this.classes.delete(c);
        else if (this.classes.has(c)) this.classes.delete(c);
        else this.classes.add(c);
        el.className = [...this.classes].join(' ');
      }
    },
    children: [],
    parentElement: null,
    appendChild(child) {
      child.parentElement = this;
      this.children.push(child);
      allElements.push(child);
      return child;
    },
    removeChild(child) {
      const idx = this.children.indexOf(child);
      if (idx !== -1) {
        this.children.splice(idx, 1);
        child.parentElement = null;
      }
      return child;
    },
    remove() {
      if (this.parentElement) {
        this.parentElement.removeChild(this);
      }
    },
    get lastElementChild() {
      return this.children.length > 0 ? this.children[this.children.length - 1] : null;
    },
    get firstElementChild() {
      return this.children.length > 0 ? this.children[0] : null;
    },
    _innerHTML: '',
    get innerHTML() { return this._innerHTML; },
    set innerHTML(val) {
      this._innerHTML = val;
      this.children = [];
    },
    innerText: '',
    textContent: '',
    disabled: false,
    src: '',
    dataset: { ...dataset },
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = String(value);
    },
    getAttribute(name) {
      return this.attributes[name] ?? null;
    },
    focus() {},
    listeners: {},
    addEventListener(evt, fn) {
      if (!this.listeners[evt]) this.listeners[evt] = [];
      this.listeners[evt].push(fn);
    },
    removeEventListener(evt, fn) {
      if (!this.listeners[evt]) return;
      this.listeners[evt] = this.listeners[evt].filter(f => f !== fn);
    },
    dispatchEvent(evt) {
      const fns = this.listeners[evt] || [];
      fns.forEach(fn => fn.call(this, { target: this, type: evt, stopPropagation() {} }));
    },
    click() {
      this.dispatchEvent('click');
    },
    scrollTo() {},
    querySelectorAll(sel) {
      return findMatchingElements(sel, this.children);
    },
    querySelector(sel) {
      const list = this.querySelectorAll(sel);
      return list[0] || null;
    }
  };
  return el;
}

// Selector matcher
function matchesSelector(el, sel) {
  if (sel.startsWith('#')) return el.id === sel.slice(1);
  if (sel.startsWith('.')) return el.classList && el.classList.contains(sel.slice(1));
  if (el.tagName && el.tagName.toLowerCase() === sel.toLowerCase()) return true;
  return false;
}

function findMatchingElements(sel, rootList = allElements) {
  // Support compound selectors like '.filter-chip-bar .chip' or 'button[data-target="screen-study"]'
  if (sel === 'button[data-lang]') {
    return allElements.filter(el => el.tagName === 'BUTTON' && el.dataset.lang !== undefined);
  }
  const parts = sel.trim().split(/\s+/);
  const targetPart = parts[parts.length - 1];

  const results = [];
  function recurse(list) {
    for (const el of list) {
      if (targetPart.startsWith('.')) {
        if (el.classList && el.classList.contains(targetPart.slice(1))) results.push(el);
      } else if (targetPart.startsWith('#')) {
        if (el.id === targetPart.slice(1)) results.push(el);
      } else if (targetPart.includes('[') && targetPart.includes(']')) {
        const m = targetPart.match(/([a-zA-Z0-9-]*?)\[([a-zA-Z0-9-]+)=["'](.*?)["']\]/);
        if (m) {
          const tag = m[1];
          const attr = m[2];
          const val = m[3];
          const tagMatch = !tag || (el.tagName && el.tagName.toLowerCase() === tag.toLowerCase());
          const attrVal = attr.startsWith('data-') ? el.dataset[attr.slice(5).replace(/-([a-z])/g, (_, l) => l.toUpperCase())] : el[attr];
          if (tagMatch && attrVal === val) results.push(el);
        } else {
          const attrOnly = targetPart.match(/^([a-zA-Z0-9-]*)?\[([a-zA-Z0-9-]+)\]$/);
          if (attrOnly) {
            const tag = attrOnly[1];
            const attr = attrOnly[2];
            const attrVal = attr.startsWith('data-') ? el.dataset[attr.slice(5).replace(/-([a-z])/g, (_, l) => l.toUpperCase())] : el[attr];
            const tagMatch = !tag || (el.tagName && el.tagName.toLowerCase() === tag.toLowerCase());
            if (tagMatch && attrVal !== undefined) results.push(el);
          }
        }
      } else if (el.tagName && el.tagName.toLowerCase() === targetPart.toLowerCase()) {
        results.push(el);
      }
      if (el.children && el.children.length > 0) recurse(el.children);
    }
  }
  recurse(rootList);
  return results;
}

// Parse HTML tags
const tagMatches = [...html.matchAll(/<([a-zA-Z0-9]+)\s+([^>]*?)>/g)];
tagMatches.forEach(m => {
  const tag = m[1];
  const attrs = m[2];
  const idM = attrs.match(/id=["']([^"']+)["']/);
  const classM = attrs.match(/class=["']([^"']+)["']/);
  const dataMatches = [...attrs.matchAll(/data-([a-zA-Z0-9-]+)=["']([^"']+)["']/g)];

  const id = idM ? idM[1] : '';
  const className = classM ? classM[1] : '';
  const dataset = {};
  dataMatches.forEach(dm => {
    // camelCase
    const key = dm[1].replace(/-([a-z])/g, (_, l) => l.toUpperCase());
    dataset[key] = dm[2];
  });

  const elem = createMockElement(tag, id, className, dataset);
  if (id) elementsById.set(id, elem);
  allElements.push(elem);
});

// The lightweight parser does not build a nested HTML tree. Provide the
// language dialog's scoped lookup used during first-run initialization.
const languageOverlay = elementsById.get('first-run-language');
if (languageOverlay) {
  languageOverlay.querySelectorAll = (sel) => {
    if (sel === '.language-choice') {
      return allElements.filter(el => el.classList?.contains('language-choice'));
    }
    return [];
  };
}

// Mock Document
const docListeners = {};
const mockDocument = {
  documentElement: createMockElement('html'),
  getElementById(id) {
    if (!elementsById.has(id)) {
      const el = createMockElement('div', id);
      elementsById.set(id, el);
      allElements.push(el);
    }
    return elementsById.get(id);
  },
  createElement(tag) {
    return createMockElement(tag);
  },
  querySelectorAll(sel) {
    return findMatchingElements(sel, allElements);
  },
  querySelector(sel) {
    const list = this.querySelectorAll(sel);
    return list[0] || null;
  },
  addEventListener(evt, fn) {
    if (!docListeners[evt]) docListeners[evt] = [];
    docListeners[evt].push(fn);
  },
  removeEventListener(evt, fn) {
    if (!docListeners[evt]) return;
    docListeners[evt] = docListeners[evt].filter(f => f !== fn);
  },
  dispatchEvent(evt) {
    const fns = docListeners[evt] || [];
    fns.forEach(fn => fn());
  },
  body: createMockElement('body')
};

// Ensure parentElement for streak-count
const streakElem = mockDocument.getElementById('streak-count');
if (streakElem && !streakElem.parentElement) {
  const p = createMockElement('div');
  streakElem.parentElement = p;
  p.appendChild(streakElem);
}

// Mock Window
const mockWindow = {
  document: mockDocument,
  navigator: { language: 'ko-KR' },
  innerWidth: 1080,
  innerHeight: 1920,
  addEventListener(evt, fn) {},
  removeEventListener(evt, fn) {},
  localStorage: {
    data: {},
    getItem(k) { return this.data[k] || null; },
    setItem(k, v) { this.data[k] = String(v); },
    removeItem(k) { delete this.data[k]; }
  },
  Audio: class {
    constructor(src) { this.src = src; }
    play() { return Promise.resolve(); }
    pause() {}
  },
  AudioContext: class {
    constructor() { this.state = 'running'; }
    createOscillator() { return { type: '', frequency: { value: 0 }, connect() {}, start() {}, stop() {} }; }
    createGain() { return { gain: { value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
    get currentTime() { return 0; }
    get destination() { return {}; }
    resume() { return Promise.resolve(); }
  },
  speechSynthesis: {
    speak() {},
    cancel() {},
    getVoices() { return []; }
  },
  SpeechSynthesisUtterance: class {},
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  requestAnimationFrame(callback) { callback(); return 0; },
  setInterval: setInterval,
  clearInterval: clearInterval
};
mockWindow.webkitAudioContext = mockWindow.AudioContext;

// Create VM context
const context = vm.createContext({
  window: mockWindow,
  document: mockDocument,
  navigator: mockWindow.navigator,
  localStorage: mockWindow.localStorage,
  Audio: mockWindow.Audio,
  AudioContext: mockWindow.AudioContext,
  webkitAudioContext: mockWindow.webkitAudioContext,
  speechSynthesis: mockWindow.speechSynthesis,
  SpeechSynthesisUtterance: mockWindow.SpeechSynthesisUtterance,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  requestAnimationFrame: mockWindow.requestAnimationFrame,
  setInterval: setInterval,
  clearInterval: clearInterval,
  console: console
});

try {
  vm.runInContext(js, context);
  console.log('✅ 1. JavaScript initialization & syntax passed without errors.');
} catch (e) {
  console.error('❌ JavaScript runtime initialization error:', e);
  process.exit(1);
}

// Trigger DOMContentLoaded
console.log('--- TRIGGERING DOMContentLoaded EVENT ---');
mockDocument.dispatchEvent('DOMContentLoaded');
console.log('✅ 2. DOMContentLoaded event dispatched and handled cleanly.');

const run = (expr) => vm.runInContext(expr, context);

console.log('\n--- VERIFYING CORE ENGINE BEHAVIORS ---');

// 1. Data Verification
const signsLen = run('SIGNS_DATA.length');
console.log(`[VERIFY 1] Dataset Count: ${signsLen} signs loaded`);
if (signsLen !== 150) throw new Error('SIGNS_DATA count mismatch');

// 2. Language Toggle
console.log(`[VERIFY 2] Initial Lang: ${run('currentLang')}`);
const langToggleBtn = mockDocument.getElementById('lang-toggle-btn');
const langLabel = mockDocument.getElementById('lang-label');

langToggleBtn.click();
console.log(`   After Click 1: Lang = ${run('currentLang')}, UI Label = ${langLabel.textContent}`);
if (run('currentLang') !== 'en') throw new Error('Expected en after 1 click');

langToggleBtn.click();
console.log(`   After Click 2: Lang = ${run('currentLang')}, UI Label = ${langLabel.textContent}`);
if (run('currentLang') !== 'zh') throw new Error('Expected zh after 2 clicks');

langToggleBtn.click();
console.log(`   After Click 3: Lang = ${run('currentLang')}, UI Label = ${langLabel.textContent}`);
if (run('currentLang') !== 'ja') throw new Error('Expected ja after 3 clicks');

langToggleBtn.click();
console.log(`   After Click 4: Lang = ${run('currentLang')}, UI Label = ${langLabel.textContent}`);
if (run('currentLang') !== 'ko') throw new Error('Expected ko after 4 clicks');

// 3. Category Filter Chips
console.log('[VERIFY 3] Testing Category Filtering...');
const chips = mockDocument.querySelectorAll('.filter-chip-bar .chip');
console.log(`   Found ${chips.length} filter chips`);
chips.forEach(chip => {
  chip.click();
  const cat = chip.dataset.cat;
  const deckSize = run('activeDeck.length');
  console.log(`   Chip [${cat}]: activeDeck has ${deckSize} cards`);
});

// Reset to 'all'
chips[0].click();
const totalInDeck = run('activeDeck.length');
console.log(`   Reset to 'all': Deck contains ${totalInDeck} cards`);
if (totalInDeck !== 150) throw new Error(`Expected 150 cards in initial 'all' deck, got ${totalInDeck}`);

// 4. Swiping Like & Nope via Action Buttons
console.log('[VERIFY 4] Testing Action Buttons (Like, Nope, Undo)...');
const btnLike = mockDocument.getElementById('btn-like');
const btnNope = mockDocument.getElementById('btn-nope');
const btnUndo = mockDocument.getElementById('btn-undo');

const initialLearned = run('learnedIds.size');
const initialReview = run('reviewIds.size');

// Click Like (Got It)
btnLike.click();
console.log(`   Liked card: Learned size = ${run('learnedIds.size')} (was ${initialLearned})`);
if (run('learnedIds.size') !== initialLearned + 1) throw new Error('Learned set not incremented');

// In the UI, the next card becomes interactive after the 350ms swipe-out
// animation. Render the next card directly in this synchronous DOM mock.
run('renderDeck()');

// Click Nope (Need Review)
btnNope.click();
console.log(`   Noped card: Review size = ${run('reviewIds.size')} (was ${initialReview})`);
if (run('reviewIds.size') !== initialReview + 1) throw new Error('Review set not incremented');

// Click Undo
const historyBeforeUndo = run('undoHistory.length');
btnUndo.click();
console.log(`   Undo action: History length = ${run('undoHistory.length')} (was ${historyBeforeUndo})`);
if (run('undoHistory.length') !== historyBeforeUndo - 1) throw new Error('Undo did not pop history');

// 5. Pokedex Rendering
console.log('[VERIFY 5] Testing Pokedex Grid Rendering...');
run('renderPokedex()');
const pokedexGrid = mockDocument.getElementById('pokedex-grid');
const pokedexRatio = mockDocument.getElementById('pokedex-stat-ratio');
console.log(`   Pokedex grid children: ${pokedexGrid.children.length} items`);
console.log(`   Pokedex stat ratio text: "${pokedexRatio.textContent}"`);
if (pokedexGrid.children.length !== 150) throw new Error('Pokedex did not render exactly 150 cards');

// 6. Quiz System & 1.5s Speed Catch Mode
console.log('[VERIFY 6] Testing Quiz System & 1.5s Speed Mode...');
const btnModeSpeed = mockDocument.getElementById('btn-mode-speed');
const btnModeNormal = mockDocument.getElementById('btn-mode-normal');
const quizCategoryButtons = mockDocument.querySelectorAll('.quiz-category-btn');

console.log(`   Category choices available: ${quizCategoryButtons.length}`);
if (quizCategoryButtons.length !== 5) throw new Error('Expected five quiz category choices');

const restaurantQuizButton = quizCategoryButtons.find(button => button.dataset.category === 'restaurant');
restaurantQuizButton.click();
console.log(`   Selected quiz category: ${run('quizCategory')}, question pool remaining: ${run('quizQuestions.length')}`);
if (run('quizCategory') !== 'restaurant') throw new Error('Quiz category was not selected');
if (!run('quizQuestion') || run('quizQuestion.category') !== 'restaurant') {
  throw new Error('Quiz did not start with the selected category');
}

btnModeSpeed.click();
console.log(`   Switched to Speed Mode: quizMode = ${run('quizMode')}`);
if (run('quizMode') !== 'speed') throw new Error('Quiz mode not speed');

const speedTimerContainer = mockDocument.getElementById('speed-timer-container');
console.log(`   Speed timer container display: ${speedTimerContainer.style.display} (Expected: block)`);
if (!run("document.querySelector('.quiz-view').classList.contains('speed-countdown')")) {
  throw new Error('Speed quiz start notice was not shown');
}
run('clearSpeedTimers()');

btnModeNormal.click();
console.log(`   Switched to Normal Mode: quizMode = ${run('quizMode')}`);
if (run('quizMode') !== 'normal') throw new Error('Quiz mode not normal');

// 7. Situation mission learning and mission-only quiz
console.log('[VERIFY 7] Testing situation mission learning...');
run("reviewIds.clear(); startMission('restaurant_order')");
console.log(`   Active mission: ${run('currentMissionId')}, deck size: ${run('activeDeck.length')}`);
if (run('currentMissionId') !== 'restaurant_order' || run('activeDeck.length') === 0 || !run("activeDeck.every(sign => MISSIONS.find(m => m.id === 'restaurant_order').signIds.includes(sign.id))")) {
  throw new Error('Restaurant mission did not create its dedicated sign deck');
}
run("MISSIONS.find(m => m.id === 'restaurant_order').signIds.forEach(id => learnedIds.add(id)); startMissionQuiz('restaurant_order')");
console.log(`   Mission quiz pool: ${run('quizQuestions.length')}, category: ${run('quizCategory')}`);
if (run('quizCategory') !== 'mission' || run('quizQuestions.length') !== 7) {
  throw new Error('Mission quiz did not use the mission-only sign pool');
}

// 8. Review List bottom navigation
console.log('[VERIFY 8] Testing Review List bottom navigation...');
run("reviewIds.add(SIGNS_DATA[0].id); renderDeck()");
const reviewTab = mockDocument.querySelectorAll('.nav-tab-item').find(tab => tab.dataset.reviewTab === 'true');
if (!reviewTab) throw new Error('Review List bottom tab is missing');
reviewTab.click();
console.log(`   Review List deck size: ${run('activeDeck.length')}`);
if (run('currentCategory') !== 'review' || run('activeDeck.length') !== 1) {
  throw new Error('Review List tab did not show saved review cards');
}

// 9. Typecast Audio Trigger
console.log('[VERIFY 9] Testing Typecast Audio trigger function...');
run("speakKorean('김밥천국', 'res_001')");
console.log('   speakKorean executed without errors');

console.log('\n======================================================');
console.log('🎉 PASS: ALL INTERACTIVE WORKFLOWS VALIDATED! 🎉');
console.log('======================================================\n');
process.exit(0);

