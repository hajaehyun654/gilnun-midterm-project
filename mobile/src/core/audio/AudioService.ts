import { createAudioPlayer, setAudioModeAsync, type AudioPlayer, type AudioSource } from 'expo-audio';
import * as Speech from 'expo-speech';
import { signAudio } from '../data/generated/assets';
import type { SignId } from '../model/SignItem';

export type AudioPhase = 'idle' | 'loading' | 'playing' | 'tts' | 'unavailable' | 'error';
export type AudioSnapshot = Readonly<{ phase: AudioPhase; source: 'mp3' | 'tts' | 'sfx' | null; finished: boolean }>;
export interface AudioServicePort {
  speakKorean(text: string, signId?: SignId): Promise<void>;
  isKoreanVoiceAvailable(): Promise<boolean>;
  playQuizSuccessDing(): Promise<void>;
  playQuizWrongBuzzer(): Promise<void>;
  stop(): Promise<void>;
}

const success = require('../../../assets/sfx/success.wav');
const buzzer = require('../../../assets/sfx/buzzer.wav');

// Dependency boundary also lets the validation app reproduce failures without
// replacing production assets or changing the device's installed TTS voices.
export type AudioRuntime = {
  createPlayer: typeof createAudioPlayer;
  configureMode: typeof setAudioModeAsync;
  getVoices: typeof Speech.getAvailableVoicesAsync;
  speak: typeof Speech.speak;
  stopSpeech: typeof Speech.stop;
  sourceForSign: (id: SignId) => AudioSource | undefined;
};
const nativeRuntime: AudioRuntime = {
  createPlayer: createAudioPlayer, configureMode: setAudioModeAsync,
  getVoices: Speech.getAvailableVoicesAsync, speak: Speech.speak, stopSpeech: Speech.stop,
  sourceForSign: id => signAudio[id],
};

export class AudioService implements AudioServicePort {
  private readonly runtime: AudioRuntime;
  constructor(overrides: Partial<AudioRuntime> = {}) { this.runtime = { ...nativeRuntime, ...overrides }; }
  private generation = 0;
  private snapshot: AudioSnapshot = { phase: 'idle', source: null, finished: false };
  private listeners = new Set<() => void>();
  private disposePlayback?: () => void;
  private stopQueue: Promise<void> = Promise.resolve();
  private mode?: Promise<void>;
  private enabled = true;

  getSnapshot = () => this.snapshot;
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  private publish(phase: AudioPhase, source: AudioSnapshot['source'] = null, finished = false) {
    this.snapshot = { phase, source, finished };
    if (__DEV__) console.info('[Gilnun audio]', phase, source);
    this.listeners.forEach(listener => listener());
  }
  private current(token: number) { return token === this.generation && this.enabled; }
  setEnabled(enabled: boolean) { this.enabled = enabled; if (!enabled) void this.stop().catch(() => {}); }

  stop = (): Promise<void> => {
    const token = ++this.generation;
    this.disposePlayback?.();
    this.disposePlayback = undefined;
    this.publish('idle');
    // Serialize native TTS stop so an old stop cannot cancel a newer utterance.
    this.stopQueue = this.stopQueue.catch(() => {}).then(() => this.runtime.stopSpeech());
    void this.stopQueue.catch(() => { if (token === this.generation) this.publish('error'); });
    return this.stopQueue;
  };

