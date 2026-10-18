import { useEffect, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';
import { audioService } from './AudioService';

export function AudioLifecycle() {
  useEffect(() => {
    audioService.setEnabled(AppState.currentState === 'active');
    const subscription = AppState.addEventListener('change', state => audioService.setEnabled(state === 'active'));
    return () => { subscription.remove(); audioService.setEnabled(false); };
  }, []);
  return null;
}

export function usePronunciation(active: boolean, signId: string | undefined, language: string) {
  const state = useSyncExternalStore(audioService.subscribe, audioService.getSnapshot, audioService.getSnapshot);
  useEffect(() => {
    if (!active) void audioService.stop().catch(() => {});
    return () => { void audioService.stop().catch(() => {}); };
  }, [active, signId, language]);
  return { state, speak: audioService.speakKorean.bind(audioService), stop: audioService.stop };
}
