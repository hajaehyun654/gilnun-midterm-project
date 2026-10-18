import { createContext, PropsWithChildren, useCallback, useContext, useRef } from 'react';
import { BackHandler, ToastAndroid } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { RootTabParamList, TabName } from '../../app/routes';
import { useI18n } from '../i18n/I18nProvider';

type CloseOverlay = () => void;
type BackActions = {
  registerOverlay: (close: CloseOverlay) => () => void;
  closeTopOverlay: () => boolean;
};

const BackContext = createContext<BackActions | null>(null);

export function BackActionsProvider({ children }: PropsWithChildren) {
  const overlays = useRef(new Map<symbol, CloseOverlay>());
  const registerOverlay = useCallback((close: CloseOverlay) => {
    const key = Symbol('overlay');
    overlays.current.set(key, close);
    return () => { overlays.current.delete(key); };
  }, []);
  const closeTopOverlay = useCallback(() => {
    const top = [...overlays.current.entries()].at(-1);
    if (!top) return false;
    overlays.current.delete(top[0]);
    top[1]();
    return true;
  }, []);
  return <BackContext.Provider value={{ registerOverlay, closeTopOverlay }}>{children}</BackContext.Provider>;
}

// Native Modal components also need onRequestClose wired to their close action.
export function useBackActions() {
  const context = useContext(BackContext);
  if (!context) throw new Error('BackActionsProvider is missing');
  return context;
}

export function useAndroidBack(route: TabName, navigation: BottomTabNavigationProp<RootTabParamList>) {
  const { t } = useI18n();
  const { closeTopOverlay } = useBackActions();
  const lastBack = useRef<number | null>(null);
  useFocusEffect(useCallback(() => {
    lastBack.current = null;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (closeTopOverlay()) return true;
      if (route !== 'Study') {
        navigation.navigate('Study');
        return true;
      }
      const now = Date.now();
      if (lastBack.current !== null && now - lastBack.current < 2000) BackHandler.exitApp();
      else {
        lastBack.current = now;
        ToastAndroid.show(t('exit'), ToastAndroid.SHORT);
      }
      return true;
    });
    return () => subscription.remove();
  }, [route, navigation, closeTopOverlay, t]));
}
