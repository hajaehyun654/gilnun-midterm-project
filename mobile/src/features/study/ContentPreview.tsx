import { useEffect, useRef, useState } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { signImages } from '../../core/data/generated/assets';
import { categories, type SignItem } from '../../core/model/SignItem';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { colors } from '../../core/ui/theme';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { usePronunciation } from '../../core/audio/AudioLifecycle';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { audioService } from '../../core/audio/AudioService';

function SignPhoto({ sign }: { sign: SignItem }) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  return (
    <View style={styles.photo}>
      {failed ? <Text style={styles.description} accessibilityRole="alert">{t('photoError')}</Text> : (
        <Image source={signImages[sign.id]} style={styles.image} resizeMode="contain"
          accessibilityLabel={t('photo', { name: sign.nameKorean })} onError={() => setFailed(true)} />
      )}
    </View>
  );
}

// State controls remain a simple preview until the Phase 05/06 card interactions.
export function ContentPreview({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Study'>) {
  useAndroidBack(route.name, navigation);
  const active = useScreenActivity(route.name);
  const { t, language } = useI18n();
  const { snapshot, store, canAct } = useLearning();
  const source = snapshot.source;
  const category = source.type === 'category' ? source.category : source.type === 'review' ? 'review' : undefined;
  const [index, setIndex] = useState(0);
  const scroll = useRef<ScrollView>(null);
  const deck = store.getDeck();
  const summary = store.getSummary();
  const safeIndex = Math.min(index, Math.max(0, deck.length - 1));
  const sign = deck[safeIndex];
  const audio = usePronunciation(active, sign?.id, language);
  const busy = ['loading', 'playing', 'tts'].includes(audio.state.phase);
  useEffect(() => {
    if (snapshot.focusSignId) setIndex(Math.max(0, store.getDeck().findIndex(item => item.id === snapshot.focusSignId)));
  }, [snapshot.focusSignId, store]);
  const selectCategory = (next: typeof category) => {
    if (store.selectSource(next === 'review' ? { type: 'review' } : next ? { type: 'category', category: next } : { type: 'all' })) setIndex(0);
  };
  const decide = (decision: 'learned' | 'review') => {
    if (!sign || !store.decide(sign.id, decision)) return;
    setIndex(source.type === 'review' ? 0 : Math.min(safeIndex, Math.max(0, store.getDeck().length - 1)));
    scroll.current?.scrollTo({ y: 0, animated: false });
    void (decision === 'learned' ? audioService.playQuizSuccessDing() : audioService.playQuizWrongBuzzer()).catch(() => {});
  };
  const pendingReview = source.type === 'mission' ? summary.missions.find(item => item.missionId === source.missionId)?.review ?? 0 : source.type === 'category' ? summary.categories[source.category].review : source.type === 'all' ? summary.review : 0;
  const move = (offset: number) => {
    setIndex(Math.max(0, Math.min(deck.length - 1, safeIndex + offset)));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView ref={scroll} contentContainerStyle={styles.content}>
        <Text style={styles.brand} accessibilityRole="header">길눈 <Text style={styles.roman}>Gilnun</Text></Text>
        <LanguageButton />
        <Text style={styles.title} accessibilityRole="header">{t('browse')}</Text>
        <Text style={styles.description}>{t('browseDescription')}</Text>
        <Text style={styles.note}>{t('preview')}</Text>
        <StorageStatus />
        <Text style={styles.description} accessibilityLiveRegion="polite">{t('progressSummary', { learned: summary.learned, review: summary.review, streak: summary.streak })}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {([undefined, ...categories, 'review'] as const).map(item => (
            <Pressable key={item ?? 'all'} onPress={() => selectCategory(item)} accessibilityRole="button"
              disabled={!canAct} accessibilityState={{ selected: source.type !== 'mission' && item === category, disabled: !canAct }} testID={`category-${item ?? 'all'}`}
              style={[styles.chip, source.type !== 'mission' && item === category && styles.selectedChip]}>
              <Text style={[styles.chipText, source.type !== 'mission' && item === category && styles.selectedText]}>{t(item ?? 'all')}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <Pressable accessibilityRole="button" disabled={!canAct || snapshot.undoCount === 0} accessibilityState={{ disabled: !canAct || snapshot.undoCount === 0 }}
          testID="learning-undo" onPress={() => { if (store.undo()) scroll.current?.scrollTo({ y: 0, animated: false }); }} style={[styles.chip, (!canAct || !snapshot.undoCount) && styles.disabled]}><Text style={styles.chipText}>{t('undo')}</Text></Pressable>
        {!sign && <>
          <Text style={styles.description}>{pendingReview ? t('reviewPending', { count: pendingReview }) : t('noCards')}</Text>
          {summary.review > 0 && source.type !== 'review' && <Pressable accessibilityRole="button" disabled={!canAct} onPress={() => selectCategory('review')} style={styles.chip}><Text style={styles.chipText}>{t('review')}</Text></Pressable>}
        </>}
        {sign && <>
          <View style={styles.metadata}>
            <Text style={styles.description}>{t(sign.category)}</Text>
            <Text style={styles.description} accessibilityLiveRegion="polite">{t('position', { current: safeIndex + 1, total: deck.length })}</Text>
          </View>
          <SignPhoto key={sign.id} sign={sign} />
          <Text style={styles.name} accessibilityRole="header">{sign.nameKorean}</Text>
          <Text style={styles.roman}>{sign.pronunciationRoman}</Text>
          <View style={styles.navigation}>
            <Pressable accessibilityRole="button" disabled={!canAct} accessibilityState={{ disabled: !canAct }} testID="learning-review" onPress={() => decide('review')} style={[styles.button, !canAct && styles.disabled]}><Text style={styles.buttonText}>{t('reviewAction')}</Text></Pressable>
            <Pressable accessibilityRole="button" disabled={!canAct} accessibilityState={{ disabled: !canAct }} testID="learning-learned" onPress={() => decide('learned')} style={[styles.button, !canAct && styles.disabled]}><Text style={styles.buttonText}>{t('learnedAction')}</Text></Pressable>
          </View>
          <Pressable accessibilityRole="button" accessibilityState={{ disabled: !active }} disabled={!active} testID="pronunciation-play"
            onPress={() => { void audio.speak(sign.nameKorean, sign.id); }} style={styles.button}><Text style={styles.buttonText}>🔊 {t('listen')}</Text></Pressable>
          {busy && <Pressable accessibilityRole="button" testID="pronunciation-stop" onPress={() => { void audio.stop().catch(() => {}); }} style={styles.chip}><Text style={styles.chipText}>{t('stop')}</Text></Pressable>}
          {audio.state.phase !== 'idle' && <Text style={styles.note} accessibilityLiveRegion="polite">{t(audio.state.phase === 'loading' ? 'audioLoading' : audio.state.phase === 'playing' ? 'audioPlaying' : audio.state.phase === 'tts' ? 'audioTts' : audio.state.phase === 'unavailable' ? 'audioUnavailable' : 'audioError')}</Text>}
          <Text style={styles.summary}>{sign.summary[language]}</Text>
          <Text style={styles.description}>{sign.description[language]}</Text>
          <View style={styles.tips}>{sign.visitTips[language].map((tip, position) => <Text style={styles.description} key={position}>• {tip}</Text>)}</View>
          <View style={styles.navigation}>
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: !canAct || safeIndex === 0 }} disabled={!canAct || safeIndex === 0}
              testID="preview-previous" onPress={() => move(-1)} style={[styles.button, index === 0 && styles.disabled]}>
              <Text style={styles.buttonText}>{t('previous')}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: !canAct || safeIndex === deck.length - 1 }} disabled={!canAct || safeIndex === deck.length - 1}
              testID="preview-next" onPress={() => move(1)} style={[styles.button, index === deck.length - 1 && styles.disabled]}>
              <Text style={styles.buttonText}>{t('next')}</Text>
            </Pressable>
          </View>
        </>}
        {summary.learned > 0 && <Pressable accessibilityRole="button" disabled={!canAct} testID="learning-restart" style={styles.chip}
          onPress={() => Alert.alert(t('restart'), t('restartHint'), [{ text: t('cancel'), style: 'cancel' }, { text: t('restart'), onPress: () => { if (store.restartAll()) setIndex(0); } }])}><Text style={styles.chipText}>{t('restart')}</Text></Pressable>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, gap: 12, paddingBottom: 32 },
  brand: { color: colors.primary, fontSize: 28, fontWeight: '800' },
  roman: { color: colors.muted, fontSize: 15 },
  title: { color: colors.text, fontSize: 24, fontWeight: '700', marginTop: 12 },
  description: { color: colors.muted, fontSize: 16, lineHeight: 25 },
  note: { color: colors.muted, fontSize: 13, lineHeight: 21 },
  filters: { gap: 8, paddingVertical: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 24, paddingHorizontal: 16, minHeight: 48, justifyContent: 'center' },
  selectedChip: { backgroundColor: colors.accentSurface, borderColor: colors.primaryText },
  chipText: { color: colors.muted, fontSize: 14 },
  selectedText: { color: colors.primaryText, fontWeight: '700' },
  metadata: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  photo: { backgroundColor: colors.surface, aspectRatio: 4 / 3, borderRadius: 16, overflow: 'hidden', justifyContent: 'center', padding: 8 },
  image: { width: '100%', height: '100%' },
  name: { color: colors.text, fontSize: 28, fontWeight: '700', marginTop: 8 },
  summary: { color: colors.text, fontSize: 18, fontWeight: '600', lineHeight: 27 },
  tips: { gap: 8, paddingVertical: 8 },
  navigation: { flexDirection: 'row', gap: 12, marginTop: 8 },
  button: { flex: 1, backgroundColor: colors.primaryText, padding: 14, borderRadius: 12, minHeight: 48, alignItems: 'center' },
  buttonText: { color: colors.surface, fontWeight: '700', fontSize: 16 },
  disabled: { opacity: 0.35 },
});
