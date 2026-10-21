import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../ui/theme';

/** Three columns give enlarged translated labels room without hiding tabs or shrinking text. */
export function LargeTextTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.bar}>
    <View style={styles.rows}>{state.routes.map((route, index) => {
      const options = descriptors[route.key].options;
      const focused = state.index === index;
      const color = focused ? colors.primaryText : colors.muted;
      const label = options.title ?? route.name;
      return <Pressable key={route.key} accessibilityRole="tab" accessibilityState={{ selected: focused }}
        accessibilityLabel={options.tabBarAccessibilityLabel ?? label} testID={options.tabBarButtonTestID}
        onPress={() => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        }}
        onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })} style={styles.tab}>
        {options.tabBarIcon?.({ focused, color, size: 24 })}
        <Text accessible={false} style={[styles.label, { color }]}>{label}</Text>
      </Pressable>;
    })}</View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  bar: { backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
  rows: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingVertical: 4 },
  tab: { width: '33.333%', minHeight: 64, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, paddingVertical: 8, gap: 4 },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '600', textAlign: 'center', flexShrink: 1 },
});
