import { useCallback, useEffect, useRef, useState } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { AccessibilityInfo, findNodeHandle, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { learningStyles as styles } from '../shared/LearningComponents';
import { SignGridList, type SignGridHandle } from './SignGridList';
import { getSignById } from '../../core/data/signCatalog';
import type { SignId } from '../../core/model/SignItem';
import { BadgeScrollView } from './BadgeScrollView';
import { SignDetailBottomSheet } from './SignDetailBottomSheet';
import { colors } from '../../core/ui/theme';
import { signs } from '../../core/data/signCatalog';
import { filterSigns, type SignCategoryFilter } from '../../core/data/searchSigns';
import { SignSearchControls } from '../shared/SignSearchControls';

export function PokedexScreen({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Pokedex'>) {
  useAndroidBack(route.name, navigation);
  const active = useScreenActivity(route.name);
  const { t, language, pickerOpen } = useI18n();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SignCategoryFilter>('all');
  const filtered = filterSigns(signs, query, category, language);
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [measuredWidth, setMeasuredWidth] = useState<number>();
  const [selectedId, setSelectedId] = useState<SignId>();
  const pendingFocus = useRef<SignId | undefined>(undefined);
  const grid = useRef<SignGridHandle>(null);
  const heading = useRef<Text>(null);
  const { snapshot, store } = useLearning();
  const summary = store.getSummary();
  const selected = selectedId ? getSignById(selectedId) : undefined;
  const visible = !!selected && active && !pickerOpen;
  const select = useCallback((id: SignId) => { if (active && !pickerOpen && getSignById(id)) setSelectedId(id); }, [active, pickerOpen]);
  const close = useCallback(() => { pendingFocus.current = selectedId; setSelectedId(undefined); }, [selectedId]);
  useEffect(() => { if (!active) { pendingFocus.current = undefined; setSelectedId(undefined); } }, [active]);
  useEffect(() => {
    if (selectedId || !pendingFocus.current || !active || pickerOpen) return;
    let second = 0;
    const first = requestAnimationFrame(() => { second = requestAnimationFrame(() => {
      const id = pendingFocus.current;
      pendingFocus.current = undefined;
      if (id && !grid.current?.focusItem(id)) {
        const node = findNodeHandle(heading.current);
        if (node) AccessibilityInfo.setAccessibilityFocus(node);
      }
    }); });
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(second); };
  }, [active, pickerOpen, selectedId]);
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
    <View style={{ flex: 1 }} accessibilityElementsHidden={visible} importantForAccessibility={visible ? 'no-hide-descendants' : 'auto'} onLayout={event => { if (event.nativeEvent.layout.width > 0) setMeasuredWidth(event.nativeEvent.layout.width); }}>
      <SignGridList ref={grid} items={filtered} enabled={active && !pickerOpen && !visible} onSelect={select} width={measuredWidth ?? width - insets.left - insets.right} learnedIds={snapshot.value.progress.learnedSignIds} reviewIds={snapshot.value.progress.reviewSignIds}
        header={<View style={styles.header}>
          <Text style={styles.brand} accessibilityRole="header">길눈 Gilnun</Text>
          <LanguageButton />
          <Text ref={heading} style={styles.title} accessibilityRole="header">{t('gridTitle')}</Text>
          <Text style={styles.body}>{t('gridDescription')}</Text>
          {signs.every(sign => sign.imageKind === 'synthetic-sign') && <Text style={styles.body}>{t('syntheticSignNotice')}</Text>}
          <StorageStatus />
          <Text style={styles.heading} accessibilityLiveRegion="polite">{t('collectionCount', { learned: summary.learned, total: summary.total })}</Text>
          <Text style={styles.body}>{t('collectionPercent', { percent: summary.percent })}</Text>
          <View accessibilityRole="progressbar" accessibilityLabel={t('collectionPercent', { percent: summary.percent })} accessibilityValue={{ min: 0, max: 100, now: summary.percent }} style={styles.track}>
            <View style={[styles.fill, { width: `${summary.percent}%`, backgroundColor: colors.primaryText }]} />
          </View>
          <Text style={styles.body}>{t('collectionStatuses', { learned: summary.learned, review: summary.review, remaining: summary.total - summary.learned - summary.review })}</Text>
          <BadgeScrollView summary={summary} />
          <SignSearchControls query={query} category={category} count={filtered.length} enabled={active && !pickerOpen && !visible}
            onQuery={setQuery} onCategory={setCategory} prefix="pokedex" />
        </View>} />
    </View>
    {visible && selected && <SignDetailBottomSheet key={selected.id} sign={selected} active={active} learned={snapshot.value.progress.learnedSignIds.includes(selected.id)} review={snapshot.value.progress.reviewSignIds.includes(selected.id)} onClosed={close} />}
  </SafeAreaView>;
}
