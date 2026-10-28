import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type ReactNode, type Ref } from 'react';
import { ActivityIndicator, Animated, Easing, Image, ScrollView, StyleSheet, Text, View, type AccessibilityActionEvent, type StyleProp, type ViewStyle } from 'react-native';
import { Gesture, GestureDetector, type GestureType } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { useMotionPreference } from '../../core/ui/useMotionPreference';
import { signImages } from '../../core/data/generated/assets';
import { useI18n } from '../../core/i18n/I18nProvider';
import type { SignItem } from '../../core/model/SignItem';
import type { Decision } from '../../core/progress/LearningDomain';
import { useBackActions } from '../../core/navigation/BackActions';
import { colors } from '../../core/ui/theme';
import { SignImageNotice } from '../../core/ui/SignImageNotice';
import type { usePronunciation } from '../../core/audio/AudioLifecycle';

export interface FlipCardHandle { toggle(): void }
interface CardControlProps {
  blockers: GestureType[];
  disabled?: boolean;
  accessibilityRole?: 'button';
  accessibilityLabel?: string;
  accessibilityState?: { disabled: boolean };
  testID: string;
  onPress(): void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/** One explicit tap recognizer, with the same activation for screen readers.
 * Avoid Native/LongPress wait-for recognizers surviving a playback UI update. */
function CardControl({ blockers, disabled = false, accessibilityLabel, testID, onPress, style, children }: CardControlProps) {
  const latest = useRef({ onPress, disabled });
  latest.current = { onPress, disabled };
  const activate = useCallback(() => { if (!latest.current.disabled) latest.current.onPress(); }, []);
  const tap = useMemo(() => Gesture.Tap().enabled(!disabled).maxDistance(10).blocksExternalGesture(...blockers).runOnJS(true)
    .onEnd((_event, success) => { if (success) activate(); }), [activate, blockers, disabled]);
  return <GestureDetector gesture={tap}>
    <View collapsable={false} accessible focusable accessibilityRole="button" accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }} accessibilityActions={[{ name: 'activate' }]}
      onAccessibilityAction={event => { if (event.nativeEvent.actionName === 'activate') activate(); }} onAccessibilityTap={activate}
      testID={testID} style={style}>{children}</View>
  </GestureDetector>;
}
interface Props {
  ref?: Ref<FlipCardHandle>;
  height: number;
  blockers: GestureType[];
  moving: boolean;
  sign: SignItem;
  active: boolean;
  disabled: boolean;
  audio: ReturnType<typeof usePronunciation>;
  onTransitionChange(busy: boolean): void;
  onDecision(decision: Decision): void;
}

