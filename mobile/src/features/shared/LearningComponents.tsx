import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../core/ui/theme';
import { useI18n } from '../../core/i18n/I18nProvider';

export function LearningAction({ title, disabled, onPress, testID }: { title: string; disabled: boolean; onPress(): void; testID?: string }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} testID={testID}
    style={[learningStyles.action, disabled && learningStyles.disabled]}><Text style={learningStyles.actionText}>{title}</Text></Pressable>;
}
export function LearningProgress({ learned, total }: { learned: number; total: number }) {
  const { t } = useI18n();
  const percent = total ? Math.round(learned / total * 100) : 0;
  const label = t('learnedCount', { learned, total });
  return <View style={learningStyles.gap}>
    <Text style={learningStyles.body}>{label}</Text>
    <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: total, now: learned }} style={learningStyles.track}>
      <View style={[learningStyles.fill, { width: `${percent}%` }]} />
    </View>
  </View>;
}
export const learningStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingBottom: 32, gap: 18 },
  header: { gap: 16, paddingBottom: 18 },
  brand: { color: colors.primary, fontSize: 28, fontWeight: '800' },
  title: { color: colors.text, fontSize: 27, fontWeight: '800' },
  heading: { color: colors.text, fontSize: 21, fontWeight: '700' },
  body: { color: colors.muted, fontSize: 16, lineHeight: 26 },
  card: { padding: 20, borderWidth: 1, borderColor: colors.border, borderRadius: 20, backgroundColor: colors.surface, gap: 14 },
  gap: { gap: 10 },
  action: { minHeight: 48, padding: 14, borderRadius: 14, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryText },
  actionText: { color: colors.surface, fontSize: 16, fontWeight: '700', textAlign: 'center' },
  disabled: { opacity: 0.4 },
  track: { height: 8, backgroundColor: colors.border, borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4, backgroundColor: colors.primaryText },
});
