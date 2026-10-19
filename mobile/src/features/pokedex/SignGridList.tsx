import { memo, useCallback, useImperativeHandle, useMemo, useRef, useState, type ReactElement, type Ref } from 'react';
import { AccessibilityInfo, findNodeHandle, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { signs } from '../../core/data/signCatalog';
import { signImages } from '../../core/data/generated/assets';
import { useI18n } from '../../core/i18n/I18nProvider';
import type { SignId, SignItem } from '../../core/model/SignItem';
import { colors } from '../../core/ui/theme';

const COLUMNS = 3;
const PADDING = 16;
const GAP = 10;
export interface SignGridHandle { focusItem(id: SignId): boolean }
const GridItem = memo(function GridItem({ sign, index, total, width, learned, review, enabled, onSelect, registerNode }: {
  sign: SignItem; index: number; total: number; width: number; learned: boolean; review: boolean;
  enabled: boolean; onSelect(id: SignId): void; registerNode(id: SignId, node: View | null): void;
}) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const status = t(learned ? 'collected' : review ? 'reviewStatus' : 'uncollected');
  const label = t('gridItemLabel', { name: sign.nameKorean, category: t(sign.category), status, current: index + 1, total });
  return <Pressable ref={node => registerNode(sign.id, node)} onPress={() => onSelect(sign.id)} disabled={!enabled} accessibilityState={{ disabled: !enabled }}
    accessible accessibilityRole="button" accessibilityHint={t('openDetailHint')} accessibilityLabel={failed ? `${label}, ${t('gridPhotoMissing')}` : label}
    testID={`grid-${sign.id}`} style={[styles.tile, { width }, learned && styles.collectedTile]}>
    <View style={styles.photo} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {!failed && <Image source={signImages[sign.id]} resizeMode="contain" resizeMethod="resize" style={[styles.image, !learned && styles.dimmed]} onError={() => setFailed(true)} />}
      {failed && <Text style={styles.photoError}>{t('gridPhotoMissing')}</Text>}
      {!learned && <View style={styles.mask}><Text style={styles.question}>?</Text></View>}
      {learned && <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>}
    </View>
    <Text style={styles.name}>{sign.nameKorean}</Text>
    <Text style={[styles.status, learned && styles.collectedText]}>{status}</Text>
  </Pressable>;
});

export function SignGridList({ width, learnedIds, reviewIds, header, enabled, onSelect, ref, items = signs }: {
  width: number; learnedIds: readonly SignId[]; reviewIds: readonly SignId[]; header: ReactElement;
  enabled: boolean; onSelect(id: SignId): void; ref?: Ref<SignGridHandle>; items?: readonly SignItem[];
}) {
  const { language, t } = useI18n();
  const learned = useMemo(() => new Set(learnedIds), [learnedIds]);
  const review = useMemo(() => new Set(reviewIds), [reviewIds]);
  const tileWidth = Math.max(0, (width - PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS);
  const nodes = useRef(new Map<SignId, View>());
  const registerNode = useCallback((id: SignId, node: View | null) => { if (node) nodes.current.set(id, node); else nodes.current.delete(id); }, []);
  useImperativeHandle(ref, () => ({ focusItem(id) {
    const node = nodes.current.get(id);
    const handle = node ? findNodeHandle(node) : null;
    if (!handle) return false;
    AccessibilityInfo.setAccessibilityFocus(handle);
    return true;
  } }), []);
  const extraData = useMemo(() => ({ learned, review, tileWidth, language, enabled, onSelect }), [learned, review, tileWidth, language, enabled, onSelect]);
  return <FlatList data={items} numColumns={COLUMNS} keyExtractor={sign => sign.id} extraData={extraData} keyboardShouldPersistTaps="handled"
    contentContainerStyle={styles.content} columnWrapperStyle={styles.row} ListHeaderComponent={header}
    initialNumToRender={9} maxToRenderPerBatch={9} windowSize={5}
    ListEmptyComponent={<Text style={styles.photoError}>{t('searchEmpty')}</Text>}
    ItemSeparatorComponent={RowSpace}
    renderItem={({ item, index }) => <GridItem sign={item} index={index} total={items.length} width={tileWidth} learned={learned.has(item.id)} review={review.has(item.id)} enabled={enabled} onSelect={onSelect} registerNode={registerNode} />} />;
}
function RowSpace() { return <View style={styles.rowSpace} />; }

const styles = StyleSheet.create({
  content: { padding: PADDING, paddingBottom: 32 },
  row: { gap: GAP, alignItems: 'stretch' },
  rowSpace: { height: GAP },
  tile: { padding: 8, gap: 8, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, minHeight: 48 },
  collectedTile: { borderColor: '#166534' },
  photo: { width: '100%', aspectRatio: 1, borderRadius: 8, overflow: 'hidden', backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  dimmed: { opacity: 0.25 },
  mask: { ...StyleSheet.absoluteFill, backgroundColor: '#0F172ACC', alignItems: 'center', justifyContent: 'center' },
  question: { color: colors.surface, fontSize: 32, fontWeight: '800' },
  check: { position: 'absolute', right: 4, top: 4, borderRadius: 12, paddingHorizontal: 5, backgroundColor: '#166534' },
  checkText: { color: colors.surface, fontSize: 16, fontWeight: '800' },
  name: { color: colors.text, fontSize: 14, fontWeight: '700', textAlign: 'center' },
  status: { color: colors.muted, fontSize: 12, textAlign: 'center' },
  collectedText: { color: '#166534' },
  photoError: { color: colors.muted, fontSize: 12, textAlign: 'center', padding: 4 },
});
