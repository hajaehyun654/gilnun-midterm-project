import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useState } from 'react';
import { getLocales } from 'expo-localization';
import type { Language } from '../model/SignItem';
import { MemoryLanguageSettings, type LanguageSettingsPort } from '../settings/LanguageSettings';
import { messages, type TranslationKey } from './messages';

export const languageNames: Record<Language, string> = { ko: '한국어', en: 'English', zh: '简体中文', ja: '日本語' };
const defaultSettings = new MemoryLanguageSettings();
type Translate = (key: TranslationKey, params?: Record<string, string | number>) => string;
type I18n = { language: Language; ready: boolean; pickerOpen: boolean; t: Translate; openPicker(): void; closePicker(): void; chooseLanguage(language: Language): void };
const Context = createContext<I18n | null>(null);

export function I18nProvider({ children, settings = defaultSettings }: PropsWithChildren<{ settings?: LanguageSettingsPort }>) {
  const [language, setLanguage] = useState<Language>(() => {
    const code = getLocales()[0]?.languageCode;
    return code && Object.hasOwn(languageNames, code) ? code as Language : 'en';
  });
  const [ready, setReady] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  useEffect(() => {
    let mounted = true;
    settings.readLanguage().then(saved => {
      if (!mounted) return;
      if (saved && Object.hasOwn(languageNames, saved)) setLanguage(saved);
      else setPickerOpen(true);
      setReady(true);
    }).catch(() => { if (mounted) { setPickerOpen(true); setReady(true); } });
    return () => { mounted = false; };
  }, [settings]);
  const t = useCallback<Translate>((key, params) => messages[language][key].replace(/\{(\w+)\}/g, (match, name: string) => String(params?.[name] ?? match)), [language]);
  const chooseLanguage = (next: Language) => {
    if (!ready) return;
    setLanguage(next);
    void settings.writeLanguage(next).catch(() => { /* Phase 03 memory adapter cannot fail. */ });
  };
  return <Context.Provider value={{ language, ready, pickerOpen, t, chooseLanguage, openPicker: () => setPickerOpen(true), closePicker: () => { chooseLanguage(language); setPickerOpen(false); } }}>{children}</Context.Provider>;
}

export function useI18n() {
  const value = useContext(Context);
  if (!value) throw new Error('I18nProvider is missing');
  return value;
}
