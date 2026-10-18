import { useEffect, useRef, useState } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { categories } from '../../core/model/SignItem';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { colors } from '../../core/ui/theme';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { usePronunciation } from '../../core/audio/AudioLifecycle';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { audioService } from '../../core/audio/AudioService';
import { FlipCardItem } from './FlipCardItem';

export function StudyScreen({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Study'>) {
  useAndroidBack(route.name, navigation);
  const active = useScreenActivity(route.name);
  const { t, language, pickerOpen } = useI18n();
  const { snapshot, store, canAct } = useLearning();
  const source = snapshot.source;
  const category = source.type === 'category' ? source.category : source.type === 'review' ? 'review' : undefined;
  const [index, setIndex] = useState(0);
  const [cardRevision, resetCard] = useState(0);
  const [turning, setTurning] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const deck = store.getDeck();
  const summary = store.getSummary();
  const safeIndex = Math.min(index, Math.max(0, deck.length - 1));
  const sign = deck[safeIndex];
  const audio = usePronunciation(active, sign?.id, language);
  const canInteract = canAct && active && !pickerOpen && !turning;
  useEffect(() => {
    if (snapshot.focusSignId) setIndex(Math.max(0, store.getDeck().findIndex(item => item.id === snapshot.focusSignId)));
  }, [snapshot.focusSignId, store]);
  const selectCategory = (next: typeof category) => {
    if (!canInteract) return;
    if (store.selectSource(next === 'review' ? { type: 'review' } : next ? { type: 'category', category: next } : { type: 'all' })) { setIndex(0); resetCard(value => value + 1); }
  };
  const decide = (decision: 'learned' | 'review') => {
    if (!canInteract || !sign || !store.decide(sign.id, decision)) return;
    resetCard(value => value + 1);
    setIndex(source.type === 'review' ? 0 : Math.min(safeIndex, Math.max(0, store.getDeck().length - 1)));
    scroll.current?.scrollTo({ y: 0, animated: false });
    void (decision === 'learned' ? audioService.playQuizSuccessDing() : audioService.playQuizWrongBuzzer()).catch(() => {});
  };
  const pendingReview = source.type === 'mission' ? summary.missions.find(item => item.missionId === source.missionId)?.review ?? 0 : source.type === 'category' ? summary.categories[source.category].review : source.type === 'all' ? summary.review : 0;
  const move = (offset: number) => {
    if (!canInteract) return;
    resetCard(value => value + 1);
    setIndex(Math.max(0, Math.min(deck.length - 1, safeIndex + offset)));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView ref={scroll} contentContainerStyle={styles.content}>
        <Text style={styles.brand} accessibilityRole="header">길눈 <Text style={styles.roman}>Gilnun</Text></Text>
        <LanguageButton />
        <Text style={styles.title} accessibilityRole="header">{t('studyTitle')}</Text>
        <Text style={styles.description}>{t('studyDescription')}</Text>
        <StorageStatus />
        <Text style={styles.description} accessibilityLiveRegion="polite">{t('progressSummary', { learned: summary.learned, review: summary.review, streak: summary.streak })}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {([undefined, ...categories, 'review'] as const).map(item => (
            <Pressable key={item ?? 'all'} onPress={() => selectCategory(item)} accessibilityRole="button"
              disabled={!canInteract} accessibilityState={{ selected: source.type !== 'mission' && item === category, disabled: !canInteract }} testID={`category-${item ?? 'all'}`}
              style={[styles.chip, source.type !== 'mission' && item === category && styles.selectedChip]}>
              <Text style={[styles.chipText, source.type !== 'mission' && item === category && styles.selectedText]}>{t(item ?? 'all')}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <Pressable accessibilityRole="button" disabled={!canInteract || snapshot.undoCount === 0} accessibilityState={{ disabled: !canInteract || snapshot.undoCount === 0 }}
          testID="learning-undo" onPress={() => { if (canInteract && store.undo()) { resetCard(value => value + 1); scroll.current?.scrollTo({ y: 0, animated: false }); } }} style={[styles.chip, (!canInteract || !snapshot.undoCount) && styles.disabled]}><Text style={styles.chipText}>{t('undo')}</Text></Pressable>
        {!sign && <>
          <Text style={styles.description}>{pendingReview ? t('reviewPending', { count: pendingReview }) : t('noCards')}</Text>
          {summary.review > 0 && source.type !== 'review' && <Pressable accessibilityRole="button" disabled={!canInteract} onPress={() => selectCategory('review')} style={styles.chip}><Text style={styles.chipText}>{t('review')}</Text></Pressable>}
        </>}
        {sign && <>
          <View style={styles.metadata}>
            <Text style={styles.description}>{t(sign.category)}</Text>
            <Text style={styles.description} accessibilityLiveRegion="polite">{t('position', { current: safeIndex + 1, total: deck.length })}</Text>
          </View>
          <FlipCardItem key={`${sign.id}:${cardRevision}`} sign={sign} active={active} disabled={!canAct || pickerOpen} audio={audio} onTransitionChange={setTurning} />
          <View style={styles.navigation}>
            <Pressable accessibilityRole="button" disabled={!canInteract} accessibilityState={{ disabled: !canInteract }} testID="learning-review" onPress={() => decide('review')} style={[styles.button, !canInteract && styles.disabled]}><Text style={styles.buttonText}>{t('reviewAction')}</Text></Pressable>
            <Pressable accessibilityRole="button" disabled={!canInteract} accessibilityState={{ disabled: !canInteract }} testID="learning-learned" onPress={() => decide('learned')} style={[styles.button, !canInteract && styles.disabled]}><Text style={styles.buttonText}>{t('learnedAction')}</Text></Pressable>
          </View>
          <View style={styles.navigation}>
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: !canInteract || safeIndex === 0 }} disabled={!canInteract || safeIndex === 0}
              testID="preview-previous" onPress={() => move(-1)} style={[styles.button, index === 0 && styles.disabled]}>
              <Text style={styles.buttonText}>{t('previous')}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: !canInteract || safeIndex === deck.length - 1 }} disabled={!canInteract || safeIndex === deck.length - 1}
              testID="preview-next" onPress={() => move(1)} style={[styles.button, index === deck.length - 1 && styles.disabled]}>
              <Text style={styles.buttonText}>{t('next')}</Text>
            </Pressable>
          </View>
        </>}
        {summary.learned > 0 && <Pressable accessibilityRole="button" disabled={!canInteract} testID="learning-restart" style={styles.chip}
          onPress={() => Alert.alert(t('restart'), t('restartHint'), [{ text: t('cancel'), style: 'cancel' }, { text: t('restart'), onPress: () => { if (store.restartAll()) { setIndex(0); resetCard(value => value + 1); } } }])}><Text style={styles.chipText}>{t('restart')}</Text></Pressable>}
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
  filters: { gap: 8, paddingVertical: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 24, paddingHorizontal: 16, minHeight: 48, justifyContent: 'center' },
  selectedChip: { backgroundColor: colors.accentSurface, borderColor: colors.primaryText },
  chipText: { color: colors.muted, fontSize: 14 },
  selectedText: { color: colors.primaryText, fontWeight: '700' },
  metadata: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  navigation: { flexDirection: 'row', gap: 12, marginTop: 8 },
  button: { flex: 1, backgroundColor: colors.primaryText, padding: 14, borderRadius: 12, minHeight: 48, alignItems: 'center' },
  buttonText: { color: colors.surface, fontWeight: '700', fontSize: 16 },
  disabled: { opacity: 0.35 },
});
