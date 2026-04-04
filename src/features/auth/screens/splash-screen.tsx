import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { ReadyLogo } from '@/components/ui/ready-logo';
import { colors }    from '@/theme/colors';
import type { SplashScreenProps } from '@/navigation/types';

export const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <ReadyLogo size="lg" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
