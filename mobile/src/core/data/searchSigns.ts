import type { Category, Language, SignItem } from '../model/SignItem';

export type SignCategoryFilter = 'all' | Category;
const normalize = (text: string) => text.normalize('NFKC').toLowerCase().replace(/[\s\-]+/g, '');
export function filterSigns(items: readonly SignItem[], query: string, category: SignCategoryFilter, language: Language): readonly SignItem[] {
  const tokens = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  return items.filter(sign => {
    if (category !== 'all' && sign.category !== category) return false;
    const text = normalize([sign.nameKorean, sign.pronunciationRoman, sign.summary[language], sign.description[language]].join(' '));
    return tokens.every(token => text.includes(token));
  });
}
