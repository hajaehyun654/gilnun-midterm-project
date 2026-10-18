import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useMotionPreference } from '../../core/ui/useMotionPreference';
import { learningStyles } from '../shared/LearningComponents';

// The session clock grades/transitions; this UI-thread animation only draws it.
export function ExposureGauge({ remaining, paused, label }: { remaining: number; paused: boolean; label: string }) {
  const reduced = useMotionPreference();
  const fraction = useSharedValue(remaining / 1500);
  useEffect(() => {
    cancelAnimation(fraction);
    fraction.value = remaining / 1500;
    if (!paused && !reduced) fraction.value = withTiming(0, { duration: remaining, easing: Easing.linear });
  }, [remaining, paused, reduced, fraction]);
  useEffect(() => () => cancelAnimation(fraction), [fraction]);
  const fill = useAnimatedStyle(() => ({ width: `${fraction.value * 100}%` as `${number}%` }));
  return <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 1500, now: Math.round(remaining) }} style={learningStyles.track}>
    <Animated.View style={[learningStyles.fill, fill]} />
  </View>;
}
