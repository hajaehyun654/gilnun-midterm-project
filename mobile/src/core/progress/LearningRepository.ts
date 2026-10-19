import AsyncStorage from '@react-native-async-storage/async-storage';
import { decodeSaved, type SavedLearning } from './LearningDomain';

export const progressKey = '@gilnun_user_progress_v1';
export const settingsKey = '@gilnun_user_settings_v1';
export interface LearningRepositoryPort {
  restore(validIds: ReadonlySet<string>): Promise<{ value: SavedLearning; issues: readonly string[] }>;
  save(value: SavedLearning): Promise<void>;
}
export class AsyncLearningRepository implements LearningRepositoryPort {
  async restore(validIds: ReadonlySet<string>) {
    const values = await AsyncStorage.multiGet([progressKey, settingsKey]);
    const raw = new Map(values);
    const progressRaw = raw.get(progressKey) ?? null, settingsRaw = raw.get(settingsKey) ?? null;
    const decoded = decodeSaved(progressRaw, settingsRaw, validIds);
    if (decoded.issues.length) {
      // Keep the last corrupt input before writing a normalized replacement.
      await AsyncStorage.setItem('@gilnun_recovery_last_v1', JSON.stringify({ capturedAt: new Date().toISOString(), progressRaw, settingsRaw, issues: decoded.issues }));
    }
    if (decoded.issues.length || decoded.migrated) await this.save(decoded.value);
    return decoded;
  }
  async save(value: SavedLearning) {
    await AsyncStorage.multiSet([[progressKey, JSON.stringify(value.progress)], [settingsKey, JSON.stringify(value.settings)]]);
  }
}
