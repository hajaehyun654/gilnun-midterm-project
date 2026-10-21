import { startQuiz } from '../quiz/QuizRuntime';
import { useRef } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { missions } from '../../core/data/signCatalog';
import { getMissionTextKeys } from '../../core/i18n/learningMessages';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { LearningAction, LearningProgress, learningStyles as styles } from '../shared/LearningComponents';
import { LearningGoals } from './LearningGoals';

export function MissionsScreen({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Missions'>) {
  useAndroidBack(route.name, navigation);
  const active = useScreenActivity(route.name);
  const { t, pickerOpen } = useI18n();
  const { store, canAct } = useLearning();
  const summary = store.getSummary();
  const enabled = active && canAct && !pickerOpen;
  const scroll = useRef<ScrollView>(null);
  const situationsY = useRef(0);
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
    <ScrollView ref={scroll} contentContainerStyle={styles.content}>
      <Text style={styles.brand} accessibilityRole="header">길눈 Gilnun</Text>
      <LanguageButton />
      <Text style={styles.title} accessibilityRole="header">{t('missionsTitle')}</Text>
      <Text style={styles.body}>{t('missionsDescription')}</Text>
      <StorageStatus />
      <LearningGoals enabled={enabled} openReview={() => navigation.navigate('Review')}
        openStudy={() => { if (enabled && store.selectSource({ type: 'all' })) navigation.navigate('Study'); }}
        openMissions={() => scroll.current?.scrollTo({ y: situationsY.current, animated: true })} />
      <Text style={styles.heading} accessibilityRole="header" onLayout={event => { situationsY.current = event.nativeEvent.layout.y; }}>{t('goalSituations')}</Text>
      {missions.map(mission => {
        const keys = getMissionTextKeys(mission.id);
        const progress = summary.missions.find(item => item.missionId === mission.id)!;
        const remaining = progress.total - progress.learned - progress.review;
        return <View key={mission.id} style={styles.card} testID={`mission-${mission.id}`}>
          <Text style={styles.heading} accessibilityRole="header">{mission.icon} {t(keys?.title ?? 'missions')}</Text>
          <Text style={styles.body}>{t(keys?.description ?? 'missionsDescription')}</Text>
          <LearningProgress learned={progress.learned} total={progress.total} />
          <Text style={styles.body}>{t('remainingCount', { count: remaining })} · {t('reviewCount', { count: progress.review })}</Text>
          {progress.isQuizUnlocked ? <>
            <Text style={styles.heading}>✓ {t('missionComplete')}</Text>
            <Text style={styles.body}>{t('missionQuizReady')}</Text>
            <LearningAction title={t('quizMissionStart')} disabled={!enabled} testID={`mission-quiz-${mission.id}`} onPress={() => { if (enabled && startQuiz({ type: 'mission', missionId: mission.id }, 'normal')) navigation.navigate('Quiz'); }} />
          </> : <>
            {remaining > 0 ? <LearningAction title={t(progress.learned || progress.review ? 'missionContinue' : 'missionStart')} disabled={!enabled} testID={`mission-start-${mission.id}`}
              onPress={() => { if (enabled && store.selectSource({ type: 'mission', missionId: mission.id })) navigation.navigate('Study'); }} />
              : <Text style={styles.body}>{t('missionNeedsReview')}</Text>}
            {progress.review > 0 && <LearningAction title={t('openReview')} disabled={!enabled} onPress={() => navigation.navigate('Review')} />}
          </>}
        </View>;
      })}
    </ScrollView>
  </SafeAreaView>;
}
