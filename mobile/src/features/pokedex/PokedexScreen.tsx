import { useState } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { learningStyles as styles } from '../shared/LearningComponents';
import { SignGridList } from './SignGridList';

export function PokedexScreen({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Pokedex'>) {
  useAndroidBack(route.name, navigation);
  useScreenActivity(route.name);
  const { t } = useI18n();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [measuredWidth, setMeasuredWidth] = useState<number>();
  const { snapshot, store } = useLearning();
  const summary = store.getSummary();
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
    <View style={{ flex: 1 }} onLayout={event => { if (event.nativeEvent.layout.width > 0) setMeasuredWidth(event.nativeEvent.layout.width); }}>
      <SignGridList width={measuredWidth ?? width - insets.left - insets.right} learnedIds={snapshot.value.progress.learnedSignIds} reviewIds={snapshot.value.progress.reviewSignIds}
        header={<View style={styles.header}>
          <Text style={styles.brand} accessibilityRole="header">길눈 Gilnun</Text>
          <LanguageButton />
          <Text style={styles.title} accessibilityRole="header">{t('gridTitle')}</Text>
          <Text style={styles.body}>{t('gridDescription')}</Text>
          <StorageStatus />
          <Text style={styles.heading} accessibilityLiveRegion="polite">{t('collectionCount', { learned: summary.learned, total: summary.total })}</Text>
          <Text style={styles.body}>{t('collectionStatuses', { learned: summary.learned, review: summary.review, remaining: summary.total - summary.learned - summary.review })}</Text>
        </View>} />
    </View>
  </SafeAreaView>;
}
