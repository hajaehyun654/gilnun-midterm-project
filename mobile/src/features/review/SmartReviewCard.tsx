import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePronunciation } from '../../core/audio/AudioLifecycle';
import { signImages } from '../../core/data/generated/assets';
import { getSignById } from '../../core/data/signCatalog';
import { useI18n } from '../../core/i18n/I18nProvider';
import { LanguageButton } from '../../core/i18n/LanguageControls';
import type { SignItem } from '../../core/model/SignItem';
import { StorageStatus, useLearning } from '../../core/progress/LearningBootstrap';
import { REVIEW_INTERVALS, type ReviewOutcome } from '../../core/progress/SmartReviewDomain';
import { colors } from '../../core/ui/theme';
import { SignImageNotice } from '../../core/ui/SignImageNotice';
import { LightModal } from '../../core/ui/LightModal';
import { LearningAction, learningStyles as common } from '../shared/LearningComponents';

function ReviewQuestion({ sign, enabled, days, answer }: { sign: SignItem; enabled: boolean; days: number; answer(outcome: ReviewOutcome): void }) {
  const { t, language } = useI18n();
  const [revealed, reveal] = useState(false);
  const [image, setImage] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const audio = usePronunciation(true, sign.id, language);
  const voiceStatus = audio.state.phase !== 'idle' && audio.state.source !== 'sfx';
  return <View style={common.card}>
    <Text style={common.heading}>{t('smartRecallPrompt')}</Text>
    {image !== 'error' && <View style={styles.photoFrame}>
      <Image key={attempt} source={signImages[sign.id]} resizeMode="contain" style={styles.photo}
        accessibilityLabel={t('smartImage')} onLoad={() => setImage('ready')} onError={() => setImage('error')} />
    </View>}
    {image === 'loading' && <Text style={common.body}>{t('photoLoading')}</Text>}
    <SignImageNotice sign={sign} />
    {image === 'error' && <>
      <Text style={common.body} accessibilityRole="alert">{t('quizPhotoError')}</Text>
      <LearningAction title={t('quizRetryPhoto')} disabled={!enabled} onPress={() => { setImage('loading'); setAttempt(value => value + 1); }} />
    </>}
    {!revealed && <LearningAction title={t('showMeaning')} disabled={!enabled || image !== 'ready'} onPress={() => reveal(true)} testID="smart-reveal" />}
    {revealed && <>
      <Text style={common.heading} accessibilityRole="header">{sign.nameKorean}</Text>
      <Text style={common.body}>{sign.pronunciationRoman}</Text>
      <Text style={common.heading}>{sign.summary[language]}</Text>
      <Text style={common.body}>{sign.description[language]}</Text>
      {sign.visitTips[language].map((tip, index) => <Text key={index} style={common.body}>• {tip}</Text>)}
      <LearningAction title={t('listen')} disabled={!enabled} onPress={() => { void audio.speak(sign.nameKorean, sign.id); }} />
      {voiceStatus && <>
        <Text style={common.body} accessibilityLiveRegion="polite">{t(audio.state.phase === 'loading' ? 'audioLoading' : audio.state.phase === 'playing' ? 'audioPlaying' : audio.state.phase === 'tts' ? 'audioTts' : audio.state.phase === 'unavailable' ? 'audioUnavailable' : 'audioError')}</Text>
        <LearningAction title={t('stop')} disabled={!enabled} onPress={() => { void audio.stop().catch(() => {}); }} />
      </>}
      <Text style={common.body}>{t('smartJudgeHint')}</Text>
      <Text style={common.body}>{t('smartScheduleHint', { days })}</Text>
      <LearningAction title={t('smartForgotten')} disabled={!enabled || image !== 'ready'} onPress={() => answer('forgotten')} testID="smart-forgotten" />
      <LearningAction title={t('smartRemembered')} disabled={!enabled || image !== 'ready'} onPress={() => answer('remembered')} testID="smart-remembered" />
    </>}
  </View>;
}

