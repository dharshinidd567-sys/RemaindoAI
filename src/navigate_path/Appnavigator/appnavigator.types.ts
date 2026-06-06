import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AppNavigatorParamList = {
  Splash: undefined;
  Onboarding1: undefined;
  Login: undefined;
  Dashboard: undefined;
};

export type SplashScreenProps = NativeStackScreenProps<AppNavigatorParamList, 'Splash'>;
export type OnboardingScreenProps = NativeStackScreenProps<AppNavigatorParamList, 'Onboarding1'>;
export type LoginScreenProps = NativeStackScreenProps<AppNavigatorParamList, 'Login'>;
