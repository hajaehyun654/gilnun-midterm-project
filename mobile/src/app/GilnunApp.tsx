import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Ionicons from '@expo/vector-icons/Ionicons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppLifecycleProvider } from '../core/lifecycle/AppLifecycle';
import { BackActionsProvider } from '../core/navigation/BackActions';
import { colors } from '../core/ui/theme';
import { FeaturePlaceholder } from '../features/shared/FeaturePlaceholder';
import { StudyScreen } from '../features/study/StudyScreen';
import { RootTabParamList, TabName, tabDefinitions } from './routes';
import { I18nProvider, useI18n } from '../core/i18n/I18nProvider';
import { LanguageDialog } from '../core/i18n/LanguageControls';
import { AudioLifecycle } from '../core/audio/AudioLifecycle';
import { LearningBootstrap } from '../core/progress/LearningBootstrap';

const Tabs = createBottomTabNavigator<RootTabParamList>();

export default function GilnunApp() {
  return <GestureHandlerRootView style={{ flex: 1 }}><SafeAreaProvider><LearningBootstrap><I18nProvider><GilnunNavigation /></I18nProvider></LearningBootstrap></SafeAreaProvider></GestureHandlerRootView>;
}

function GilnunNavigation() {
  const { t } = useI18n();
  return (
    <>
      <StatusBar style="dark" />
      <AudioLifecycle />
      <LanguageDialog />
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
              <Tabs.Screen name="Study" component={StudyScreen} options={{ title: t(tabDefinitions.Study.label), tabBarAccessibilityLabel: t(tabDefinitions.Study.label) }} />
              {(Object.keys(tabDefinitions) as TabName[]).filter(name => name !== 'Study').map(name => (
                <Tabs.Screen key={name} name={name} component={FeaturePlaceholder} options={{ title: t(tabDefinitions[name].label), tabBarAccessibilityLabel: t(tabDefinitions[name].label) }} />
              ))}
            </Tabs.Navigator>
          </NavigationContainer>
        </BackActionsProvider>
      </AppLifecycleProvider>
    </>
  );
}
