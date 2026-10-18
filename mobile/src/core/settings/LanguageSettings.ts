import type { Language } from '../model/SignItem';

export interface LanguageSettingsPort {
  readLanguage(): Promise<Language | undefined>;
  writeLanguage(language: Language): Promise<void>;
}

// Optional session adapter for isolated previews; the app uses AsyncStorage.
export class MemoryLanguageSettings implements LanguageSettingsPort {
  private language: Language | undefined;
  async readLanguage() { return this.language; }
  async writeLanguage(language: Language) { this.language = language; }
}
