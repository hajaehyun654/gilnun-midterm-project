import { startQuiz } from '../quiz/QuizRuntime';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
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
import * as Haptics from 'expo-haptics';
import type { Decision } from '../../core/progress/LearningDomain';
import type { SignId } from '../../core/model/SignItem';
import { audioService } from '../../core/audio/AudioService';
import { TinderCardDeck } from './TinderCardDeck';
import { missions } from '../../core/data/signCatalog';
import { getMissionTextKeys } from '../../core/i18n/learningMessages';
import { LearningAction, LearningProgress } from '../shared/LearningComponents';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export function StudyScreen({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Study'>) {
  useAndroidBack(route.name, navigation);
  const active = useScreenActivity(route.name);
  const { t, language, pickerOpen } = useI18n();
  const { snapshot, store, canAct } = useLearning();
  const source = snapshot.source;
  const category = source.type === 'category' ? source.category : source.type === 'review' ? 'review' : undefined;
  const [position, setPosition] = useState({ version: snapshot.deckVersion, index: 0 });
  const setIndex = (index: number) => setPosition({ version: store.getSnapshot().deckVersion, index });
  const [cardRevision, resetCard] = useState(0);
  const [turning, setTurning] = useState(false);
  const [entrance, setEntrance] = useState<-1 | 0 | 1>(0);
  const [deckHeight, setDeckHeight] = useState(460);
  const scroll = useRef<ScrollView>(null);
  useLayoutEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [snapshot.deckVersion]);
  const scrollGesture = useMemo(() => Gesture.Native(), []);
  const deck = store.getDeck();
  const summary = store.getSummary();
  const focusIndex = snapshot.focusSignId ? deck.findIndex(item => item.id === snapshot.focusSignId) : 0;
  const index = position.version === snapshot.deckVersion ? position.index : Math.max(0, focusIndex);
  const safeIndex = Math.min(index, Math.max(0, deck.length - 1));
  const sign = deck[safeIndex];
  const nextSign = source.type === 'review' ? deck.find(item => item.id !== sign?.id) : deck[safeIndex + 1] ?? deck[safeIndex - 1];
  const audio = usePronunciation(active, sign?.id, language);
  const canInteract = canAct && active && !pickerOpen && !turning;
  const selectCategory = (next: typeof category) => {
    if (!canInteract) return;
    if (store.selectSource(next === 'review' ? { type: 'review' } : next ? { type: 'category', category: next } : { type: 'all' })) { setIndex(0); setEntrance(0); resetCard(value => value + 1); }
  };
  const canDecide = (id: SignId) => {
    const current = store.getSnapshot();
    return active && !pickerOpen && current.status === 'ready' && !current.saving && !current.saveError && sign?.id === id && store.getDeck().some(item => item.id === id);
  };
  const commitDecision = (id: SignId, decision: Decision) => {
    if (!canDecide(id) || !store.decide(id, decision)) return false;
    setEntrance(0);
    resetCard(value => value + 1);
    setIndex(source.type === 'review' ? 0 : Math.min(safeIndex, Math.max(0, store.getDeck().length - 1)));
    // Keep the reading position when a decision replaces only the current card.
    return true;
  };
  const undo = () => {
    if (!canInteract) return;
    const direction = store.getUndoDecision();
    if (!store.undo()) return;
    const restored = store.getSnapshot().focusSignId;
    setIndex(Math.max(0, store.getDeck().findIndex(item => item.id === restored)));
    setEntrance(direction === 'review' ? -1 : direction === 'learned' ? 1 : 0);
    resetCard(value => value + 1);
    scroll.current?.scrollTo({ y: 0, animated: false });
    void audioService.stop().catch(() => {});
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };
  const pendingReview = source.type === 'mission' ? summary.missions.find(item => item.missionId === source.missionId)?.review ?? 0 : source.type === 'category' ? summary.categories[source.category].review : source.type === 'all' ? summary.review : 0;

  const mission = source.type === 'mission' ? missions.find(item => item.id === source.missionId) : undefined;
  const missionKeys = mission ? getMissionTextKeys(mission.id) : undefined;
  const missionProgress = mission ? summary.missions.find(item => item.missionId === mission.id) : undefined;
  const sourceName = source.type === 'mission' ? t(missionKeys?.title ?? 'missions') : t(source.type === 'category' ? source.category : source.type === 'review' ? 'review' : 'all');
  const complete = source.type === 'mission' ? !!missionProgress?.isQuizUnlocked : source.type === 'category' ? summary.categories[source.category].complete : source.type === 'review' ? false : summary.learned === summary.total;
  const emptyTitle = source.type === 'mission' && complete ? 'missionComplete' : source.type === 'review' ? 'reviewEmpty' : complete ? source.type === 'category' ? 'categoryComplete' : 'allComplete' : 'deckFinished';

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <GestureDetector gesture={scrollGesture}><ScrollView ref={scroll} contentContainerStyle={styles.content}>
        <View style={styles.toolbar}>
          <Text style={styles.brand} accessibilityRole="header">길눈 <Text style={styles.roman}>{t('study')}</Text></Text>
          <View style={styles.toolbarActions}>
            <LanguageButton compact />
            {summary.learned > 0 && <Pressable accessibilityRole="button" accessibilityLabel={t('restart')} disabled={!canInteract} testID="learning-restart" style={styles.iconButton}
              onPress={() => Alert.alert(t('restart'), t('restartHint'), [{ text: t('cancel'), style: 'cancel' }, { text: t('restart'), onPress: () => { if (store.restartAll()) { setEntrance(0); setIndex(0); resetCard(value => value + 1); } } }])}><Text style={styles.icon}>↻</Text></Pressable>}
          </View>
        </View>
        <Text style={styles.progress} accessibilityLiveRegion="polite">{t('progressSummary', { learned: summary.learned, review: summary.review, streak: summary.streak })}</Text>
        {snapshot.recovered && <Text style={styles.progress}>{t('storageRecovered')}</Text>}
        {missionProgress && <LearningProgress learned={missionProgress.learned} total={missionProgress.total} />}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterBar} contentContainerStyle={styles.filters}>
          {([undefined, ...categories, 'review'] as const).map(item => (
            <Pressable key={item ?? 'all'} onPress={() => selectCategory(item)} accessibilityRole="button"
              disabled={!canInteract} accessibilityState={{ selected: source.type !== 'mission' && item === category, disabled: !canInteract }} testID={`category-${item ?? 'all'}`}
              style={[styles.chip, source.type !== 'mission' && item === category && styles.selectedChip]}>
              <Text style={[styles.chipText, source.type !== 'mission' && item === category && styles.selectedText]}>{t(item ?? 'all')}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.metadata}>
          <Pressable accessibilityRole="button" accessibilityLabel={t('undo')} disabled={!canInteract || snapshot.undoCount === 0} accessibilityState={{ disabled: !canInteract || snapshot.undoCount === 0 }}
            testID="learning-undo" onPress={undo} style={[styles.iconButton, (!canInteract || !snapshot.undoCount) && styles.disabled]}><Text style={styles.icon}>↶</Text></Pressable>
          <Text style={styles.source} numberOfLines={1} accessibilityLabel={t('sourceLabel', { name: sourceName })}>{sourceName}</Text>
          {sign && <Text style={styles.position} accessibilityLiveRegion="polite">{t('position', { current: safeIndex + 1, total: deck.length })}</Text>}
        </View>
        {!sign && <View style={styles.empty}>
          <Text style={styles.title} accessibilityRole="header">{complete ? '✓ ' : ''}{t(emptyTitle)}</Text>
          <Text style={styles.description}>{t(source.type === 'mission' && pendingReview ? 'missionNeedsReview' : source.type === 'review' ? 'reviewEmptyHint' : pendingReview ? 'reviewPending' : complete ? source.type === 'mission' ? 'missionQuizReady' : 'completionHint' : 'noCards', { count: pendingReview })}</Text>
          {missionProgress?.isQuizUnlocked && mission && <LearningAction title={t('quizMissionStart')} disabled={!canInteract} onPress={() => { if (canInteract && startQuiz({ type: 'mission', missionId: mission.id }, 'normal')) navigation.navigate('Quiz'); }} />}
          {summary.review > 0 && source.type !== 'review' && <LearningAction title={t('openReview')} disabled={!canInteract} onPress={() => navigation.navigate('Review')} />}
          {source.type !== 'all' && <LearningAction title={t('goStudy')} disabled={!canInteract} onPress={() => selectCategory(undefined)} />}
          {source.type === 'mission' && <LearningAction title={t('backToMissions')} disabled={!canInteract} onPress={() => navigation.navigate('Missions')} />}
        </View>}
        {sign && <>
          <View style={styles.stage} onLayout={event => setDeckHeight(Math.round(event.nativeEvent.layout.height))}>
            <TinderCardDeck key={`${sign.id}:${snapshot.deckVersion}:${cardRevision}`} cardHeight={Math.max(300, deckHeight - 48)} sign={sign} nextSign={nextSign} active={active} disabled={!canAct || pickerOpen} paused={pickerOpen} scrollGesture={scrollGesture} audio={audio} entrance={position.version === snapshot.deckVersion ? entrance : 0} canDecide={canDecide} onDecision={commitDecision} onBusyChange={setTurning} />
          </View>
        </>}
      </ScrollView></GestureDetector>
      {(snapshot.saving || snapshot.saveError) && <View style={styles.storageOverlay}><StorageStatus /></View>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: 16, gap: 8, paddingBottom: 12 },
  toolbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  toolbarActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brand: { color: colors.primaryText, fontSize: 25, fontWeight: '800' },
  roman: { color: colors.muted, fontSize: 15 },
  title: { color: colors.text, fontSize: 24, fontWeight: '700', marginTop: 12 },
  description: { color: colors.muted, fontSize: 16, lineHeight: 25 },
  progress: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  filterBar: { flexGrow: 0, flexShrink: 0, maxHeight: 60 },
  filters: { gap: 8, paddingVertical: 4, alignItems: 'center' },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 24, paddingHorizontal: 16, minHeight: 48, justifyContent: 'center' },
  selectedChip: { backgroundColor: colors.accentSurface, borderColor: colors.primaryText },
  chipText: { color: colors.muted, fontSize: 14 },
  selectedText: { color: colors.primaryText, fontWeight: '700' },
  empty: { gap: 16, padding: 20, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  metadata: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconButton: { width: 44, minHeight: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  icon: { fontSize: 24, color: colors.muted },
  source: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.text },
  position: { fontSize: 13, color: colors.muted, fontVariant: ['tabular-nums'] },
  stage: { flex: 1, minHeight: 420 },
  storageOverlay: { position: 'absolute', left: 16, right: 16, bottom: 52, zIndex: 20, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  disabled: { opacity: 0.35 },
});
