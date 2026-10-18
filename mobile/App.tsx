import GilnunApp from './src/app/GilnunApp';

export default function App() {
  if (__DEV__ && process.env.EXPO_PUBLIC_AUDIO_VALIDATION === '1') {
    const AudioValidationScreen = require('./validation/AudioValidationScreen').default;
    return <AudioValidationScreen />;
  }
  return <GilnunApp />;
}
