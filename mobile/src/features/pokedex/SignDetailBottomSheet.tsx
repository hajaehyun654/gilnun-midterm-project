import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Animated, Easing, findNodeHandle, Image, Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePronunciation } from '../../core/audio/AudioLifecycle';
import { signImages } from '../../core/data/generated/assets';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import type { SignItem } from '../../core/model/SignItem';
import { useMotionPreference } from '../../core/ui/useMotionPreference';
import { colors } from '../../core/ui/theme';
import { SignImageNotice } from '../../core/ui/SignImageNotice';
import { LearningAction } from '../shared/LearningComponents';

export function SignDetailBottomSheet({ sign, active, learned, review, onClosed }: {
  sign: SignItem; active: boolean; learned: boolean; review: boolean; onClosed(): void;
}) {
  const { t, language } = useI18n();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const reduced = useMotionPreference();
  const progress = useRef(new Animated.Value(0)).current;
  const generation = useRef(0);
  const mounted = useRef(true);
  const closing = useRef(false);
  const title = useRef<Text>(null);
  const [ready, setReady] = useState(false);
  const [photo, setPhoto] = useState<'loading' | 'ready' | 'error'>('loading');
  const audio = usePronunciation(active, sign.id, language);
  const opening = useCallback(() => {
    if (!mounted.current || closing.current) return;
    const token = ++generation.current;
    Animated.timing(progress, { toValue: 1, duration: reduced ? 0 : 300, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(({ finished }) => {
      if (!finished || generation.current !== token || closing.current) return;
      setReady(true);
      const node = findNodeHandle(title.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    });
  }, [progress, reduced]);
  const close = useCallback(() => {
    if (!mounted.current || closing.current) return;
    closing.current = true;
    const token = ++generation.current;
    setReady(false);
    void audio.stop().catch(() => {});
    progress.stopAnimation();
    Animated.timing(progress, { toValue: 0, duration: reduced ? 0 : 300, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(({ finished }) => {
      if (finished && generation.current === token) onClosed();
    });
  }, [audio.stop, onClosed, progress, reduced]);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; generation.current++; progress.stopAnimation(); };
  }, [progress]);
  const disabled = !active || !ready;
  const showAudio = audio.state.source !== 'sfx' && audio.state.phase !== 'idle';
  const busy = showAudio && ['loading', 'playing', 'tts'].includes(audio.state.phase);
  const status = t(learned ? 'collected' : review ? 'reviewStatus' : 'uncollected');
  return <Modal visible transparent animationType="none" statusBarTranslucent navigationBarTranslucent onShow={opening} onRequestClose={close} presentationStyle="overFullScreen">
    <View style={styles.overlay} accessibilityViewIsModal>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0, 0.5] }), backgroundColor: '#000000' }]} />
      <Pressable accessibilityRole="button" accessibilityLabel={t('closeDetail')} onPress={close} style={StyleSheet.absoluteFill} testID="detail-backdrop" />
      <Animated.View style={[styles.panel, { height: Math.min(height * 0.88, height - insets.top - 16), paddingBottom: Math.max(insets.bottom, 16), paddingLeft: Math.max(insets.left, 20), paddingRight: Math.max(insets.right, 20), transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [height, 0] }) }] }]}>
        <View style={styles.top}>
          <Text ref={title} accessibilityRole="header" style={styles.title}>{sign.nameKorean}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={t('closeDetail')} onPress={close} style={styles.close} testID="detail-close"><Text style={styles.link}>{t('close')}</Text></Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.body}>{sign.pronunciationRoman}</Text>
          <Text style={styles.tag}>{t(sign.category)} · {t(sign.difficulty)} · {status}</Text>
          <View style={[styles.photo, { height: Math.min(300, height * 0.32) }]}>
            {photo !== 'error' && <Image source={signImages[sign.id]} resizeMode="contain" style={styles.image} accessibilityLabel={t('photo', { name: sign.nameKorean })} onLoad={() => setPhoto('ready')} onError={() => setPhoto('error')} />}
            {photo === 'loading' && <View pointerEvents="none" style={styles.photoNotice}><ActivityIndicator color={colors.primaryText} /><Text style={styles.body}>{t('photoLoading')}</Text></View>}
            {photo === 'error' && <Text style={styles.body} accessibilityRole="alert">{t('photoError')}</Text>}
          </View>
          {ready && <LanguageButton />}
          <SignImageNotice sign={sign} />
          <LearningAction title={`🔊 ${t('listen')}`} disabled={disabled} onPress={() => { if (!disabled && !closing.current) void audio.speak(sign.nameKorean, sign.id); }} testID="detail-pronunciation" />
          {busy && <LearningAction title={t('stop')} disabled={!active} onPress={() => { void audio.stop().catch(() => {}); }} testID="detail-audio-stop" />}
          {showAudio && <Text style={styles.body} accessibilityLiveRegion="polite">{t(audio.state.phase === 'loading' ? 'audioLoading' : audio.state.phase === 'playing' ? 'audioPlaying' : audio.state.phase === 'tts' ? 'audioTts' : audio.state.phase === 'unavailable' ? 'audioUnavailable' : 'audioError')}</Text>}
          <Text style={styles.summary}>{sign.summary[language]}</Text>
          <Text style={styles.heading} accessibilityRole="header">{t('aboutPlace')}</Text>
          <Text style={styles.body}>{sign.description[language]}</Text>
          <Text style={styles.heading} accessibilityRole="header">{t('visitTips')}</Text>
          {sign.visitTips[language].map((tip, index) => <Text style={styles.body} key={index}>• {tip}</Text>)}
        </ScrollView>
      </Animated.View>
    </View>
  </Modal>;
}
const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  panel: { width: '100%', maxWidth: 720, alignSelf: 'center', backgroundColor: colors.surface, borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingTop: 16 },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingBottom: 12 },
  title: { flex: 1, color: colors.text, fontSize: 26, fontWeight: '800' },
  close: { minWidth: 48, minHeight: 48, padding: 10, alignItems: 'center', justifyContent: 'center' },
  link: { color: colors.primaryText, fontSize: 16, fontWeight: '700' },
  content: { gap: 16, paddingBottom: 20 },
  body: { color: colors.muted, fontSize: 16, lineHeight: 26 },
  tag: { color: colors.primaryText, fontSize: 15 },
  photo: { width: '100%', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, borderRadius: 16, overflow: 'hidden', padding: 8 },
  image: { width: '100%', height: '100%' },
  photoNotice: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: colors.background },
  summary: { color: colors.text, fontSize: 22, fontWeight: '700' },
  heading: { color: colors.text, fontSize: 18, fontWeight: '700' },
});
