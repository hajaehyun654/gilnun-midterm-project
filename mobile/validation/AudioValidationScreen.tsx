import { useEffect, useRef, useState } from 'react';
import { AppState, Pressable, ScrollView, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import { AudioService, type AudioRuntime } from '../src/core/audio/AudioService';
import { getSignById } from '../src/core/data/signCatalog';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const missing = { uri: 'file:///data/local/tmp/gilnun-deliberately-missing.mp3' };
const fakeKorean: Speech.Voice = { identifier: 'validation-ko', language: 'ko-KR', name: 'Injected Korean voice', quality: Speech.VoiceQuality.Default };

// Available only behind __DEV__ and an explicit Metro environment flag.
export default function AudioValidationScreen() {
  const [lines, setLines] = useState<string[]>([]);
  const service = useRef<AudioService | null>(null);
  const unlisten = useRef<(() => void) | undefined>(undefined);
  const log = (event: unknown) => {
    const line = JSON.stringify({ at: Date.now(), event });
    console.info('[Gilnun validation]', line);
    setLines(previous => [...previous.slice(-35), line]);
  };
  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      log({ appState: state });
      service.current?.setEnabled(state === 'active');
    });
    return () => { subscription.remove(); unlisten.current?.(); void service.current?.stop().catch(() => {}); };
  }, []);
  const start = async (name: string, overrides: Partial<AudioRuntime> = {}) => {
    await service.current?.stop();
    unlisten.current?.();
    setLines([]);
    const next = new AudioService(overrides);
    service.current = next;
    unlisten.current = next.subscribe(() => log(next.getSnapshot()));
    log({ case: name });
    return next;
  };
  const run = async (name: string) => {
    try {
      if (name === 'voices') {
        const voices = await Speech.getAvailableVoicesAsync();
        log({ voiceCount: voices.length, korean: voices.filter(v => /^ko(?:[-_]|$)/i.test(v.language)).map(v => ({ id: v.identifier, language: v.language })) });
        return;
      }
      if (name === 'stop') { await service.current?.stop(); return; }
      let overrides: Partial<AudioRuntime> = {};
      if (['fallback', 'no-voice', 'tts-error', 'voice-error'].includes(name)) overrides.sourceForSign = () => missing;
      if (name === 'no-voice') overrides.getVoices = async () => [];
      if (name === 'tts-error') {
        overrides.getVoices = async () => [fakeKorean];
        overrides.speak = (_text, options) => { options?.onError?.(new Error('Injected native TTS synthesis failure')); };
      }
      if (name === 'voice-error') overrides.getVoices = async () => { throw new Error('Injected voice enumeration failure'); };
      if (name === 'cancel') {
        let calls = 0;
        overrides = { sourceForSign: () => missing, getVoices: () => new Promise(resolve => setTimeout(() => resolve([fakeKorean]), 2000)), speak: () => { calls++; } };
        const next = await start(name, overrides);
        await next.speakKorean('김밥천국', 'res_001');
        setTimeout(() => { void next.stop(); }, 100);
        setTimeout(() => log({ cancelledSpeakCalls: calls, final: next.getSnapshot() }), 2600);
        return;
      }
      const next = await start(name, overrides);
      if (name === 'chime') await next.playQuizSuccessDing();
      else if (name === 'buzzer') await next.playQuizWrongBuzzer();
      else if (name === 'repeat') {
        void next.speakKorean('김밥천국', 'res_001');
        void next.speakKorean(getSignById('res_002')!.nameKorean, 'res_002');
        await next.speakKorean(getSignById('res_003')!.nameKorean, 'res_003');
      } else await next.speakKorean('김밥천국', 'res_001');
    } catch (error) { log({ error: String(error) }); }
  };
  return <SafeAreaProvider><SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}><ScrollView contentContainerStyle={{ padding: 20, gap: 8 }}>
    <Text accessibilityRole="header">Gilnun audio validation (DEV ONLY)</Text>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {['voices', 'mp3', 'fallback', 'no-voice', 'tts-error', 'voice-error', 'repeat', 'cancel', 'chime', 'buzzer', 'stop'].map(name =>
        <Pressable key={name} testID={`audio-case-${name}`} accessibilityRole="button" onPress={() => { void run(name); }} style={{ padding: 14, borderWidth: 1, borderRadius: 8 }}><Text>{name}</Text></Pressable>)}
    </View>
    {lines.map((line, index) => <Text key={index} selectable style={{ fontSize: 12 }}>{line}</Text>)}
  </ScrollView></SafeAreaView></SafeAreaProvider>;
}