/** Card-only interaction; the deck owns decisions, saving and the next card. */
export function FlipCardItem({ sign, active, disabled, audio, onTransitionChange, onDecision, ref, blockers, moving, height }: Props) {
  const { t, language } = useI18n();
  const { registerOverlay } = useBackActions();
  const rotation = useRef(new Animated.Value(0)).current;
  const [back, setBack] = useState(false);
  const [turning, setTurning] = useState(false);
  const [turnRequest, setTurnRequest] = useState(0);
  const locked = useRef(false);
  const generation = useRef(0);
  const reducedMotion = useMotionPreference();
  const [photoState, setPhotoState] = useState<'loading' | 'ready' | 'error'>('loading');
  const details = useRef<ScrollView>(null);
  const latestAudio = useRef(audio);
  latestAudio.current = audio;
  const audioBusy = audio.state.source !== 'sfx' && ['loading', 'playing', 'tts'].includes(audio.state.phase);
  // Keep control callbacks stable across loading/playing/finished React updates.
  const playPronunciation = useCallback(() => { void latestAudio.current.speak(sign.nameKorean, sign.id); }, [sign.nameKorean, sign.id]);
  const stopPronunciation = useCallback(() => { void latestAudio.current.stop().catch(() => {}); }, []);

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
  const showMeaning = useCallback(() => turn(true), [turn]);
  const showPhoto = useCallback(() => turn(false), [turn]);
  const scrollGesture = useMemo(() => Gesture.Native().simultaneousWithExternalGesture(...blockers), [blockers]);
  const blocked = !active || disabled || turning || moving;
  const decisionAccessibility = {
    accessibilityHint: t('swipeHint'),
    accessibilityActions: [{ name: 'review', label: t('swipeUnknown') }, { name: 'learned', label: t('learnedAction') }],
    onAccessibilityAction: (event: AccessibilityActionEvent) => {
      const action = event.nativeEvent.actionName;
      if (!blocked && (action === 'review' || action === 'learned')) onDecision(action);
    },
  };
  const audioStatus = audio.state.phase !== 'idle' && audio.state.source !== 'sfx' && <Text style={styles.audioStatus} accessibilityLiveRegion="polite">{t(audio.state.phase === 'loading' ? 'audioLoading' : audio.state.phase === 'playing' ? 'audioPlaying' : audio.state.phase === 'tts' ? 'audioTts' : audio.state.phase === 'unavailable' ? 'audioUnavailable' : 'audioError')}</Text>;
  const audioControls = (side: string) => <View style={[styles.audio, side === 'front' ? styles.frontAudio : styles.backAudio]}>
    <CardControl blockers={blockers} accessibilityRole="button" accessibilityLabel={t('listen')} disabled={blocked} accessibilityState={{ disabled: blocked }} testID={`pronunciation-play-${side}`}
      onPress={playPronunciation} style={[styles.audioButton, side === 'front' && styles.frontAudioButton, blocked && styles.disabled]}>
      <Text style={styles.actionText}>{side === 'front' ? '🔊' : `🔊 ${t('listen')}`}</Text>
    </CardControl>
    {audioBusy && <CardControl blockers={blockers} disabled={blocked} accessibilityRole="button" accessibilityLabel={t('stop')} testID={`pronunciation-stop-${side}`} onPress={stopPronunciation} style={styles.secondaryButton}><Text style={styles.link}>{side === 'front' ? '■' : t('stop')}</Text></CardControl>}
  </View>;
  const flipControl = (side: 'front' | 'back') => <CardControl blockers={blockers} accessibilityRole="button" disabled={blocked} accessibilityState={{ disabled: blocked }}
    testID={`card-flip-${side}`} onPress={side === 'front' ? showMeaning : showPhoto} style={[styles.secondaryButton, side === 'front' ? styles.frontFlipButton : styles.backFlipButton]}>
    <Text style={styles.link}>{t(side === 'front' ? 'showMeaning' : 'showPhoto')} ↻</Text>
  </CardControl>;

  return <View style={styles.container}>
    <View style={[styles.card, { height }]} testID="learning-card">
      <Animated.View pointerEvents={!back && !turning ? 'auto' : 'none'} accessibilityElementsHidden={back || turning} importantForAccessibility={back || turning ? 'no-hide-descendants' : 'auto'}
        style={[styles.face, { opacity: rotation.interpolate({ inputRange: [0, 0.4999, 0.5, 1], outputRange: [1, 1, 0, 0] }), transform: [{ perspective: 1200 }, { rotateY: rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) }] }]}>
        <View style={styles.front}>
          <View style={styles.photo}>
            {photoState !== 'error' && <Image source={signImages[sign.id]} resizeMode="contain" style={styles.image} accessibilityLabel={t('photo', { name: sign.nameKorean })} {...decisionAccessibility}
              onLoad={() => setPhotoState('ready')} onError={() => setPhotoState('error')} />}
            {photoState === 'loading' && <View pointerEvents="none" style={styles.photoNotice}><ActivityIndicator color={colors.primaryText} /><Text style={styles.body}>{t('photoLoading')}</Text></View>}
            {photoState === 'error' && <Text accessibilityRole="alert" style={styles.body}>{t('photoError')}</Text>}
          </View>
          <View style={styles.frontContent}>
            <SignImageNotice sign={sign} />
            <Text style={styles.name} numberOfLines={2} accessibilityRole="header" {...decisionAccessibility}>{sign.nameKorean}</Text>
            <Text style={styles.roman} numberOfLines={1}>{sign.pronunciationRoman}</Text>
            {audioStatus}
            <View style={styles.frontActions}>{audioControls('front')}{flipControl('front')}</View>
          </View>
        </View>
      </Animated.View>
      <Animated.View pointerEvents={back && !turning ? 'auto' : 'none'} accessibilityElementsHidden={!back || turning} importantForAccessibility={!back || turning ? 'no-hide-descendants' : 'auto'}
        style={[styles.face, styles.back, { opacity: rotation.interpolate({ inputRange: [0, 0.4999, 0.5, 1], outputRange: [0, 0, 1, 1] }), transform: [{ perspective: 1200 }, { rotateY: rotation.interpolate({ inputRange: [0, 1], outputRange: ['-180deg', '0deg'] }) }] }]}>
        <GestureDetector gesture={scrollGesture}><ScrollView ref={details} nestedScrollEnabled contentContainerStyle={styles.backContent} style={styles.details}>
          <View style={styles.explanation}>
            <Text style={styles.tag}>{t(sign.category)} · {t(sign.difficulty)}</Text>
            <Text style={styles.name} accessibilityRole="header" {...decisionAccessibility}>{sign.nameKorean}</Text>
            <Text style={styles.roman}>{sign.pronunciationRoman}</Text>
            <Text style={styles.summary}>{sign.summary[language]}</Text>
            <Text style={styles.heading} accessibilityRole="header">{t('aboutPlace')}</Text>
            <Text style={styles.body}>{sign.description[language]}</Text>
            <Text style={styles.heading} accessibilityRole="header">{t('visitTips')}</Text>
            {sign.visitTips[language].map((tip, index) => <Text style={styles.body} key={index}>• {tip}</Text>)}
          </View>
        </ScrollView></GestureDetector>
        {/* Interactive native buttons must stay outside the nested native scroll
            recognizer, so a completed press cannot retain its swipe responder. */}
        <View style={styles.backFooter} testID="card-back-controls">
          {audioStatus}
          <View style={styles.backActions}>{audioControls('back')}{flipControl('back')}</View>
        </View>
      </Animated.View>
    </View>
  </View>;
}

