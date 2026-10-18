import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type Ref } from 'react';
import { ActivityIndicator, Animated, Easing, Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector, type GestureType } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { useMotionPreference } from '../../core/ui/useMotionPreference';
import { signImages } from '../../core/data/generated/assets';
import { useI18n } from '../../core/i18n/I18nProvider';
import type { SignItem } from '../../core/model/SignItem';
import { useBackActions } from '../../core/navigation/BackActions';
import { colors } from '../../core/ui/theme';
import type { usePronunciation } from '../../core/audio/AudioLifecycle';

export interface FlipCardHandle { toggle(): void }
interface Props {
  ref?: Ref<FlipCardHandle>;
  blockers: GestureType[];
  moving: boolean;
  sign: SignItem;
  active: boolean;
  disabled: boolean;
  audio: ReturnType<typeof usePronunciation>;
  onTransitionChange(busy: boolean): void;
}

/** Card-only interaction; the deck owns decisions, saving and the next card. */
export function FlipCardItem({ sign, active, disabled, audio, onTransitionChange, ref, blockers, moving }: Props) {
  const { t, language } = useI18n();
  const { registerOverlay } = useBackActions();
  const { height } = useWindowDimensions();
  const rotation = useRef(new Animated.Value(0)).current;
  const [back, setBack] = useState(false);
  const [turning, setTurning] = useState(false);
  const [turnRequest, setTurnRequest] = useState(0);
  const locked = useRef(false);
  const generation = useRef(0);
  const reducedMotion = useMotionPreference();
  const [photoState, setPhotoState] = useState<'loading' | 'ready' | 'error'>('loading');
  const details = useRef<ScrollView>(null);
  const audioBusy = audio.state.source !== 'sfx' && ['loading', 'playing', 'tts'].includes(audio.state.phase);

  const turn = useCallback((next: boolean, interrupt = false) => {
    if (!active || (!interrupt && (disabled || moving || locked.current))) return;
    const request = ++generation.current;
    setTurnRequest(request);
    rotation.stopAnimation();
    locked.current = true;
    setTurning(true);
    onTransitionChange(true);
    void Haptics.selectionAsync().catch(() => {});
    Animated.timing(rotation, { toValue: next ? 1 : 0, duration: reducedMotion ? 0 : 300, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }).start(({ finished }) => {
      if (!finished || generation.current !== request) return;
      locked.current = false;
      setBack(next);
      setTurning(false);
      onTransitionChange(false);
      if (!next) details.current?.scrollTo({ y: 0, animated: false });
    });
  }, [active, disabled, moving, onTransitionChange, reducedMotion, rotation]);

  useEffect(() => {
    if (active && (back || turning)) return registerOverlay(() => turn(false, true));
  }, [active, back, turning, turnRequest, registerOverlay, turn]);
  useEffect(() => {
    if (!active) {
      generation.current++;
      rotation.stopAnimation();
      rotation.setValue(0);
      locked.current = false;
      setBack(false);
      setTurning(false);
      onTransitionChange(false);
      details.current?.scrollTo({ y: 0, animated: false });
    }
    return () => { generation.current++; rotation.stopAnimation(); locked.current = false; onTransitionChange(false); };
  }, [active, onTransitionChange, rotation]);

  useImperativeHandle(ref, () => ({ toggle: () => turn(!back) }), [back, turn]);
  const scrollGesture = useMemo(() => Gesture.Native().simultaneousWithExternalGesture(...blockers), [blockers]);
  const blocked = !active || disabled || turning || moving;
  const audioControls = (side: string) => <GestureControls blockers={blockers}><View style={styles.audio}>
    <Pressable accessibilityRole="button" disabled={blocked} accessibilityState={{ disabled: blocked }} testID={`pronunciation-play-${side}`}
      onPress={event => { event.stopPropagation(); void audio.speak(sign.nameKorean, sign.id); }} style={[styles.audioButton, blocked && styles.disabled]}>
      <Text style={styles.actionText}>🔊 {t('listen')}</Text>
    </Pressable>
    {audioBusy && <Pressable accessibilityRole="button" testID={`pronunciation-stop-${side}`} onPress={event => { event.stopPropagation(); void audio.stop().catch(() => {}); }} style={styles.secondaryButton}><Text style={styles.link}>{t('stop')}</Text></Pressable>}
  </View></GestureControls>;
  const flipControl = (side: 'front' | 'back') => <GestureControls blockers={blockers}><Pressable accessibilityRole="button" disabled={blocked} accessibilityState={{ disabled: blocked }}
    testID={`card-flip-${side}`} onPress={event => { event.stopPropagation(); turn(side === 'front'); }} style={styles.secondaryButton}>
    <Text style={styles.link}>{t(side === 'front' ? 'showMeaning' : 'showPhoto')} ↻</Text>
  </Pressable></GestureControls>;

  return <View style={styles.container}>
    <View style={[styles.card, { minHeight: Math.min(640, Math.max(460, height * 0.62)) }]} testID="learning-card">
      <Animated.View pointerEvents={!back && !turning ? 'auto' : 'none'} accessibilityElementsHidden={back || turning} importantForAccessibility={back || turning ? 'no-hide-descendants' : 'auto'}
        style={[styles.face, { opacity: rotation.interpolate({ inputRange: [0, 0.4999, 0.5, 1], outputRange: [1, 1, 0, 0] }), transform: [{ perspective: 1200 }, { rotateY: rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) }] }]}>
        <View style={styles.front}>
          <View style={styles.photo}>
            {photoState !== 'error' && <Image source={signImages[sign.id]} resizeMode="contain" style={styles.image} accessibilityLabel={t('photo', { name: sign.nameKorean })}
              onLoad={() => setPhotoState('ready')} onError={() => setPhotoState('error')} />}
            {photoState === 'loading' && <View pointerEvents="none" style={styles.photoNotice}><ActivityIndicator color={colors.primaryText} /><Text style={styles.body}>{t('photoLoading')}</Text></View>}
            {photoState === 'error' && <Text accessibilityRole="alert" style={styles.body}>{t('photoError')}</Text>}
          </View>
          <View style={styles.frontContent}>
            <Text style={styles.name} accessibilityRole="header">{sign.nameKorean}</Text>
            <Text style={styles.roman}>{sign.pronunciationRoman}</Text>
            {audioControls('front')}
            {flipControl('front')}
          </View>
        </View>
      </Animated.View>
      <Animated.View pointerEvents={back && !turning ? 'auto' : 'none'} accessibilityElementsHidden={!back || turning} importantForAccessibility={!back || turning ? 'no-hide-descendants' : 'auto'}
        style={[styles.face, styles.back, { opacity: rotation.interpolate({ inputRange: [0, 0.4999, 0.5, 1], outputRange: [0, 0, 1, 1] }), transform: [{ perspective: 1200 }, { rotateY: rotation.interpolate({ inputRange: [0, 1], outputRange: ['-180deg', '0deg'] }) }] }]}>
        <GestureDetector gesture={scrollGesture}><ScrollView ref={details} nestedScrollEnabled contentContainerStyle={styles.backContent} style={styles.details}>
          <View style={styles.explanation}>
            <Text style={styles.tag}>{t(sign.category)} · {t(sign.difficulty)}</Text>
            <Text style={styles.name} accessibilityRole="header">{sign.nameKorean}</Text>
            <Text style={styles.roman}>{sign.pronunciationRoman}</Text>
            <Text style={styles.summary}>{sign.summary[language]}</Text>
            <Text style={styles.heading} accessibilityRole="header">{t('aboutPlace')}</Text>
            <Text style={styles.body}>{sign.description[language]}</Text>
            <Text style={styles.heading} accessibilityRole="header">{t('visitTips')}</Text>
            {sign.visitTips[language].map((tip, index) => <Text style={styles.body} key={index}>• {tip}</Text>)}
          </View>
          {audioControls('back')}
          {flipControl('back')}
        </ScrollView></GestureDetector>
      </Animated.View>
    </View>
    <Text style={styles.sideStatus} accessibilityLiveRegion="polite">{t(back ? 'cardBack' : 'cardFront')}</Text>
    {audio.state.phase !== 'idle' && audio.state.source !== 'sfx' && <Text style={styles.body} accessibilityLiveRegion="polite">{t(audio.state.phase === 'loading' ? 'audioLoading' : audio.state.phase === 'playing' ? 'audioPlaying' : audio.state.phase === 'tts' ? 'audioTts' : audio.state.phase === 'unavailable' ? 'audioUnavailable' : 'audioError')}</Text>}
  </View>;
}

