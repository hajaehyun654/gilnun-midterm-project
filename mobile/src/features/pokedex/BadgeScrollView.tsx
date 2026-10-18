import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useI18n } from '../../core/i18n/I18nProvider';
import type { summarize } from '../../core/progress/LearningDomain';
import { colors } from '../../core/ui/theme';

export function BadgeScrollView({ summary }: { summary: ReturnType<typeof summarize> }) {
  const { t } = useI18n();
  const { width } = useWindowDimensions();
  const badges = [
    { key: 'beginner', icon: '🥇', title: 'badgeBeginner', hint: 'badgeBeginnerHint', unlocked: summary.badges.beginner },
    { key: 'dining', icon: '🍽️', title: 'badgeDining', hint: 'badgeDiningHint', unlocked: summary.badges.dining, progress: summary.categories.restaurant },
    { key: 'safety', icon: '🛡️', title: 'badgeSafety', hint: 'badgeSafetyHint', unlocked: summary.badges.safety, progress: summary.categories.emergency },
    { key: 'all', icon: '🏆', title: 'badgeAll', hint: 'badgeAllHint', unlocked: summary.badges.all, progress: summary },
  ] as const;
  return <View style={styles.section}>
    <Text style={styles.heading} accessibilityRole="header">{t('badgesTitle')}</Text>
    <ScrollView horizontal contentContainerStyle={styles.list}>
      {badges.map(badge => {
        const progress = 'progress' in badge ? t('learnedCount', { learned: badge.progress.learned, total: badge.progress.total }) : '';
        const state = t(badge.unlocked ? 'badgeUnlocked' : 'badgeLocked');
        return <View key={badge.key} accessible accessibilityRole="text" accessibilityLabel={`${t(badge.title)}, ${state}, ${t(badge.hint)}${progress ? `, ${progress}` : ''}`}
          testID={`badge-${badge.key}`} style={[styles.badge, { width: Math.min(280, Math.max(200, width * 0.65)) }, badge.unlocked && styles.unlocked]}>
          <Text style={styles.icon}>{badge.unlocked ? badge.icon : '🔒'}</Text>
          <Text style={styles.title}>{t(badge.title)}</Text>
          <Text style={styles.body}>{state}</Text>
          <Text style={styles.body}>{t(badge.hint)}</Text>
          {!!progress && <Text style={styles.body}>{progress}</Text>}
        </View>;
      })}
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({
  section: { gap: 12 }, list: { gap: 12, paddingVertical: 4 },
  heading: { color: colors.text, fontSize: 20, fontWeight: '700' },
  badge: { gap: 10, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background },
  unlocked: { borderColor: '#166534', backgroundColor: '#F0FDF4' },
  icon: { fontSize: 28 }, title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  body: { color: colors.muted, fontSize: 15, lineHeight: 24 },
});
