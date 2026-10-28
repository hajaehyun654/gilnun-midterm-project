import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../ui/theme';
import type { Language } from '../model/SignItem';
import { languageNames, useI18n } from './I18nProvider';
import { audioService } from '../audio/AudioService';
import { useLearning } from '../progress/LearningBootstrap';
import { LightModal } from '../ui/LightModal';

export function LanguageButton({ compact = false }: { compact?: boolean }) {
  const { t, language, ready, openPicker } = useI18n();
  const { canAct } = useLearning();
  return <Pressable onPress={() => { void audioService.stop().catch(() => {}); openPicker(); }} disabled={!ready || !canAct} accessibilityState={{ disabled: !ready || !canAct }} accessibilityRole="button" accessibilityLabel={`${t('language')}: ${languageNames[language]}`} testID="language-open" style={[styles.button, compact && styles.compact]}>
    <Text style={[styles.text, compact && styles.compactText]}>🌐 {languageNames[language]}</Text>
  </Pressable>;
}

export function LanguageDialog() {
  const { t, language, ready, pickerOpen, firstSelection, chooseLanguage, closePicker } = useI18n();
  const { canAct } = useLearning();
  return <LightModal visible={ready && pickerOpen} animationType="none" onRequestClose={closePicker}>
    <SafeAreaView style={styles.screen}><ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title} accessibilityRole="header">{t('chooseLanguage')}</Text>
      <Text style={styles.text}>{t('languageHint')}</Text>
      {(Object.keys(languageNames) as Language[]).map(code => <Pressable key={code} testID={`language-${code}`} accessibilityRole="radio" accessibilityState={{ checked: code === language, disabled: !canAct }}
        disabled={!canAct} onPress={() => chooseLanguage(code)} style={[styles.button, code === language && styles.selected]}><Text style={styles.text}>{languageNames[code]} {code === language ? '✓' : ''}</Text></Pressable>)}
      <Pressable accessibilityRole="button" testID="language-confirm" onPress={closePicker} style={[styles.button, styles.selected]}><Text style={styles.text}>{t(firstSelection ? 'confirm' : 'languageDone')}</Text></Pressable>
    </ScrollView></SafeAreaView>
  </LightModal>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, gap: 20, flexGrow: 1, justifyContent: 'center' },
  button: { minHeight: 48, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, justifyContent: 'center' },
  compact: { minHeight: 44, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 22 },
  compactText: { fontSize: 13, lineHeight: 20 },
  selected: { backgroundColor: colors.accentSurface, borderColor: colors.primaryText },
  text: { color: colors.text, fontSize: 16, lineHeight: 25 },
  title: { color: colors.text, fontSize: 26, fontWeight: '700' },
});
