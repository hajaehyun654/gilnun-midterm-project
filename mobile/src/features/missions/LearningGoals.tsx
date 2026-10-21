import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useI18n } from '../../core/i18n/I18nProvider';
import { useLearning } from '../../core/progress/LearningBootstrap';
import { addCalendarDays } from '../../core/progress/LocalDate';
import type { GoalPeriod } from '../../core/progress/GoalDomain';
import { colors } from '../../core/ui/theme';
import { LearningAction, learningStyles as styles } from '../shared/LearningComponents';

export function LearningGoals({ enabled, openReview, openStudy, openMissions }: {
  enabled: boolean; openReview(): void; openStudy(): void; openMissions(): void;
}) {
  const { t } = useI18n();
  const { store } = useLearning();
  const [period, setPeriod] = useState<GoalPeriod>('daily');
  const goals = store.getGoals(), value = goals[period];
  const title = period === 'daily' ? t(goals.daily.kind === 'review' ? 'goalDailyReview' : goals.daily.kind === 'new' ? 'goalDailyNew' : 'goalDailyRest', { count: goals.daily.total })
    : t(period === 'weekly' ? 'goalWeeklyTitle' : 'goalMonthlyTitle');
  const hint = period === 'daily' ? t(goals.daily.kind === 'review' ? 'goalDailyReviewHint' : goals.daily.kind === 'new' ? 'goalDailyNewHint' : 'goalDailyRestHint')
    : t(period === 'weekly' ? 'goalWeeklyHint' : 'goalMonthlyHint');
  const label = t('goalProgress', { current: value.current, total: value.total });
  return <View style={local.section}>
    <Text accessibilityRole="header" style={styles.heading}>{t('goalsTitle')}</Text>
    <View style={local.periods}>
      {(['daily', 'weekly', 'monthly'] as const).map(item => <Pressable key={item} testID={`goal-period-${item}`}
        accessibilityRole="tab" accessibilityState={{ selected: item === period, disabled: !enabled }} disabled={!enabled}
        style={[local.period, period === item && local.selected]} onPress={() => setPeriod(item)}>
        <Text style={[local.periodLabel, period === item && local.selectedLabel]}>{t(item === 'daily' ? 'goalDaily' : item === 'weekly' ? 'goalWeekly' : 'goalMonthly')}</Text>
      </Pressable>)}
    </View>
    <View style={styles.card} testID={`goal-card-${period}`}>
      <Text style={styles.body}>{period === 'daily' ? goals.today : period === 'weekly' ? `${goals.week} ~ ${addCalendarDays(goals.week, 6)}` : goals.month}</Text>
      <Text style={styles.heading} accessibilityRole="header">{title}</Text>
      <Text style={styles.body}>{hint}</Text>
      {value.total > 0 && <View style={styles.gap}>
        <Text style={styles.body} accessibilityLiveRegion="polite">{label}</Text>
        <View style={styles.track} accessibilityRole="progressbar" accessibilityLabel={title} accessibilityValue={{ min: 0, max: value.total, now: value.current }}>
          <View style={[styles.fill, { width: `${Math.min(100, value.current / value.total * 100)}%` }]} />
        </View>
      </View>}
      <Text style={[styles.body, value.complete && local.completed]} testID="goal-status">{value.complete ? `✓ ${t('goalComplete')}` : t('goalKeepGoing')}</Text>
      {!value.complete && <LearningAction testID={`goal-action-${period}`} disabled={!enabled}
        title={t(period === 'monthly' ? 'goalOpenMissions' : period === 'daily' && goals.daily.kind === 'review' ? 'goalOpenReview' : 'goalOpenStudy')}
        onPress={() => { if (!enabled) return; if (period === 'monthly') openMissions(); else if (period === 'daily' && goals.daily.kind === 'review') openReview(); else openStudy(); }} />}
    </View>
    <Text style={styles.body}>{t('goalResetHint')}</Text>
    <Text style={styles.heading} accessibilityRole="header">{t('goalBadges')}</Text>
    {Object.values(goals.badges).some(count => count > 0) ? <View style={local.periods}>
      {(['daily', 'weekly', 'monthly'] as const).filter(key => goals.badges[key] > 0).map(key => <Text key={key} style={local.badge}>
        ✓ {t('goalBadgeCount', { name: t(key === 'daily' ? 'goalBadgeDaily' : key === 'weekly' ? 'goalBadgeWeekly' : 'goalBadgeMonthly'), count: goals.badges[key] })}
      </Text>)}
    </View> : <Text style={styles.body}>{t('goalBadgeEmpty')}</Text>}
  </View>;
}
const local = StyleSheet.create({
  section: { gap: 14 }, periods: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  period: { flexGrow: 1, minWidth: 80, minHeight: 48, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: colors.accentSurface, borderColor: colors.primaryText },
  periodLabel: { color: colors.muted, fontSize: 16, textAlign: 'center' }, selectedLabel: { color: colors.primaryText, fontWeight: '700' },
  completed: { color: colors.primaryText, fontWeight: '700' },
  badge: { color: colors.primaryText, backgroundColor: colors.accentSurface, padding: 12, borderRadius: 12, fontSize: 14 },
});
