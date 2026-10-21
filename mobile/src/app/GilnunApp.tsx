import { PokedexScreen } from '../features/pokedex/PokedexScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Ionicons from '@expo/vector-icons/Ionicons';
import { NavigationContainer } from '@react-navigation/native';
import { BottomTabBar, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, useWindowDimensions } from 'react-native';
import { AppLifecycleProvider } from '../core/lifecycle/AppLifecycle';
import { BackActionsProvider } from '../core/navigation/BackActions';
import { colors } from '../core/ui/theme';
import { tabBarHeight } from '../core/ui/navigationLayout';
import { LargeTextTabBar } from '../core/navigation/LargeTextTabBar';
import { QuizScreen } from '../features/quiz/QuizScreen';
import { MissionsScreen } from '../features/missions/MissionsScreen';
import { ReviewScreen } from '../features/review/ReviewScreen';
import { StudyScreen } from '../features/study/StudyScreen';
import { RootTabParamList, tabDefinitions } from './routes';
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
  const { fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return (
    <>
      <StatusBar style="dark" />
      <AudioLifecycle />
      <LanguageDialog />
      <AppLifecycleProvider>
        <BackActionsProvider>
          <NavigationContainer>
            <Tabs.Navigator initialRouteName="Study" backBehavior="initialRoute" tabBar={props => fontScale > 1.3 ? <LargeTextTabBar {...props} /> : <BottomTabBar {...props} />} screenOptions={({ route }) => ({
              headerShown: false,
              tabBarActiveTintColor: colors.primaryText,
              tabBarInactiveTintColor: colors.muted,
              tabBarStyle: { height: tabBarHeight(fontScale, insets.bottom), backgroundColor: colors.surface, borderTopColor: colors.border },
              tabBarLabel: ({ color, children }) => <Text accessible={false} style={{ color, fontSize: 12, lineHeight: 16, fontWeight: '600', textAlign: 'center', width: '100%', paddingHorizontal: 2 }}>{children}</Text>,
              tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
              tabBarIcon: ({ color, size }) => <Ionicons name={tabDefinitions[route.name].icon} size={size} color={color} accessible={false} />,
              tabBarButtonTestID: `tab-${route.name.toLowerCase()}`,
            })}>
              <Tabs.Screen name="Study" component={StudyScreen} options={{ title: t(tabDefinitions.Study.label), tabBarAccessibilityLabel: t(tabDefinitions.Study.label) }} />
              <Tabs.Screen name="Missions" component={MissionsScreen} options={{ title: t('missions'), tabBarAccessibilityLabel: t('missions') }} />
              <Tabs.Screen name="Pokedex" component={PokedexScreen} options={{ title: t('pokedex'), tabBarAccessibilityLabel: t('pokedex') }} />
              <Tabs.Screen name="Quiz" component={QuizScreen} options={{ title: t('quiz'), tabBarAccessibilityLabel: t('quiz') }} />
              <Tabs.Screen name="Review" component={ReviewScreen} options={{ title: t('review'), tabBarAccessibilityLabel: t('review') }} />
            </Tabs.Navigator>
          </NavigationContainer>
        </BackActionsProvider>
      </AppLifecycleProvider>
    </>
  );
}
