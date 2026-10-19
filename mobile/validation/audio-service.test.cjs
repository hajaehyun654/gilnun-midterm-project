const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const source = fs.readFileSync(path.resolve(__dirname, '../src/core/audio/AudioService.ts'), 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const flush = async () => { for (let i = 0; i < 30; i++) await Promise.resolve(); };

function fixture(overrides = {}) {
  let now = 0, nextTimer = 0;
  const timers = new Map();
  const exports = {};
  const events = [], players = [], speeches = [];
  const native = {
    createAudioPlayer: () => { throw Error('Must inject a player'); }, setAudioModeAsync: async () => {},
    stop: async () => {}, getAvailableVoicesAsync: async () => [], speak: () => {},
  };
  vm.runInNewContext(code, { exports, __DEV__: false, console,
    setTimeout: (fn, delay) => { const id = ++nextTimer; timers.set(id, { fn, due: now + delay }); return id; },
    clearTimeout: id => timers.delete(id),
    require: name => name === 'expo-audio' || name === 'expo-speech' ? native : name.includes('generated/assets') ? { signAudio: {} } : 1,
  });
  const service = new exports.AudioService({
    configureMode: async () => {}, stopSpeech: async () => {},
    getVoices: async () => [{ identifier: 'ko-local', language: 'ko-KR' }],
    speak: (text, options) => speeches.push({ text, options }), sourceForSign: () => 1,
    createPlayer: () => {
      let listener;
      const player = { isLoaded: false, plays: 0, removed: false,
        play() { this.plays++; }, pause() {}, remove() { this.removed = true; },
        addListener(_name, callback) { listener = callback; return { remove() { listener = undefined; } }; },
        emit(status) { listener?.(status); },
      };
      players.push(player); return player;
    }, ...overrides,
  });
  service.subscribe(() => events.push(JSON.parse(JSON.stringify(service.getSnapshot()))));
  return { service, players, speeches, events, timers, async tick(ms) {
    now += ms;
    for (const [id, timer] of [...timers]) if (timer.due <= now) { timers.delete(id); timer.fn(); }
    await flush();
  } };
}

test('MP3 load/play/finish releases player and returns idle', async () => {
  const f = fixture(); await f.service.speakKorean('김밥천국', 'res_001');
  f.players[0].emit({ isLoaded: true });
  assert.equal(f.service.getSnapshot().phase, 'playing'); assert.equal(f.players[0].plays, 1);
  f.players[0].emit({ didJustFinish: true });
  assert.equal(f.service.getSnapshot().phase, 'idle'); assert.equal(f.players[0].removed, true);
  assert.equal(f.service.getSnapshot().finished, true);
  await f.service.stop(); assert.equal(f.service.getSnapshot().finished, false);
  assert.equal(f.timers.size, 0);
});
test('actual player error path chooses Korean TTS and releases MP3', async () => {
  const f = fixture(); await f.service.speakKorean('김밥천국', 'res_001');
  f.players[0].emit({ error: 'File missing' }); await flush();
  assert.equal(f.players[0].removed, true); assert.equal(f.service.getSnapshot().phase, 'tts');
  assert.equal(f.speeches[0].options.language, 'ko-KR');
  f.speeches[0].options.onDone(); assert.equal(f.service.getSnapshot().phase, 'idle'); assert.equal(f.service.getSnapshot().finished, true);
});
test('no Korean voice does not speak in another language', async () => {
  const f = fixture({ getVoices: async () => [{ identifier: 'en', language: 'en-US' }] });
  await f.service.speakKorean('김밥천국', 'res_001'); f.players[0].emit({ error: 'Missing' }); await flush();
  assert.equal(f.service.getSnapshot().phase, 'unavailable'); assert.equal(f.speeches.length, 0);
});
test('native synthesis onError settles as error without stale timeout', async () => {
  const f = fixture(); await f.service.speakKorean('김밥천국');
  f.speeches[0].options.onError(new Error('TTS failed'));
  assert.equal(f.service.getSnapshot().phase, 'error'); assert.equal(f.timers.size, 0);
});
test('voice enumeration rejection is an error', async () => {
  const f = fixture({ getVoices: async () => { throw Error('Engine unavailable'); } });
  await f.service.speakKorean('김밥천국'); assert.equal(f.service.getSnapshot().phase, 'error');
});
test('MP3 loading timeout falls back exactly once', async () => {
  const f = fixture(); await f.service.speakKorean('김밥천국', 'res_001'); await f.tick(8000);
  assert.equal(f.speeches.length, 1); assert.equal(f.service.getSnapshot().phase, 'tts');
});
test('voice discovery cannot hang longer than five seconds', async () => {
  const f = fixture({ getVoices: () => new Promise(() => {}) });
  const pending = f.service.speakKorean('김밥천국'); await flush(); await f.tick(5000); await pending;
  assert.equal(f.service.getSnapshot().phase, 'error');
});
test('synthesis timeout stops the engine and reports error', async () => {
  const f = fixture(); await f.service.speakKorean('김밥천국'); await f.tick(15000);
  assert.equal(f.service.getSnapshot().phase, 'error');
});
test('rapid requests create only the latest player', async () => {
  const f = fixture(); await Promise.all([f.service.speakKorean('첫째', 'res_001'), f.service.speakKorean('둘째', 'res_002'), f.service.speakKorean('셋째', 'res_003')]);
  assert.equal(f.players.length, 1); f.players[0].emit({ isLoaded: true }); assert.equal(f.players[0].plays, 1);
});
test('stop during pending voice lookup prevents delayed synthesis', async () => {
  let resolve;
  const f = fixture({ getVoices: () => new Promise(done => { resolve = done; }) });
  const pending = f.service.speakKorean('김밥천국'); await flush(); await f.service.stop();
  resolve([{ identifier: 'ko', language: 'ko-KR' }]); await pending;
  assert.equal(f.speeches.length, 0); assert.equal(f.service.getSnapshot().phase, 'idle');
});
test('background stop disposes audio and rejects new playback until active', async () => {
  const f = fixture(); await f.service.speakKorean('김밥천국', 'res_001'); f.players[0].emit({ isLoaded: true });
  f.service.setEnabled(false); await flush();
  assert.equal(f.players[0].removed, true); assert.equal(f.service.getSnapshot().phase, 'idle');
  await f.service.speakKorean('새 요청', 'res_002'); assert.equal(f.players.length, 1);
  f.service.setEnabled(true); assert.equal(f.service.getSnapshot().phase, 'idle');
});
test('failed TTS stop does not start an overlapping player or fallback', async () => {
  const f = fixture({ stopSpeech: async () => { throw Error('Stop failed'); } });
  await f.service.speakKorean('김밥천국', 'res_001');
  assert.equal(f.players.length, 0); assert.equal(f.speeches.length, 0); assert.equal(f.service.getSnapshot().phase, 'error');
});
