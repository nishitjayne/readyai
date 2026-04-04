import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors }     from '@/theme/colors';
import { typography } from '@/theme/typography';

interface ReadyLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: { textSize: 18, badgeSize: 11, px: 5, py: 1, radius: 5 },
  md: { textSize: 26, badgeSize: 14, px: 6, py: 2, radius: 7 },
  lg: { textSize: 34, badgeSize: 18, px: 7, py: 2, radius: 8 },
} as const;

export const ReadyLogo: React.FC<ReadyLogoProps> = ({ size = 'md' }) => {
  const s = SIZE_MAP[size];
  return (
    <View style={styles.row}>
      <Text
        style={[
          styles.readyText,
          { fontSize: s.textSize, fontFamily: typography.fonts.inter.bold },
        ]}
      >
        Ready
      </Text>
      <View
        style={[
          styles.aiBadge,
          {
            borderRadius: s.radius,
            paddingHorizontal: s.px,
            paddingVertical: s.py,
          },
        ]}
      >
        <Text
          style={[
            styles.aiText,
            { fontSize: s.badgeSize, fontFamily: typography.fonts.inter.semiBold },
          ]}
        >
          ai
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  readyText: {
    color: colors.primary,
    lineHeight: undefined,
  },
  aiBadge: {
    backgroundColor: '#000000',
    marginLeft: 3,
    marginBottom: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiText: {
    color: '#FFFFFF',
  },
});
