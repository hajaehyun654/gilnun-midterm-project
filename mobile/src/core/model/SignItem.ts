export const categories = ['restaurant', 'emergency', 'shopping', 'leisure'] as const;
export type Category = typeof categories[number];
export type SignId = `${'res' | 'eme' | 'shp' | 'lei'}_${number}`;
export type Language = 'ko' | 'en' | 'zh' | 'ja';
export type Localized<T> = Readonly<Record<Language, T>>;
export type LearningTier = 'core' | 'supplemental' | 'optional';

export interface SignItem {
  readonly id: SignId;
  readonly nameKorean: string;
  readonly pronunciationRoman: string;
  readonly category: Category;
  readonly imageUrl: string;
  readonly imageKind?: 'synthetic-sign';
  readonly audioUrl: string;
  readonly summary: Localized<string>;
  readonly description: Localized<string>;
  readonly visitTips: Localized<readonly string[]>;
  readonly difficulty: 'beginner' | 'intermediate' | 'advanced';
  readonly tags: readonly string[];
  readonly learningTier: LearningTier;
}

export interface MissionDefinition {
  readonly id: string;
  readonly icon: string;
  readonly titleKey: string;
  readonly descKey: string;
  readonly signIds: readonly SignId[];
}

// Prevent mutation of nested translations, tips and mission ID arrays too.
export function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}
