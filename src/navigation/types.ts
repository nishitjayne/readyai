import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type AuthStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Settings: undefined;
  Store: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  SessionResult: { questionId: string };
};

export type SplashScreenProps   = NativeStackScreenProps<AuthStackParamList, 'Splash'>;
export type WelcomeScreenProps  = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;
export type LoginScreenProps    = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type HomeScreenProps     = BottomTabScreenProps<MainTabParamList, 'Home'>;
export type SettingsScreenProps = BottomTabScreenProps<MainTabParamList, 'Settings'>;
export type SessionResultScreenProps = NativeStackScreenProps<RootStackParamList, 'SessionResult'>;
