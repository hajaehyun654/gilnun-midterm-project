import { useRef, useState } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { getSigns } from '../../core/data/signCatalog';
import { signImages, signAudio } from '../../core/data/generated/assets';
import { categories, type Category, type SignItem } from '../../core/model/SignItem';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { colors } from '../../core/ui/theme';

const categoryLabels: Record<Category, string> = {
  restaurant: '음식·카페', emergency: '안전·의료·공공서비스', shopping: '쇼핑·생활', leisure: '교통·관광·여가',
};

function SignPhoto({ sign }: { sign: SignItem }) {
  const [failed, setFailed] = useState(false);
  return (
    <View style={styles.photo}>
      {failed ? <Text style={styles.description} accessibilityRole="alert">사진을 표시하지 못했어요. 다른 간판을 선택해 주세요.</Text> : (
        <Image source={signImages[sign.id]} style={styles.image} resizeMode="contain"
          accessibilityLabel={`${sign.nameKorean} 간판 사진`} onError={() => setFailed(true)} />
      )}
    </View>
  );
}

// Phase 02 data viewer. Learning decisions and progress persistence follow later.
export function ContentPreview({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Study'>) {
  useAndroidBack(route.name, navigation);
  useScreenActivity(route.name);
  const [category, setCategory] = useState<Category | undefined>();
  const [index, setIndex] = useState(0);
  const scroll = useRef<ScrollView>(null);
  const deck = getSigns(category);
  const sign = deck[index];
  const selectCategory = (next: Category | undefined) => { setCategory(next); setIndex(0); };
  const move = (offset: number) => {
    setIndex(value => Math.max(0, Math.min(deck.length - 1, value + offset)));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView ref={scroll} contentContainerStyle={styles.content}>
        <Text style={styles.brand} accessibilityRole="header">길눈 <Text style={styles.roman}>Gilnun</Text></Text>
        <Text style={styles.title} accessibilityRole="header">간판 둘러보기</Text>
        <Text style={styles.description}>간판을 넘겨 사진과 뜻을 살펴보세요.</Text>
        <Text style={styles.note}>데이터 미리보기 · 학습 기능 준비 중</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {[undefined, ...categories].map(item => (
            <Pressable key={item ?? 'all'} onPress={() => selectCategory(item)} accessibilityRole="button"
              accessibilityState={{ selected: item === category }} testID={`category-${item ?? 'all'}`}
              style={[styles.chip, item === category && styles.selectedChip]}>
              <Text style={[styles.chipText, item === category && styles.selectedText]}>{item ? categoryLabels[item] : '전체'}</Text>
            </Pressable>
          ))}
        </ScrollView>
        {sign && <>
          <View style={styles.metadata}>
            <Text style={styles.description}>{categoryLabels[sign.category]}</Text>
            <Text style={styles.description} accessibilityLiveRegion="polite">{index + 1} / {deck.length}</Text>
          </View>
          <SignPhoto key={sign.id} sign={sign} />
          <Text style={styles.name} accessibilityRole="header">{sign.nameKorean}</Text>
          <Text style={styles.roman}>{sign.pronunciationRoman}</Text>
          <Text style={styles.summary}>{sign.summary.en}</Text>
          <Text style={styles.description}>{sign.description.en}</Text>
          <View style={styles.tips}>{sign.visitTips.en.map((tip, position) => <Text style={styles.description} key={position}>• {tip}</Text>)}</View>
          <Text style={styles.note}>{signAudio[sign.id] ? '발음 음원 준비됨 · 재생 기능은 준비 중이에요.' : '발음 음원을 준비하고 있어요.'}</Text>
          <View style={styles.navigation}>
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: index === 0 }} disabled={index === 0}
              testID="preview-previous" onPress={() => move(-1)} style={[styles.button, index === 0 && styles.disabled]}>
              <Text style={styles.buttonText}>이전 간판</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: index === deck.length - 1 }} disabled={index === deck.length - 1}
              testID="preview-next" onPress={() => move(1)} style={[styles.button, index === deck.length - 1 && styles.disabled]}>
              <Text style={styles.buttonText}>다음 간판</Text>
            </Pressable>
          </View>
        </>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, gap: 12, paddingBottom: 32 },
  brand: { color: colors.primary, fontSize: 28, fontWeight: '800' },
  roman: { color: colors.muted, fontSize: 15 },
  title: { color: colors.text, fontSize: 24, fontWeight: '700', marginTop: 12 },
  description: { color: colors.muted, fontSize: 16, lineHeight: 25 },
  note: { color: colors.muted, fontSize: 13, lineHeight: 21 },
  filters: { gap: 8, paddingVertical: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 24, paddingHorizontal: 16, minHeight: 48, justifyContent: 'center' },
  selectedChip: { backgroundColor: colors.accentSurface, borderColor: colors.primaryText },
  chipText: { color: colors.muted, fontSize: 14 },
  selectedText: { color: colors.primaryText, fontWeight: '700' },
  metadata: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  photo: { backgroundColor: colors.surface, aspectRatio: 4 / 3, borderRadius: 16, overflow: 'hidden', justifyContent: 'center', padding: 8 },
  image: { width: '100%', height: '100%' },
  name: { color: colors.text, fontSize: 28, fontWeight: '700', marginTop: 8 },
  summary: { color: colors.text, fontSize: 18, fontWeight: '600', lineHeight: 27 },
  tips: { gap: 8, paddingVertical: 8 },
  navigation: { flexDirection: 'row', gap: 12, marginTop: 8 },
  button: { flex: 1, backgroundColor: colors.primaryText, padding: 14, borderRadius: 12, minHeight: 48, alignItems: 'center' },
  buttonText: { color: colors.surface, fontWeight: '700', fontSize: 16 },
  disabled: { opacity: 0.35 },
});
