import { StyleSheet, Text } from 'react-native';
import type { SignItem } from '../model/SignItem';
import { useI18n } from '../i18n/I18nProvider';
import { colors } from './theme';

/** A generic notice also works during quizzes without revealing the answer. */
export function SignImageNotice({ sign }: { sign: SignItem }) {
  const { t } = useI18n();
  if (sign.imageKind !== 'synthetic-sign') return null;
  return <Text style={styles.notice}>{t('syntheticSignNotice')}</Text>;
}

const styles = StyleSheet.create({ notice: { color: colors.muted, fontSize: 12, textAlign: 'center', paddingHorizontal: 12, paddingVertical: 4 } });
