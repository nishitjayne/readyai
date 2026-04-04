import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthNavigator }       from '@/navigation/auth-navigator';
import { MainNavigator }       from '@/navigation/main-navigator';
import { SessionResultScreen } from '@/features/session-result/screens/session-result-screen';
import type { RootStackParamList } from '@/navigation/types';

const Root = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => (
  <NavigationContainer>
    <Root.Navigator screenOptions={{ headerShown: false }}>
      <Root.Screen name="Auth"          component={AuthNavigator}      />
      <Root.Screen name="Main"          component={MainNavigator}      />
      <Root.Screen
        name="SessionResult"
        component={SessionResultScreen}
        options={{ animation: 'slide_from_bottom' }}
      />
    </Root.Navigator>
  </NavigationContainer>
);
