import { useState } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { getSignById } from '../../core/data/signCatalog';
import { signImages } from '../../core/data/generated/assets';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import type { SignId, SignItem } from '../../core/model/SignItem';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { colors } from '../../core/ui/theme';
import { LearningAction, learningStyles as styles } from '../shared/LearningComponents';

function ReviewRow({ sign, disabled, open }: { sign: SignItem; disabled: boolean; open(): void }) {
  const { t, language } = useI18n();
  const [failed, setFailed] = useState(false);
  return <View style={styles.card}>
    {!failed && <Image source={signImages[sign.id]} resizeMode="contain" style={rowStyles.photo} accessibilityLabel={t('photo', { name: sign.nameKorean })} onError={() => setFailed(true)} />}
    {failed && <Text style={styles.body}>{t('photoError')}</Text>}
    <Text style={styles.heading} accessibilityRole="header">{sign.nameKorean}</Text>
    <Text style={styles.body}>{sign.pronunciationRoman}</Text>
    <Text style={styles.body}>{t(sign.category)} · {t('reviewStatus')}</Text>
    <Text style={styles.body}>{sign.summary[language]}</Text>
    <LearningAction title={t('reviewOpenSign', { name: sign.nameKorean })} disabled={disabled} onPress={open} testID={`review-open-${sign.id}`} />
  </View>;
}

export function ReviewScreen({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Review'>) {
  useAndroidBack(route.name, navigation);
  const active = useScreenActivity(route.name);
  const { t, pickerOpen } = useI18n();
  const { snapshot, store, canAct } = useLearning();
  const enabled = active && canAct && !pickerOpen;
  const signs = snapshot.value.progress.reviewSignIds.flatMap(id => { const sign = getSignById(id); return sign ? [sign] : []; });
  const start = (id?: SignId) => {
    if (enabled && store.selectSource({ type: 'review' }, id)) navigation.navigate('Study');
  };
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
    <FlatList data={signs} keyExtractor={item => item.id} contentContainerStyle={styles.content} initialNumToRender={6} windowSize={5}
      ListHeaderComponent={<View style={styles.header}>
        <Text style={styles.brand} accessibilityRole="header">길눈 Gilnun</Text>
        <LanguageButton />
        <Text style={styles.title} accessibilityRole="header">{t('reviewTitle')}</Text>
        <Text style={styles.body}>{t('reviewDescription')}</Text>
        <StorageStatus />
        <Text style={styles.heading} accessibilityLiveRegion="polite">{t('reviewCount', { count: signs.length })}</Text>
        {signs.length > 0 && <>
          <Text style={styles.body}>{t('reviewQueueHint')}</Text>
          <LearningAction title={t('reviewStart')} disabled={!enabled} onPress={() => start()} testID="review-start" />
        </>}
      </View>}
      ListEmptyComponent={<View style={styles.card}>
        <Text style={styles.heading} accessibilityRole="header">{t('reviewEmpty')}</Text>
        <Text style={styles.body}>{t('reviewEmptyHint')}</Text>
        <LearningAction title={t('goStudy')} disabled={!enabled} onPress={() => { if (enabled && store.selectSource({ type: 'all' })) navigation.navigate('Study'); }} />
      </View>}
      renderItem={({ item }) => <ReviewRow sign={item} disabled={!enabled} open={() => start(item.id)} />} />
  </SafeAreaView>;
}
const rowStyles = StyleSheet.create({ photo: { width: '100%', height: 140, borderRadius: 12, backgroundColor: colors.background } });
