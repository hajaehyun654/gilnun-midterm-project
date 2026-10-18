import { PropsWithChildren, useEffect, useSyncExternalStore } from 'react';
import { ActivityIndicator, AppState, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getLocales } from 'expo-localization';
import type { Language } from '../model/SignItem';
import { messages } from '../i18n/messages';
import { useI18n } from '../i18n/I18nProvider';
import { colors } from '../ui/theme';
import { learningStore } from './LearningRuntime';

export function useLearning() {
  const snapshot = useSyncExternalStore(learningStore.subscribe, learningStore.getSnapshot, learningStore.getSnapshot);
  return { snapshot, store: learningStore, canAct: snapshot.status === 'ready' && !snapshot.saving && !snapshot.saveError };
}

export function LearningBootstrap({ children }: PropsWithChildren) {
  const { snapshot } = useLearning();
  useEffect(() => {
    void learningStore.initialize();
    let midnight: ReturnType<typeof setTimeout>;
    const schedule = () => {
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      midnight = setTimeout(() => { learningStore.refreshClock(); schedule(); }, next.getTime() - now.getTime() + 50);
    };
    schedule();
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') { learningStore.refreshClock(); clearTimeout(midnight); schedule(); }
      else void learningStore.flush().catch(() => {});
    });
    return () => { clearTimeout(midnight); subscription.remove(); };
  }, []);
  if (snapshot.status === 'ready') return children;
  const code = getLocales()[0]?.languageCode ?? 'en';
  const language = Object.hasOwn(messages, code) ? code as Language : 'en';
  const text = messages[language];
  return <SafeAreaView style={styles.loading}><View style={styles.box}>
    <Text style={styles.text} accessibilityRole="header">길눈 Gilnun</Text>
    {snapshot.status === 'loading' ? <><ActivityIndicator color={colors.primaryText} /><Text style={styles.text}>{text.storageLoading}</Text></> : <>
      <Text style={styles.text} accessibilityRole="alert">{text.storageLoadError}</Text>
      <Pressable accessibilityRole="button" onPress={() => { void learningStore.initialize(); }} style={styles.button}><Text style={styles.text}>{text.retry}</Text></Pressable>
    </>}
  </View></SafeAreaView>;
}

export function StorageStatus() {
  const { snapshot, store } = useLearning();
  const { t } = useI18n();
  if (!snapshot.saving && !snapshot.saveError && !snapshot.recovered) return null;
  return <View style={styles.box}>
    <Text style={styles.text} accessibilityLiveRegion="polite">{t(snapshot.saving ? 'storageSaving' : snapshot.saveError ? 'storageSaveError' : 'storageRecovered')}</Text>
    {snapshot.saveError && !snapshot.saving && <Pressable accessibilityRole="button" onPress={() => { void store.retrySave().catch(() => {}); }} style={styles.button}><Text style={styles.text}>{t('retry')}</Text></Pressable>}
  </View>;
}
const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background },
  box: { gap: 12, paddingVertical: 12 },
  text: { color: colors.text, fontSize: 16, lineHeight: 25 },
  button: { minHeight: 48, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.primaryText, justifyContent: 'center', alignItems: 'center' },
});
