import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useI18n } from '../../core/i18n/I18nProvider';
import { categories } from '../../core/model/SignItem';
import type { SignCategoryFilter } from '../../core/data/searchSigns';
import { colors } from '../../core/ui/theme';

export function SignSearchControls({ query, category, count, enabled, onQuery, onCategory, prefix }: {
  query: string; category: SignCategoryFilter; count: number; enabled: boolean;
  onQuery(value: string): void; onCategory(value: SignCategoryFilter): void; prefix: string;
}) {
  const { t } = useI18n();
  return <View style={styles.container}>
    <TextInput value={query} onChangeText={onQuery} placeholder={t('searchSigns')} accessibilityLabel={t('searchSigns')}
      placeholderTextColor={colors.muted} editable={enabled} autoCapitalize="none" autoCorrect={false} returnKeyType="search"
      testID={`${prefix}-search`} style={styles.input} />
    {query.length > 0 && <Pressable accessibilityRole="button" disabled={!enabled} onPress={() => onQuery('')} style={styles.chip}
      testID={`${prefix}-search-clear`}><Text style={styles.text}>{t('searchClear')}</Text></Pressable>}
    <ScrollView horizontal keyboardShouldPersistTaps="handled" contentContainerStyle={styles.categories}>
      {(['all', ...categories] as const).map(value => <Pressable key={value} accessibilityRole="radio" disabled={!enabled}
        accessibilityState={{ checked: value === category, disabled: !enabled }} onPress={() => onCategory(value)}
        testID={`${prefix}-filter-${value}`} style={[styles.chip, value === category && styles.selected]}><Text style={styles.text}>{t(value)}</Text></Pressable>)}
    </ScrollView>
    <Text style={styles.text} accessibilityLiveRegion="polite">{t('searchResultCount', { count })}</Text>
  </View>;
}
const styles = StyleSheet.create({
  container: { gap: 10 }, categories: { gap: 8 },
  input: { color: colors.text, backgroundColor: colors.surface, fontSize: 16, minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12 },
  chip: { minHeight: 48, padding: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 12, justifyContent: 'center' },
  selected: { backgroundColor: colors.accentSurface, borderColor: colors.primaryText }, text: { color: colors.text, fontSize: 16, lineHeight: 24 },
});
