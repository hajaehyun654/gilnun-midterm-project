import Ionicons from '@expo/vector-icons/Ionicons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tabDefinitions, type RootTabParamList } from '../../app/routes';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { colors } from '../../core/ui/theme';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';

export function FeaturePlaceholder({ route, navigation }: BottomTabScreenProps<RootTabParamList>) {
  const tab = tabDefinitions[route.name];
  const { t } = useI18n();
  const { store } = useLearning();
  const summary = store.getSummary();
  useScreenActivity(route.name);
  useAndroidBack(route.name, navigation);
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.brand} accessibilityRole="header">길눈 <Text style={styles.roman}>Gilnun</Text></Text>
          <LanguageButton />
          <StorageStatus />
          <Text style={styles.description}>{t('progressSummary', { learned: summary.learned, review: summary.review, streak: summary.streak })}</Text>
          <Text style={styles.section}>{t(tab.label)}</Text>
        </View>
        <View style={styles.hero}>
          <View style={styles.icon}><Ionicons name={tab.icon} size={46} color={colors.primary} accessible={false} /></View>
          <Text style={styles.title} accessibilityRole="header">{t(tab.title)}</Text>
          <Text style={styles.description}>{t(tab.description)}</Text>
        </View>
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>{t('soon')}</Text>
          <Text style={styles.noticeText}>{t(tab.next)}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 32 },
  header: { paddingVertical: 22, gap: 18 },
  brand: { color: colors.primary, fontSize: 28, fontWeight: '800' },
  roman: { color: colors.muted, fontSize: 15, fontWeight: '500' },
  section: { color: colors.muted, fontSize: 15, fontWeight: '600' },
  hero: { flex: 1, justifyContent: 'center', alignItems: 'flex-start', paddingVertical: 40, gap: 22 },
  icon: { width: 90, height: 90, borderRadius: 26, backgroundColor: colors.accentSurface, alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.text, fontSize: 30, fontWeight: '800', lineHeight: 42 },
  description: { color: colors.muted, fontSize: 17, lineHeight: 28 },
  notice: { borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, padding: 22, gap: 8 },
  noticeTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  noticeText: { color: colors.muted, fontSize: 15, lineHeight: 24 },
});
