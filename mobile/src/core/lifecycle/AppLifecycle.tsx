import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useIsFocused } from '@react-navigation/native';

const LifecycleContext = createContext<AppStateStatus>('active');

export function AppLifecycleProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<AppStateStatus>(AppState.currentState ?? 'unknown');
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (__DEV__) console.info('[Gilnun lifecycle]', nextState);
      setState(nextState);
    });
    return () => subscription.remove();
  }, []);
  return <LifecycleContext.Provider value={state}>{children}</LifecycleContext.Provider>;
}

// Feature timers/audio can use this flag to pause on tab blur or background.
export function useScreenActivity(screenName: string) {
  const focused = useIsFocused();
  const state = useContext(LifecycleContext);
  const active = focused && state === 'active';
  useEffect(() => {
    if (__DEV__) console.info('[Gilnun screen]', screenName, active ? 'active' : 'paused');
  }, [screenName, active]);
  return active;
}
