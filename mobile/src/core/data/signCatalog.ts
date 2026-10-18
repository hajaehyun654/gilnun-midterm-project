import { deepFreeze, type Category, type SignId, type SignItem } from '../model/SignItem';
import { missionData, signData } from './generated/signs';

export const signs = deepFreeze(signData);
export const missions = deepFreeze(missionData);
const byId = new Map<SignId, SignItem>(signs.map(sign => [sign.id, sign]));

export function getSignById(id: SignId): SignItem | undefined {
  return byId.get(id);
}

export function getSigns(category?: Category): readonly SignItem[] {
  return category ? Object.freeze(signs.filter(sign => sign.category === category)) : signs;
}

export function getMissionSigns(missionId: string): readonly SignItem[] {
  const mission = missions.find(item => item.id === missionId);
  if (!mission) return Object.freeze([]);
  return Object.freeze(mission.signIds.map(id => {
    const sign = byId.get(id);
    if (!sign) throw new Error(`Missing mission sign: ${id}`);
    return sign;
  }));
}