const styles = StyleSheet.create({
  container: {},
  card: { backgroundColor: colors.surface, borderRadius: 24, borderWidth: 1, borderColor: colors.border, shadowColor: '#0F172A', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
  face: { ...StyleSheet.absoluteFill, backfaceVisibility: 'hidden', borderRadius: 24, backgroundColor: colors.surface, overflow: 'hidden' },
  front: { flex: 1 },
  photo: { flex: 1, minHeight: 100, margin: 10, marginBottom: 0, borderRadius: 16, overflow: 'hidden', backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 4 },
  image: { width: '100%', height: '100%' },
  photoNotice: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: colors.background },
  frontContent: { padding: 14, gap: 6 },
  frontActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  frontAudio: { flexDirection: 'row' },
  backAudio: { flex: 1 },
  backFooter: { padding: 12, gap: 6, borderTopWidth: 1, borderTopColor: colors.border },
  backActions: { flexDirection: 'row', gap: 8 },
  backFlipButton: { flex: 1, justifyContent: 'center' },
  frontAudioButton: { width: 48, padding: 10 },
  frontFlipButton: { flex: 1, backgroundColor: colors.background, borderRadius: 14 },
  audioStatus: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  back: { ...StyleSheet.absoluteFill },
  details: { flex: 1 },
  backContent: { padding: 20, gap: 16 },
  explanation: { gap: 14 },
  name: { color: colors.text, fontSize: 24, fontWeight: '800' },
  roman: { color: colors.muted, fontSize: 14 },
  tag: { color: colors.primaryText, fontSize: 14, fontWeight: '600' },
  summary: { color: colors.text, fontSize: 21, fontWeight: '700' },
  heading: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 8 },
  body: { color: colors.muted, fontSize: 16, lineHeight: 26 },
  audio: { gap: 8 },
  audioButton: { backgroundColor: colors.primaryText, minHeight: 48, padding: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionText: { color: colors.surface, fontSize: 16, fontWeight: '700' },
  secondaryButton: { minHeight: 48, padding: 12, alignItems: 'center', justifyContent: 'center' },
  link: { color: colors.primaryText, fontSize: 16, fontWeight: '600' },
  disabled: { opacity: 0.4 },
});
