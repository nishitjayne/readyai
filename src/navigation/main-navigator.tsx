import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen }     from '@/features/home/screens/home-screen';
import { SettingsScreen } from '@/features/settings/screens/settings-screen';
import { colors }         from '@/theme/colors';
import { typography }     from '@/theme/typography';
import type { MainTabParamList } from '@/navigation/types';

const StorePlaceholder: React.FC = () => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>Store — coming soon</Text>
  </View>
);

const Tab = createBottomTabNavigator<MainTabParamList>();

// Simple SVG-free icon using Text — swap with @expo/vector-icons if desired
const HomeIcon: React.FC<{ color: string }> = ({ color }) => (
  <Text style={{ fontSize: 22, color }}>⌂</Text>
);
const SettingsIcon: React.FC<{ color: string }> = ({ color }) => (
  <Text style={{ fontSize: 20, color }}>◎</Text>
);
const StoreIcon: React.FC<{ color: string }> = ({ color }) => (
  <Text style={{ fontSize: 20, color }}>⊕</Text>
);

export const MainNavigator: React.FC = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textSecondary,
      tabBarLabelStyle: {
        fontFamily: typography.fonts.inter.semiBold,
        fontSize: 11,
        marginBottom: 4,
      },
      tabBarStyle: {
        borderTopWidth: 0.5,
        borderTopColor: colors.border,
        backgroundColor: colors.background,
        height: 60,
        paddingTop: 4,
      },
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ color }) => <HomeIcon color={color} />,
      }}
    />
    <Tab.Screen
      name="Settings"
      component={SettingsScreen}
      options={{
        tabBarLabel: 'Settings',
        tabBarIcon: ({ color }) => <SettingsIcon color={color} />,
      }}
    />
    <Tab.Screen
      name="Store"
      component={StorePlaceholder}
      options={{
        tabBarLabel: 'Store',
        tabBarIcon: ({ color }) => <StoreIcon color={color} />,
      }}
    />
  </Tab.Navigator>
);

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  placeholderText: {
    fontFamily: typography.fonts.inter.regular,
    color: colors.textSecondary,
    fontSize: 16,
  },
});
