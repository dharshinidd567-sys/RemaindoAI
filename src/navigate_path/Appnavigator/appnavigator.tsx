/**
 * RemindAI — AppNavigator.jsx
 * Root navigation wiring for Splash → Onboarding → Login → App.
 *
 * Install dependencies:
 *   npx expo install @react-navigation/native @react-navigation/native-stack
 *   npx expo install react-native-screens react-native-safe-area-context
 *   npx expo install expo-linear-gradient
 */

import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackNavigationOptions } from '@react-navigation/native-stack';

import styles from './appnavigator.styles';
import type { AppNavigatorParamList } from './appnavigator.types';

import SplashScreen from '../../screens/auth/Splashscreen/Splashscreen';
import OnboardingScreen from '../../screens/auth/Onboardingscreen/onboardingscreen';
import LoginScreen from '../../screens/auth/Loginscreen/loginscreen';

// ── If you want each onboarding slide as its own named route,
//    duplicate the stack entries below (Onboarding1/2/3) and pass
//    a `slideIndex` prop. The example below uses the single-file
//    FlatList-based approach (one route, all 3 slides).

const Stack = createNativeStackNavigator<AppNavigatorParamList>();

const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: 'fade',          // iOS: 'slide_from_right' | 'fade' | 'fade_from_bottom'
  gestureEnabled: false,
};

export default function AppNavigator() {
  return (
    <View style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash" screenOptions={screenOptions}>

          {/* ── Auth Flow ──────────────────────────────── */}
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Onboarding1" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />

          {/* ── Main App (add your tab navigator here) ─── */}
          {/* <Stack.Screen name="Dashboard" component={MainTabNavigator} /> */}

        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}