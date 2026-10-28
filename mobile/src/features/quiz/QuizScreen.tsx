import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RootTabParamList } from '../../app/routes';
import { signImages } from '../../core/data/generated/assets';
import { getSignById } from '../../core/data/signCatalog';
import { usePronunciation } from '../../core/audio/AudioLifecycle';
import { useI18n } from '../../core/i18n/I18nProvider';
import { getMissionTextKeys } from '../../core/i18n/learningMessages';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import { useScreenActivity } from '../../core/lifecycle/AppLifecycle';
import { categories } from '../../core/model/SignItem';
import { useAndroidBack } from '../../core/navigation/BackActions';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { colors } from '../../core/ui/theme';
import { SignImageNotice } from '../../core/ui/SignImageNotice';
import { LearningAction, learningStyles as common } from '../shared/LearningComponents';
import { canStartQuiz, changeQuizDifficulty, changeQuizMode, quizSession, startQuiz } from './QuizRuntime';
import { ExposureGauge } from './ExposureGauge';

export function QuizScreen({ route, navigation }: BottomTabScreenProps<RootTabParamList, 'Quiz'>) {
  useAndroidBack(route.name, navigation);
  const active = useScreenActivity(route.name);
  const { t, language, pickerOpen } = useI18n();
  const { canAct, store } = useLearning();
  const state = useSyncExternalStore(quizSession.subscribe, quizSession.getSnapshot, quizSession.getSnapshot);
  const visible = active && !pickerOpen;
  const enabled = visible && canAct;
  const scroll = useRef<ScrollView>(null);
  const viewport = useRef({ height: 0, offset: 0 });
  const photoLayout = useRef({ token: '', y: 0, height: 0 });
  const [photoHeight, setPhotoHeight] = useState(250);
  const question = state.questions[state.index];
  const target = question ? getSignById(question.target) : undefined;
  const audio = usePronunciation(visible, target?.id, language);
  useLayoutEffect(() => { quizSession.setEnvironment(visible, canAct); }, [visible, canAct]);
  useEffect(() => () => { quizSession.setEnvironment(false, false); }, []);
  useLayoutEffect(() => { viewport.current.offset = 0; scroll.current?.scrollTo({ y: 0, animated: false }); }, [state.session, state.index]);
  const selecting = ['selection', 'complete'].includes(state.phase);
  const countdown = state.phase === 'countdown';
  const feedback = state.phase === 'feedback';
  const hidden = state.phase === 'occluded' || countdown || state.phase === 'loading';
  const answerable = enabled && !state.paused && ['question', 'exposure', 'occluded'].includes(state.phase) && state.imageReady;
  const scopeName = state.scope?.type === 'mission' ? t(getMissionTextKeys(state.scope.missionId)?.title ?? 'missions') : t(state.scope?.type === 'category' ? state.scope.category : 'all');
  const missionLocked = state.scope?.type === 'mission' && !store.getSummary().missions.find(item => item.missionId === (state.scope?.type === 'mission' ? state.scope.missionId : ''))?.isQuizUnlocked;
  const imageToken = `${state.session}:${state.index}:${state.attempt}`;
  const updatePhotoVisibility = () => {
    const photo = photoLayout.current, view = viewport.current;
    if (photo.token !== imageToken) return;
    quizSession.setPhotoVisible(imageToken, photo.height > 0 && view.height > 0 && photo.y >= view.offset - 1 && photo.y + photo.height <= view.offset + view.height + 1);
  };
  const showAudio = feedback && audio.state.source !== 'sfx' && audio.state.phase !== 'idle';
  return <SafeAreaView edges={['top', 'left', 'right']} style={common.screen}>
    <ScrollView ref={scroll} contentContainerStyle={common.content} accessibilityElementsHidden={countdown} importantForAccessibility={countdown ? 'no-hide-descendants' : 'auto'}
      onLayout={event => { viewport.current.height = event.nativeEvent.layout.height; setPhotoHeight(Math.min(250, event.nativeEvent.layout.height * 0.55)); updatePhotoVisibility(); }}
      onContentSizeChange={updatePhotoVisibility} scrollEventThrottle={16}
      onScroll={event => { viewport.current.offset = event.nativeEvent.contentOffset.y; updatePhotoVisibility(); }}>
      {selecting && <>
      <Text style={common.brand} accessibilityRole="header">길눈 Gilnun</Text>
      <LanguageButton />
      <Text style={common.title} accessibilityRole="header">{t('quizTitle')}</Text>
      <Text style={common.heading}>{t('quizDifficulty')}</Text>
      <View style={styles.modes}>{(['beginner', 'intermediate', 'advanced'] as const).map(difficulty => <Pressable key={difficulty}
        accessibilityRole="radio" accessibilityState={{ checked: state.difficulty === difficulty, disabled: !enabled || !['selection', 'complete'].includes(state.phase) }}
        disabled={!enabled || !['selection', 'complete'].includes(state.phase)} testID={`quiz-difficulty-${difficulty}`}
        onPress={() => changeQuizDifficulty(difficulty)} style={[styles.chip, state.difficulty === difficulty && styles.selected]}><Text style={styles.text}>{t(difficulty)}</Text></Pressable>)}</View>
      <Text style={common.body}>{t(state.difficulty === 'advanced' ? 'quizAdvancedHint' : state.difficulty === 'intermediate' ? 'quizIntermediateHint' : 'quizBeginnerHint')}</Text>
      <View style={styles.modes}>{(['normal', 'speed'] as const).map(mode => <Pressable key={mode} testID={`quiz-mode-${mode}`} accessibilityRole="radio" accessibilityState={{ checked: state.mode === mode, disabled: !enabled }} disabled={!enabled}
        onPress={() => changeQuizMode(mode)} style={[styles.chip, state.mode === mode && styles.selected]}><Text style={styles.text}>{t(mode === 'normal' ? 'quizNormal' : 'quizSpeed')}</Text></Pressable>)}</View>
      <Text style={common.body}>{t('quizPickScope')}</Text>
      <ScrollView horizontal contentContainerStyle={styles.categories}>{(['all', ...categories] as const).map(category => <Pressable key={category} accessibilityRole="button" disabled={!enabled}
        accessibilityState={{ disabled: !enabled, selected: state.scope?.type === 'all' ? category === 'all' : state.scope?.type === 'category' && state.scope.category === category }} testID={`quiz-category-${category}`}
        onPress={() => { if (enabled) startQuiz(category === 'all' ? { type: 'all' } : { type: 'category', category }); }} style={[styles.chip, (state.scope?.type === 'all' ? category === 'all' : state.scope?.type === 'category' && state.scope.category === category) && styles.selected]}><Text style={styles.text}>{t(category)}</Text></Pressable>)}</ScrollView>
      <StorageStatus />
      </>}
      {state.phase === 'selection' && <LearningAction title={t('viewMissions')} disabled={!enabled} onPress={() => navigation.navigate('Missions')} />}
      {target && state.phase !== 'complete' && <>
        <View key={imageToken} testID="quiz-photo" style={[styles.photo, { height: photoHeight }]}
          onLayout={event => { photoLayout.current = { token: imageToken, y: event.nativeEvent.layout.y, height: event.nativeEvent.layout.height }; updatePhotoVisibility(); }}>
          {!state.imageError && <Image key={imageToken} source={signImages[target.id]} resizeMode="contain" blurRadius={hidden ? 16 : 0} style={styles.image}
            accessibilityElementsHidden={hidden} importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'} accessibilityLabel={feedback ? t('photo', { name: target.nameKorean }) : t('quizPhoto')}
            onLoad={() => quizSession.photoReady(imageToken)} onError={() => quizSession.photoFailed(imageToken)} />}
          {hidden && !state.imageError && <View style={styles.mask}><Text style={styles.question}>?</Text></View>}
          {state.phase === 'loading' && !state.imageError && <View style={styles.loading}><ActivityIndicator color={colors.primaryText} /><Text style={common.body}>{t('quizLoading')}</Text></View>}
          {state.imageError && <Text style={common.body} accessibilityRole="alert">{t('quizPhotoError')}</Text>}
        </View>
        <Text style={common.heading} accessibilityRole="header">{t('quizPrompt')}</Text>
        <SignImageNotice sign={target} />
        {state.imageError && <LearningAction title={t('quizRetryPhoto')} disabled={!enabled} onPress={quizSession.retryPhoto} />}
        {state.phase === 'exposure' && <>
          <Text style={common.body}>{t('quizExposure', { seconds: (state.remaining / 1000).toFixed(1) })}</Text>
          <ExposureGauge remaining={state.remaining} paused={state.paused || !state.photoVisible} label={t('quizSpeed')} />
        </>}
        {state.phase === 'occluded' && <><Text style={common.body}>{t('quizHidden')}</Text><LearningAction title={t('quizReplay')} disabled={!answerable} onPress={quizSession.replay} testID="quiz-replay" /></>}
        <Text style={common.heading}>{t('position', { current: state.index + 1, total: state.questions.length })} · {t('quizResultCount', { correct: state.correct, total: state.questions.length })}{state.mode === 'speed' ? ` · ${t('quizScore', { score: state.score })}` : ''}</Text>
        {!countdown && question.options.map((id, index) => {
          const option = getSignById(id)!;
          const correct = feedback && id === target.id;
          const wrong = feedback && state.selected === id && !correct;
          return <Pressable key={id} accessibilityRole="button" disabled={!answerable} accessibilityState={{ disabled: !answerable }} onPress={() => { if (answerable) quizSession.answer(id); }} testID={`quiz-option-${index}`}
            style={[styles.option, correct && styles.correct, wrong && styles.wrong]}><Text style={styles.text}>{String.fromCharCode(65 + index)}. {option.nameKorean} · {option.summary[language]}{correct ? ` ✓ ${t('quizCorrect')}` : wrong ? ` ✕ ${t('quizWrong')}` : ''}</Text></Pressable>;
        })}
        {feedback && <View style={common.card}>
          <Text style={common.heading} accessibilityLiveRegion="polite">{t(state.selected === target.id ? 'quizCorrect' : 'quizWrong')}</Text>
          <Text style={common.body}>{t('quizCorrectAnswer', { answer: `${target.nameKorean} · ${target.summary[language]}` })}</Text>
          {state.mode === 'normal' && <Text style={common.body}>{target.description[language]}</Text>}
          <LearningAction title={t('listen')} disabled={!visible || state.paused} onPress={() => { if (visible && !state.paused) void audio.speak(target.nameKorean, target.id); }} />
          {showAudio && <><Text style={common.body} accessibilityLiveRegion="polite">{t(audio.state.phase === 'loading' ? 'audioLoading' : audio.state.phase === 'playing' ? 'audioPlaying' : audio.state.phase === 'tts' ? 'audioTts' : audio.state.phase === 'unavailable' ? 'audioUnavailable' : 'audioError')}</Text><LearningAction title={t('stop')} disabled={!visible} onPress={() => { void audio.stop().catch(() => {}); }} /></>}
          {state.mode === 'normal' && <LearningAction title={t(state.index + 1 === state.questions.length ? 'quizShowResults' : 'quizNextQuestion')} disabled={!enabled || state.paused}
            onPress={quizSession.next} testID="quiz-next" />}
        </View>}
        {state.paused && <View style={common.card}><Text style={common.heading}>{t('quizPaused')}</Text><Text style={common.body}>{t('quizResumeHint')}</Text></View>}
        <Text style={common.body}>{t('sourceLabel', { name: scopeName })} · {t(state.difficulty)}</Text>
        <StorageStatus />
        <LearningAction title={t('quizChooseAnother')} disabled={!enabled} onPress={() => { if (enabled) quizSession.reset(); }} testID="quiz-change-scope" />
        <LanguageButton />
      </>}
      {state.phase === 'complete' && <View style={common.card}>
        <Text style={common.title} accessibilityRole="header">{t('quizResult')}</Text>
        <Text style={common.heading}>{t('quizResultCount', { correct: state.correct, total: state.questions.length })}</Text>
        {state.mode === 'speed' && <Text style={common.heading}>{t('quizScore', { score: state.score })}</Text>}
        {missionLocked && <Text style={common.body}>{t('quizMissionLocked')}</Text>}
        <LearningAction title={t('quizAgain')} disabled={!enabled || !state.scope || !canStartQuiz(state.scope)} onPress={() => { if (enabled && state.scope) startQuiz(state.scope); }} />
        <LearningAction title={t('quizChooseAnother')} disabled={!enabled} onPress={() => { if (enabled) quizSession.reset(); }} />
        {state.correct < state.questions.length && <LearningAction title={t('openReview')} disabled={!enabled} onPress={() => navigation.navigate('Review')} />}
        {state.scope?.type === 'mission' && <LearningAction title={t('viewMissions')} disabled={!enabled} onPress={() => navigation.navigate('Missions')} />}
      </View>}
    </ScrollView>
    {countdown && target && <View style={styles.intro} accessibilityViewIsModal>
      <Image source={signImages[target.id]} blurRadius={16} resizeMode="cover" style={StyleSheet.absoluteFill} accessible={false} importantForAccessibility="no-hide-descendants" />
      <View style={styles.introShade} />
      <View style={styles.introText}><Text style={common.title} accessibilityRole="header">{t('quizStartNotice')}</Text><Text style={common.heading} accessibilityLiveRegion="polite">{t('quizCountdown', { seconds: Math.ceil(state.remaining / 1000) })}</Text>{state.paused && <Text style={common.body}>{t('quizPaused')}</Text>}<LanguageButton /></View>
    </View>}
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  modes: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, categories: { gap: 10 },
  chip: { minHeight: 48, padding: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 14, justifyContent: 'center' },
  selected: { borderColor: colors.primaryText, backgroundColor: colors.accentSurface }, text: { color: colors.text, fontSize: 16, lineHeight: 26 },
  photo: { height: 250, padding: 12, borderRadius: 20, overflow: 'hidden', backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' }, image: { width: '100%', height: '100%' },
  mask: { ...StyleSheet.absoluteFill, backgroundColor: '#0F172AF2', alignItems: 'center', justifyContent: 'center' }, question: { color: colors.surface, fontSize: 64, fontWeight: '800' },
  loading: { ...StyleSheet.absoluteFill, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', gap: 14 },
  option: { minHeight: 48, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  correct: { borderColor: '#166534', backgroundColor: '#DCFCE7' }, wrong: { borderColor: '#C72F3D', backgroundColor: '#FFE4E6' },
  intro: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' }, introShade: { ...StyleSheet.absoluteFill, backgroundColor: '#FFFFFFE8' },
  introText: { padding: 28, gap: 24, alignItems: 'center', maxWidth: 600 },
});