export function SmartReviewCard({ active }: { active: boolean }) {
  const { t, pickerOpen } = useI18n();
  const { store, snapshot, canAct } = useLearning();
  const [opened, setOpened] = useState(false);
  const summary = store.getSmartReview();
  const sign = summary.currentId ? getSignById(summary.currentId) : undefined;
  const visible = opened && active && !pickerOpen && !!summary.day;
  const enabled = active && !pickerOpen && canAct;
  const start = () => { if (enabled && store.startSmartReview()) setOpened(true); };
  return <View style={common.card}>
    <Text style={common.heading} accessibilityRole="header">{t('smartTitle')}</Text>
    <Text style={common.body}>{t('smartIntro')}</Text>
    <View style={styles.limits}>{([5, 10] as const).map(limit => <Pressable key={limit} accessibilityRole="radio"
      accessibilityState={{ checked: summary.limit === limit, disabled: !enabled || !!summary.day }} disabled={!enabled || !!summary.day}
      testID={`smart-limit-${limit}`} onPress={() => store.setSmartReviewLimit(limit)} style={[styles.limit, summary.limit === limit && styles.selected]}>
      <Text style={common.body}>{t('smartLimit', { count: limit })}</Text>
    </Pressable>)}</View>
    {!!summary.day && <Text style={common.body}>{t('smartLimitLocked')}</Text>}
    <Text style={common.heading} accessibilityLiveRegion="polite">{t('smartProgress', { done: summary.completed, total: summary.total })}</Text>
    {summary.complete ? <Text style={common.body}>{t('smartComplete')}</Text>
      : summary.total ? <Text style={common.body}>{t('smartPlanHint', { count: summary.total })}</Text>
      : <Text style={common.body}>{t('smartEmpty')}</Text>}
    {summary.total > 0 && <LearningAction title={t(summary.complete ? 'smartViewResults' : summary.day ? 'smartContinue' : 'smartStart')}
      disabled={!enabled} onPress={start} testID="smart-start" />}
    <LightModal visible={visible} animationType="slide" onRequestClose={() => setOpened(false)}>
      <SafeAreaView style={common.screen}>
        <ScrollView key={`${summary.today}:${summary.currentId ?? 'complete'}`} contentContainerStyle={common.content}>
          <LearningAction title={t('smartBack')} disabled={false} onPress={() => setOpened(false)} testID="smart-close" />
          <LanguageButton />
          <Text style={common.title} accessibilityRole="header">{t('smartTitle')}</Text>
          <Text style={common.body}>{summary.today} · {t('smartProgress', { done: summary.completed, total: summary.total })}</Text>
          <StorageStatus />
          {summary.complete ? <View style={common.card}>
            <Text style={common.heading} accessibilityRole="header">{t('smartComplete')}</Text>
            <Text style={common.body}>{t('smartRememberedCount', { count: summary.remembered })}</Text>
            <Text style={common.body}>{t('smartForgottenCount', { count: summary.forgotten })}</Text>
            <Text style={common.body}>{t(summary.forgotten ? 'smartTomorrow' : 'smartNextSchedule')}</Text>
            <LearningAction title={t('smartBack')} disabled={false} onPress={() => setOpened(false)} />
          </View> : visible && sign ? <>
            <Text style={common.body}>{t(summary.reason === 'practice' ? 'smartReasonPractice' : summary.reason === 'overdue' ? 'smartReasonOverdue' : 'smartReasonScheduled')}</Text>
            <ReviewQuestion key={`${summary.today}:${sign.id}`} sign={sign} enabled={enabled}
              days={REVIEW_INTERVALS[Math.min((snapshot.value.progress.smartReview?.cards[sign.id]?.stage ?? 0) + 1, 4)]}
              answer={outcome => { if (enabled) store.answerSmartReview(sign.id, outcome, summary.today); }} />
          </> : null}
        </ScrollView>
      </SafeAreaView>
    </LightModal>
  </View>;
}
const styles = StyleSheet.create({
  limits: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  limit: { minHeight: 48, padding: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 12, justifyContent: 'center' },
  selected: { borderColor: colors.primaryText, backgroundColor: colors.accentSurface },
  photoFrame: { alignSelf: 'stretch', aspectRatio: 4 / 5, borderRadius: 14, overflow: 'hidden', backgroundColor: colors.background },
  photo: { width: '100%', height: '100%' },
});
