import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors }     from '@/theme/colors';
import { spacing }    from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { RowVariant } from '@/features/settings/types';

interface MenuRowProps {
  icon:     string;
  label:    string;
  variant:  RowVariant;
  value?:   string;
  isFirst:  boolean;
  onPress:  () => void;
}

export const MenuRow: React.FC<MenuRowProps> = React.memo(({
  icon, label, variant, value, isFirst, onPress,
}) => {
  const isLogout = variant === 'logout';

  return (
    <>
      {!isFirst && <View style={styles.divider} />}
      <Pressable
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        {/* Icon */}
        <Text style={[styles.icon, isLogout && styles.iconRed]}>{icon}</Text>

        {/* Label */}
        <Text style={[styles.label, isLogout && styles.labelRed]} numberOfLines={1}>
          {label}
        </Text>

        {/* Right element */}
        {variant === 'value' && value !== undefined && (
          <Text style={styles.valueText} numberOfLines={1}>{value}</Text>
        )}
        {(variant === 'action' || variant === 'logout') && (
          <Text style={styles.chevron}>›</Text>
        )}
        {variant === 'badge' && (
          <View style={styles.greenBadge}>
            <Text style={styles.greenBadgeIcon}>↓</Text>
          </View>
        )}
      </Pressable>
    </>
  );
});

const styles = StyleSheet.create({
  divider: {
    height: 0.5,
    backgroundColor: colors.border,
    marginLeft: spacing.screenPadding + 26 + 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: spacing.screenPadding,
    backgroundColor: colors.background,
  },
  rowPressed: {
    backgroundColor: colors.surface,
  },
  icon: {
    fontSize: 18,
    color: colors.textSecondary,
    width: 26,
    textAlign: 'center',
    marginRight: 14,
    flexShrink: 0,
  },
  iconRed: {
    color: colors.error,
  },
  label: {
    flex: 1,
    fontFamily: typography.fonts.inter.regular,
    fontSize: 15,
    color: colors.text,
  },
  labelRed: {
    color: colors.error,
  },
  valueText: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 14,
    color: colors.textSecondary,
    maxWidth: 170,
    flexShrink: 1,
  },
  chevron: {
    fontSize: 22,
    color: colors.border,
    lineHeight: 22,
  },
  greenBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greenBadgeIcon: {
    fontSize: 14,
    color: colors.green,
    fontFamily: typography.fonts.inter.bold,
  },
});
