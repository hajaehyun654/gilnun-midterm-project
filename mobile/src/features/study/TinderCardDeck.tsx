import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector, type NativeGesture } from 'react-native-gesture-handler';
import Animated, { cancelAnimation, Extrapolation, interpolate, ReduceMotion, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import * as Haptics from 'expo-haptics';
import type { usePronunciation } from '../../core/audio/AudioLifecycle';
import { audioService } from '../../core/audio/AudioService';
import { useI18n } from '../../core/i18n/I18nProvider';
import type { SignId, SignItem } from '../../core/model/SignItem';
import type { Decision } from '../../core/progress/LearningDomain';
import { useBackActions } from '../../core/navigation/BackActions';
import { useMotionPreference } from '../../core/ui/useMotionPreference';
import { signImages } from '../../core/data/generated/assets';
import { FlipCardItem, type FlipCardHandle } from './FlipCardItem';

interface Props {
  cardHeight: number;
  sign: SignItem;
  nextSign?: SignItem;
  active: boolean;
  disabled: boolean;
  paused: boolean;
  scrollGesture: NativeGesture;
  audio: ReturnType<typeof usePronunciation>;
  entrance: -1 | 0 | 1;
  canDecide(id: SignId): boolean;
  onDecision(id: SignId, decision: Decision): boolean;
  onBusyChange(busy: boolean): void;
}

export function TinderCardDeck(props: Props) {
  const { sign, nextSign, active, disabled, paused, scrollGesture, audio, entrance, cardHeight } = props;
  const { t } = useI18n();
  const { width, height } = useWindowDimensions();
  const reduced = useMotionPreference();
  const latest = useRef(props);
  latest.current = props;
  const mounted = useRef(true);
  const pending = useRef(false);
  const flipping = useRef(false);
  const request = useRef(0);
  const layout = useRef({ width, height });
  const card = useRef<FlipCardHandle>(null);
  const [moving, setMoving] = useState(entrance !== 0 && !reduced);
  const [turning, setTurning] = useState(false);
  const { registerOverlay } = useBackActions();
  const x = useSharedValue(entrance && !reduced ? entrance * width * 1.5 : 0);
  // 0 idle, 1 drag, 2 exit, 3 spring/Undo arrival, 4 flip.
  const phase = useSharedValue(entrance && !reduced ? 3 : 0);
  const reducedValue = useSharedValue(reduced);
  const distance = width * 1.7 + height * 0.3;
  const unlock = useCallback(() => {
    if (!mounted.current || phase.value === 1 || phase.value === 2 || phase.value === 3) return;
    pending.current = false;
    setMoving(false);
    latest.current.onBusyChange(flipping.current);
  }, [phase]);
  const cancel = useCallback(() => {
    request.current++;
    cancelAnimation(x);
    x.value = 0;
    phase.value = flipping.current ? 4 : 0;
    unlock();
  }, [phase, unlock, x]);
  const finish = useCallback((token: number, decision: Decision) => {
    if (!mounted.current || token !== request.current) return;
    const current = latest.current;
    if (!current.active || current.disabled || !current.canDecide(current.sign.id) || !current.onDecision(current.sign.id, decision)) cancel();
    // A committed decision replaces this keyed deck; do not unlock it early.
  }, [cancel]);
  const decide = useCallback((decision: Decision, fromPan = false) => {
    const current = latest.current;
    if (!mounted.current || pending.current || !current.active || current.disabled || !current.canDecide(current.sign.id) || (phase.value !== 0 && !(fromPan && phase.value === 2))) {
      if (fromPan) cancel();
      return;
    }
    pending.current = true;
    const token = ++request.current;
    setMoving(true);
    current.onBusyChange(true);
    phase.value = 2;
    void (decision === 'review' ? audioService.playQuizWrongBuzzer() : audioService.playQuizSuccessDing()).catch(() => {});
    void (decision === 'review' ? Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light) : Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)).catch(() => {});
    x.value = withTiming((decision === 'review' ? -1 : 1) * distance, { duration: reducedValue.value ? 0 : 240, reduceMotion: reducedValue.value ? ReduceMotion.Always : ReduceMotion.System }, finished => {
      if (finished) scheduleOnRN(finish, token, decision);
    });
  }, [cancel, distance, finish, phase, reducedValue, x]);
  const dragStarted = useCallback(() => {
    if (!mounted.current || !latest.current.active || latest.current.disabled || phase.value === 0 || phase.value === 4) return;
    setMoving(true);
    latest.current.onBusyChange(true);
  }, [phase]);
  const flip = useCallback(() => {
    if (mounted.current && !pending.current && phase.value === 4 && latest.current.active && !latest.current.disabled && card.current) card.current.toggle();
    else phase.value = 0;
  }, [phase]);
  const flipBusy = useCallback((busy: boolean) => {
    if (!mounted.current) return;
    flipping.current = busy;
    setTurning(busy);
    if (busy) phase.value = 4;
    else if (phase.value === 4) phase.value = 0;
    // A completed flip unlocks the JS controls; UI-thread phase writes may lag.
    latest.current.onBusyChange(busy || pending.current);
  }, [phase]);

  useEffect(() => {
    reducedValue.value = reduced;
    if (reduced && phase.value !== 2) cancel();
  }, [cancel, phase, reduced, reducedValue]);
  useEffect(() => {
    mounted.current = true;
    if (entrance && !reducedValue.value) {
      pending.current = true;
      latest.current.onBusyChange(true);
      x.value = withSpring(0, { damping: 24, stiffness: 220, reduceMotion: reducedValue.value ? ReduceMotion.Always : ReduceMotion.System }, finished => {
        if (finished) { phase.value = 0; scheduleOnRN(unlock); }
      });
    } else latest.current.onBusyChange(false);
    return () => { mounted.current = false; request.current++; cancelAnimation(x); latest.current.onBusyChange(false); };
  }, []);
  useEffect(() => {
    // Undo is already committed and may arrive while its write is in progress.
    if (!active || paused || (disabled && phase.value !== 3)) cancel();
  }, [active, disabled, paused, cancel, phase]);
  useEffect(() => {
    if (layout.current.width !== width || layout.current.height !== height) cancel();
    layout.current = { width, height };
  }, [width, height, cancel]);
  useEffect(() => {
    if (active && moving) return registerOverlay(cancel);
  }, [active, moving, registerOverlay, cancel]);

  const gestures = useMemo(() => {
    const enabled = active && !disabled && !turning;
    const pan = Gesture.Pan().enabled(enabled).simultaneousWithExternalGesture(scrollGesture).maxPointers(1).activeOffsetX([-15, 15]).failOffsetY([-20, 20])
      .onStart(() => {
        if (phase.value !== 0) return;
        phase.value = 1;
        scheduleOnRN(dragStarted);
      }).onUpdate(event => {
        if (phase.value === 1) x.value = event.translationX;
      }).onEnd(event => {
        if (phase.value !== 1) return;
        if (Math.abs(event.translationX) > 100) {
          phase.value = 2;
          scheduleOnRN(decide, event.translationX < 0 ? 'review' : 'learned', true);
        } else {
          phase.value = 3;
          x.value = withSpring(0, { damping: 24, stiffness: 220, reduceMotion: reducedValue.value ? ReduceMotion.Always : ReduceMotion.System }, finished => {
            if (finished) { phase.value = 0; scheduleOnRN(unlock); }
          });
        }
      }).onFinalize(() => {
        if (phase.value === 1) {
          phase.value = 3;
          x.value = withSpring(0, { damping: 24, stiffness: 220, reduceMotion: reducedValue.value ? ReduceMotion.Always : ReduceMotion.System }, finished => {
            if (finished) { phase.value = 0; scheduleOnRN(unlock); }
          });
        }
      });
    const tap = Gesture.Tap().enabled(enabled).simultaneousWithExternalGesture(scrollGesture).maxDuration(250).maxDistance(8).onEnd((_event, success) => {
      if (success && phase.value === 0) { phase.value = 4; scheduleOnRN(flip); }
    });
    return { pan, tap, composed: Gesture.Exclusive(pan, tap) };
  }, [active, disabled, turning, scrollGesture, decide, dragStarted, flip, phase, reducedValue, unlock, x]);
  const blockers = useMemo(() => [gestures.pan, gestures.tap], [gestures]);
  const cardStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { rotateZ: `${reducedValue.value ? 0 : interpolate(x.value, [-width, 0, width], [-15, 0, 15], Extrapolation.CLAMP)}deg` }] }));
  const leftStamp = useAnimatedStyle(() => ({ opacity: interpolate(x.value, [-100, -15, 0], [1, 0, 0], Extrapolation.CLAMP) }));
  const rightStamp = useAnimatedStyle(() => ({ opacity: interpolate(x.value, [0, 15, 100], [0, 0, 1], Extrapolation.CLAMP) }));
  const nextStyle = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(Math.abs(x.value), [0, 120], [0.96, 1], Extrapolation.CLAMP) }], opacity: interpolate(Math.abs(x.value), [0, 120], [0.65, 1], Extrapolation.CLAMP) }));

  return <View style={[styles.deck, { height: cardHeight + 48 }]}>
    {nextSign && <Animated.View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[styles.nextCard, { height: cardHeight }, nextStyle]}>
      <Image source={signImages[nextSign.id]} resizeMode="contain" style={styles.nextPhoto} />
    </Animated.View>}
    <GestureDetector gesture={gestures.composed}>
      <Animated.View style={cardStyle} collapsable={false}>
        <FlipCardItem ref={card} height={cardHeight} sign={sign} active={active} disabled={disabled} moving={moving} audio={audio} blockers={blockers} onDecision={decide} onTransitionChange={flipBusy} />
        <Animated.View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={[styles.stamp, styles.left, leftStamp]}><Text style={styles.review}>{t('swipeUnknown')}</Text></Animated.View>
        <Animated.View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={[styles.stamp, styles.right, rightStamp]}><Text style={styles.learned}>{t('learnedAction')}</Text></Animated.View>
      </Animated.View>
    </GestureDetector>
    <Text style={styles.hint} numberOfLines={2} maxFontSizeMultiplier={1.2}>{t('swipeHint')}</Text>
  </View>;
}

const styles = StyleSheet.create({
  deck: { gap: 12 },
  nextCard: { position: 'absolute', top: 10, left: 0, right: 0, overflow: 'hidden', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 24, padding: 12, backgroundColor: '#FFFFFF' },
  nextPhoto: { width: '100%', height: '100%' },
  stamp: { position: 'absolute', top: 32, maxWidth: '75%', borderWidth: 3, borderRadius: 12, padding: 14, backgroundColor: '#FFFFFFEE' },
  left: { right: 20, borderColor: '#C72F3D', transform: [{ rotate: '12deg' }] },
  right: { left: 20, borderColor: '#166534', transform: [{ rotate: '-12deg' }] },
  review: { color: '#C72F3D', fontSize: 24, fontWeight: '800' },
  learned: { color: '#166534', fontSize: 24, fontWeight: '800' },
  hint: { flex: 1, color: '#475569', fontSize: 14, lineHeight: 18, textAlign: 'center', textAlignVertical: 'center' },
});