  private async voices() {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        this.runtime.getVoices(),
        new Promise<never>((_, reject) => { timeout = setTimeout(() => reject(new Error('Voice discovery timeout')), 5000); }),
      ]);
    } finally { if (timeout) clearTimeout(timeout); }
  }
  async isKoreanVoiceAvailable() {
    try { return (await this.voices()).some(voice => /^ko(?:[-_]|$)/i.test(voice.language)); }
    catch { return false; }
  }

  private async fallback(text: string, token: number) {
    if (!this.current(token)) return;
    this.disposePlayback?.();
    this.disposePlayback = undefined;
    try {
      const voice = (await this.voices()).find(item => /^ko(?:[-_]|$)/i.test(item.language));
      if (!this.current(token)) return;
      if (!voice) { this.publish('unavailable'); return; }
      let timeout: ReturnType<typeof setTimeout> | undefined;
      let finished = false;
      this.disposePlayback = () => { if (timeout) clearTimeout(timeout); };
      const finish = (phase: AudioPhase, completed = false) => {
        if (finished || !this.current(token)) return;
        finished = true;
        this.disposePlayback?.(); this.disposePlayback = undefined;
        this.publish(phase, null, completed);
      };
      // A broken/offline TTS engine must not leave the UI busy forever.
      timeout = setTimeout(() => {
        if (!this.current(token)) return;
        void this.stop().catch(() => {});
        this.publish('error');
      }, 15000);
      this.publish('tts', 'tts');
      this.runtime.speak(text, { language: 'ko-KR', voice: voice.identifier, rate: 0.9,
        onDone: () => finish('idle', true), onStopped: () => finish('idle'), onError: () => finish('error') });
    } catch {
      if (this.current(token)) { this.disposePlayback?.(); this.disposePlayback = undefined; this.publish('error'); }
    }
  }

  private async play(source: AudioSource, fallbackText?: string) {
    const stopped = this.stop();
    const token = this.generation;
    if (!this.current(token)) return;
    this.publish('loading', fallbackText ? 'mp3' : 'sfx');
    try { await stopped; }
    catch { if (this.current(token)) this.publish('error'); return; }
    try {
      if (!this.current(token)) return;
      this.mode ??= this.runtime.configureMode({ shouldPlayInBackground: false, interruptionMode: 'doNotMix', shouldRouteThroughEarpiece: false }).catch(error => { this.mode = undefined; throw error; });
      await this.mode;
      if (!this.current(token)) return;
      let player: AudioPlayer | undefined;
      let subscription: { remove(): void } | undefined;
      let timeout: ReturnType<typeof setTimeout> | undefined;
      let started = false;
      let failed = false;
      const release = () => {
        if (timeout) clearTimeout(timeout);
        try { subscription?.remove(); } catch { /* Listener already detached. */ }
        try { player?.pause(); } catch { /* Already released by native teardown. */ }
        try { player?.remove(); } catch { /* Already released by native teardown. */ }
      };
      this.disposePlayback = release;
      const failure = () => {
        if (failed || !this.current(token)) return;
        failed = true;
        if (fallbackText) void this.fallback(fallbackText, token);
        else { release(); this.disposePlayback = undefined; this.publish('error'); }
      };
      timeout = setTimeout(failure, 8000);
      player = this.runtime.createPlayer(source, { updateInterval: 100 });
      subscription = player.addListener('playbackStatusUpdate', status => {
        if (!this.current(token) || failed) return;
        if (status.error) { failure(); return; }
        if (status.didJustFinish) { release(); this.disposePlayback = undefined; this.publish('idle', null, true); return; }
        if (status.isLoaded && !started) {
          started = true;
          if (timeout) clearTimeout(timeout);
          try { player!.play(); this.publish('playing', fallbackText ? 'mp3' : 'sfx'); } catch { failure(); }
        }
      });
      if (player.isLoaded) { started = true; clearTimeout(timeout); player.play(); this.publish('playing', fallbackText ? 'mp3' : 'sfx'); }
    } catch {
      if (!this.current(token)) return;
      if (fallbackText) await this.fallback(fallbackText, token);
      else { this.disposePlayback?.(); this.disposePlayback = undefined; this.publish('error'); }
    }
  }

  async speakKorean(text: string, signId?: SignId) {
    const source = signId ? this.runtime.sourceForSign(signId) : undefined;
    if (source) return this.play(source, text);
    const stopped = this.stop(); const token = this.generation;
    try { await stopped; await this.fallback(text, token); } catch { if (this.current(token)) this.publish('error'); }
  }
  playQuizSuccessDing() { return this.play(success); }
  playQuizWrongBuzzer() { return this.play(buzzer); }
}

export const audioService = new AudioService();