// Native controls win over the deck's tap/pan, including their touch area.
function GestureControls({ blockers, children }: { blockers: GestureType[]; children: React.ReactNode }) {
  const gesture = useMemo(() => Gesture.Native().shouldActivateOnStart(true).disallowInterruption(true).blocksExternalGesture(...blockers), [blockers]);
  return <GestureDetector gesture={gesture}><View collapsable={false}>{children}</View></GestureDetector>;
}

const styles = StyleSheet.create({
  container: { gap: 10 },
  card: { backgroundColor: colors.surface, borderRadius: 24, borderWidth: 1, borderColor: colors.border },
  face: { backfaceVisibility: 'hidden', borderRadius: 24, backgroundColor: colors.surface, flexGrow: 1 },
  front: { flexGrow: 1 },
  photo: { aspectRatio: 4 / 5, margin: 12, borderRadius: 16, overflow: 'hidden', backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 8 },
  image: { width: '100%', height: '100%' },
  photoNotice: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: colors.background },
  frontContent: { padding: 20, gap: 12 },
  back: { ...StyleSheet.absoluteFill },
  details: { flex: 1 },
  backContent: { padding: 20, gap: 16 },
  explanation: { gap: 14 },
  name: { color: colors.text, fontSize: 28, fontWeight: '800' },
  roman: { color: colors.muted, fontSize: 16 },
  tag: { color: colors.primaryText, fontSize: 14, fontWeight: '600' },
  summary: { color: colors.text, fontSize: 21, fontWeight: '700' },
  heading: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 8 },
  body: { color: colors.muted, fontSize: 16, lineHeight: 26 },
  audio: { gap: 8 },
  audioButton: { backgroundColor: colors.primaryText, minHeight: 48, padding: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionText: { color: colors.surface, fontSize: 16, fontWeight: '700' },
  secondaryButton: { minHeight: 48, padding: 12, alignItems: 'center', justifyContent: 'center' },
  link: { color: colors.primaryText, fontSize: 16, fontWeight: '600' },
  sideStatus: { color: colors.muted, fontSize: 13, textAlign: 'center' },
  disabled: { opacity: 0.4 },
});
