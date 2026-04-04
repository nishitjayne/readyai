import React, { useCallback } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { colors }     from '@/theme/colors';
import { typography } from '@/theme/typography';

export type TabIndex = 0 | 1;

const TAB_LABELS: [string, string] = ['Smart summary', 'Key moments'];

interface AnimatedTabBarProps {
  activeIndex: TabIndex;
  tabProgress: SharedValue<number>;
  onTabPress:  (i: TabIndex) => void;
}

export const AnimatedTabBar: React.FC<AnimatedTabBarProps> = ({
  activeIndex,
  tabProgress,
  onTabPress,
}) => {
  const { width } = useWindowDimensions();
  // Pill width is screen padded minus tab container padding
  const containerPad = 4;
  const paddingSides = 16 * 2;
  const tabWidth = (width - paddingSides - containerPad * 2) / 2;

  const indicatorStyle = useAnimatedStyle(() => {
    'worklet';
    return {
      transform: [
        {
          translateX: withTiming(tabProgress.value * tabWidth, {
            duration: 220,
            easing: Easing.out(Easing.cubic),
          }),
        },
      ],
    };
  });

  const handlePress0 = useCallback(() => onTabPress(0), [onTabPress]);
  const handlePress1 = useCallback(() => onTabPress(1), [onTabPress]);

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        {/* Animated pill indicator */}
        <Animated.View style={[styles.indicator, { width: tabWidth }, indicatorStyle]} />

        <Pressable
          style={styles.tab}
          onPress={handlePress0}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeIndex === 0 }}
        >
          <Text style={[styles.tabLabel, activeIndex === 0 && styles.tabLabelActive]}>
            {TAB_LABELS[0]}
          </Text>
        </Pressable>

        <Pressable
          style={styles.tab}
          onPress={handlePress1}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeIndex === 1 }}
        >
          <Text style={[styles.tabLabel, activeIndex === 1 && styles.tabLabelActive]}>
            {TAB_LABELS[1]}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  container: {
    flexDirection: 'row',
    position: 'relative',
    backgroundColor: '#F3F4F6',
    borderRadius: 999,
    padding: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    zIndex: 3,
  },
  tabLabel: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 13,
    color: '#6B7280',
  },
  tabLabelActive: {
    color: '#111827',
  },
  indicator: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    left: 4,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
