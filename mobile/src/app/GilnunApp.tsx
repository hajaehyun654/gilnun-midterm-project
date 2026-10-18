import Ionicons from '@expo/vector-icons/Ionicons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppLifecycleProvider } from '../core/lifecycle/AppLifecycle';
import { BackActionsProvider } from '../core/navigation/BackActions';
import { colors } from '../core/ui/theme';
import { FeaturePlaceholder } from '../features/shared/FeaturePlaceholder';
import { ContentPreview } from '../features/study/ContentPreview';
import { RootTabParamList, TabName, tabDefinitions } from './routes';

const Tabs = createBottomTabNavigator<RootTabParamList>();

export default function GilnunApp() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AppLifecycleProvider>
        <BackActionsProvider>
          <NavigationContainer>
            <Tabs.Navigator initialRouteName="Study" backBehavior="initialRoute" screenOptions={({ route }) => ({
              headerShown: false,
              tabBarActiveTintColor: colors.primaryText,
              tabBarInactiveTintColor: colors.muted,
              tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
              tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
              tabBarIcon: ({ color, size }) => <Ionicons name={tabDefinitions[route.name].icon} size={size} color={color} accessible={false} />,
              tabBarButtonTestID: `tab-${route.name.toLowerCase()}`,
            })}>
              <Tabs.Screen name="Study" component={ContentPreview} options={{ title: tabDefinitions.Study.label, tabBarAccessibilityLabel: tabDefinitions.Study.label }} />
              {(Object.keys(tabDefinitions) as TabName[]).filter(name => name !== 'Study').map(name => (
                <Tabs.Screen key={name} name={name} component={FeaturePlaceholder} options={{ title: tabDefinitions[name].label, tabBarAccessibilityLabel: tabDefinitions[name].label }} />
              ))}
            </Tabs.Navigator>
          </NavigationContainer>
        </BackActionsProvider>
      </AppLifecycleProvider>
    </SafeAreaProvider>
  );
}
