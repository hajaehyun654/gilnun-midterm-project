import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useState } from 'react';
import { getLocales } from 'expo-localization';
import type { Language } from '../model/SignItem';
import type { LanguageSettingsPort } from '../settings/LanguageSettings';
import { learningStore, persistentLanguageSettings } from '../progress/LearningRuntime';
import { messages, type TranslationKey } from './messages';

export const languageNames: Record<Language, string> = { ko: '한국어', en: 'English', zh: '简体中文', ja: '日本語' };
const defaultSettings = persistentLanguageSettings;
type Translate = (key: TranslationKey, params?: Record<string, string | number>) => string;
type I18n = { language: Language; ready: boolean; pickerOpen: boolean; firstSelection: boolean; t: Translate; openPicker(): void; closePicker(): void; chooseLanguage(language: Language): void };
const Context = createContext<I18n | null>(null);

export function I18nProvider({ children, settings = defaultSettings }: PropsWithChildren<{ settings?: LanguageSettingsPort }>) {
  const [language, setLanguage] = useState<Language>(() => {
    // Bootstrap has already restored this value before mounting the screens.
    // Use it on the first render instead of flashing the device language.
    if (settings === defaultSettings) {
      const saved = learningStore.getSnapshot().value.settings.language;
      if (saved) return saved;
    }
    const code = getLocales()[0]?.languageCode;
    return code && Object.hasOwn(languageNames, code) ? code as Language : 'en';
  });
  const [ready, setReady] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [firstSelection, setFirstSelection] = useState(false);
  useEffect(() => {
    let mounted = true;
    settings.readLanguage().then(saved => {
      if (!mounted) return;
      const hasSavedLanguage = Boolean(saved && Object.hasOwn(languageNames, saved));
      setFirstSelection(!hasSavedLanguage);
      if (saved && hasSavedLanguage) setLanguage(saved);
      else setPickerOpen(true);
      setReady(true);
    }).catch(() => { if (mounted) { setFirstSelection(true); setPickerOpen(true); setReady(true); } });
    return () => { mounted = false; };
  }, [settings]);
  const t = useCallback<Translate>((key, params) => messages[language][key].replace(/\{(\w+)\}/g, (match, name: string) => String(params?.[name] ?? match)), [language]);
  const chooseLanguage = (next: Language) => {
    if (!ready) return;
    setLanguage(next);
    // The persistent store exposes save errors and a retry action to the UI.
    void settings.writeLanguage(next).catch(() => {});
  };
  return <Context.Provider value={{ language, ready, pickerOpen, firstSelection, t, chooseLanguage, openPicker: () => setPickerOpen(true), closePicker: () => { chooseLanguage(language); setFirstSelection(false); setPickerOpen(false); } }}>{children}</Context.Provider>;
}

export function useI18n() {
  const value = useContext(Context);
  if (!value) throw new Error('I18nProvider is missing');
  return value;
}
