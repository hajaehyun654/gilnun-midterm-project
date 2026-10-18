import type { Language } from '../model/SignItem';

export interface LanguageSettingsPort {
  readLanguage(): Promise<Language | undefined>;
  writeLanguage(language: Language): Promise<void>;
}

// Phase 04 will replace this session-only adapter with persistent storage.
export class MemoryLanguageSettings implements LanguageSettingsPort {
  private language: Language | undefined;
  async readLanguage() { return this.language; }
  async writeLanguage(language: Language) { this.language = language; }
}
