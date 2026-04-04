import React, { useCallback, useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CommonActions, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { PromoCard } from '@/features/settings/components/promo-card';
import { MenuRow }   from '@/features/settings/components/menu-row';
import { colors }    from '@/theme/colors';
import { typography } from '@/theme/typography';
import type { MenuRowConfig, User } from '@/features/settings/types';
import type { RootStackParamList }  from '@/navigation/types';

import rawUser from '@/mock-data/user.json';

const USER = rawUser as User;

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  const handleLogout = useCallback(() => {
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Auth' }] }),
    );
  }, [navigation]);

  const rows = useMemo<MenuRowConfig[]>(
    () => [
      { id: 'update',   icon: '⬇',  label: 'New update available',  variant: 'badge'                              },
      { id: 'phone',    icon: '📞', label: 'Phone number',           variant: 'value', value: USER.phone           },
      { id: 'learning', icon: '🕐', label: 'Learning since',         variant: 'value', value: USER.learningSince   },
      { id: 'chat',     icon: '💬', label: 'Chat with us',           variant: 'action'                             },
      { id: 'share',    icon: '↑',  label: 'Share the app',          variant: 'action'                             },
      { id: 'rate',     icon: '⭐', label: 'Rate the app',           variant: 'action'                             },
      { id: 'logout',   icon: '⏻',  label: 'Log out',                variant: 'logout'                             },
    ],
    [],
  );

  // Single handler for all rows — avoids N useCallback hooks
  const handleRow = useCallback((id: string) => () => {
    if (id === 'logout') { handleLogout(); return; }
    console.log(`[Settings] pressed: ${id}`);
  }, [handleLogout]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          hitSlop={10}
        >
          <Text style={styles.backIcon}>⟨</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Your Profile</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Promo card */}
        <PromoCard onPress={() => console.log('[Settings] promo pressed')} />

        {/* Menu rows */}
        <View style={styles.menuBlock}>
          {rows.map((row, i) => (
            <MenuRow
              key={row.id}
              icon={row.icon}
              label={row.label}
              variant={row.variant}
              value={row.value}
              isFirst={i === 0}
              onPress={handleRow(row.id)}
            />
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerTxt}>App version v2.14.2</Text>
          <Text style={styles.footerTxt}>
            Made with{' '}
            <Text style={styles.heart}>❤️</Text>
            {' '}from India
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
    position: 'relative',
  },
  backBtn: {
    position: 'absolute',
    left: 20,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 22,
    color: colors.textSecondary,
  },
  headerTitle: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 17,
    color: colors.text,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  menuBlock: {
    backgroundColor: colors.background,
    marginTop: 6,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 16,
  },
  footerTxt: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  heart: {
    color: '#E53935',
  },
});
