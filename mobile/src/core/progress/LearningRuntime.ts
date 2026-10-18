import { missions, signs } from '../data/signCatalog';
import { signAudio, signImages } from '../data/generated/assets';
import type { LanguageSettingsPort } from '../settings/LanguageSettings';
import { AsyncLearningRepository } from './LearningRepository';
import { LearningStore } from './LearningStore';

export const learningStore = new LearningStore(new AsyncLearningRepository(), signs, missions,
  () => signs.every(sign => typeof signImages[sign.id] === 'number' && typeof signAudio[sign.id] === 'number'));
export const persistentLanguageSettings: LanguageSettingsPort = {
  async readLanguage() {
    await learningStore.initialize();
    const snapshot = learningStore.getSnapshot();
    if (snapshot.status !== 'ready') throw new Error('Storage not restored');
    return snapshot.value.settings.language;
  },
  writeLanguage: language => learningStore.writeLanguage(language),
};
