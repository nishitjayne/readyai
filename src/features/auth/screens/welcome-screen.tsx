import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Linking,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ReadyLogo }  from '@/components/ui/ready-logo';
import { colors }     from '@/theme/colors';
import { spacing }    from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { WelcomeScreenProps } from '@/navigation/types';

// ---------------------------------------------------------------------------
// Floating company bubble
// ---------------------------------------------------------------------------

interface BubbleProps {
  uri:   string;
  top?:  number;
  bottom?: number;
  left?:  number;
  right?: number;
}

const Bubble: React.FC<BubbleProps> = ({ uri, top, bottom, left, right }) => (
  <View style={[styles.bubble, { top, bottom, left, right }]}>
    <Image
      source={{ uri }}
      style={styles.bubbleImg}
      resizeMode="contain"
      
    />
  </View>
);

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const handleLetsGo  = useCallback(() => navigation.navigate('Login'),                               [navigation]);
  const handleTerms   = useCallback(() => { void Linking.openURL('https://grapevine.in/terms');   }, []);
  const handlePrivacy = useCallback(() => { void Linking.openURL('https://grapevine.in/privacy'); }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* ── Logo ── */}
      <View style={styles.logoRow}>
        <ReadyLogo size="md" />
      </View>

      {/* ── Illustration + bubbles ── */}
      <View style={styles.illustrationWrap}>
        {/*
          Replace with a local asset once illustrations are available:
            source={require('@/assets/images/character.png')}
          Using a remote placeholder so the screen renders correctly now.
        */}
        <Image
          source={{ uri: 'https://i.pravatar.cc/400?img=47' }}
          style={styles.character}
          resizeMode="cover"
          
          accessibilityLabel="Ready AI mascot"
        />

        {/* Amazon — bottom-left */}
        <Bubble uri="https://logo.clearbit.com/amazon.com"    bottom={50} left={16}  />
        {/* Google — top-right */}
        <Bubble uri="https://logo.clearbit.com/google.com"    top={20}    right={14} />
        {/* Microsoft — mid-right */}
        <Bubble uri="https://logo.clearbit.com/microsoft.com" top={70}    right={60} />
        {/* Zomato — bottom-right */}
        <Bubble uri="https://logo.clearbit.com/zomato.com"    bottom={16} right={10} />
      </View>

      {/* ── Heading ── */}
      <Text style={styles.heading}>
        {'Practice Top Interview\nQuestions '}
        <Text style={styles.headingOrange}>with AI</Text>
      </Text>

      {/* ── Spacer pushes button to bottom ── */}
      <View style={styles.spacer} />

      {/* ── CTA ── */}
      <Pressable
        style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
        onPress={handleLetsGo}
        accessibilityRole="button"
        accessibilityLabel="Let's go"
      >
        <Text style={styles.ctaCheck}>✓</Text>
        <Text style={styles.ctaText}>Let's go</Text>
      </Pressable>

      {/* ── Legal ── */}
      <View style={styles.legalRow}>
        <Text style={styles.legalBase}>By continuing, you acknowledge agreeing to our </Text>
        <Pressable onPress={handleTerms} accessibilityRole="link">
          <Text style={[styles.legalBase, styles.legalLink]}>terms of service</Text>
        </Pressable>
        <Text style={styles.legalBase}> and </Text>
        <Pressable onPress={handlePrivacy} accessibilityRole="link">
          <Text style={[styles.legalBase, styles.legalLink]}>privacy policy</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    paddingHorizontal: spacing.screenPadding,
  },

  // Logo
  logoRow: {
    marginTop: 16,
    marginBottom: 12,
  },

  // Illustration
  illustrationWrap: {
    width: '100%',
    height: 260,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  character: {
    width: 200,
    height: 240,
    borderRadius: 20,
  },
  bubble: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
      },
      android: { elevation: 4 },
    }),
  },
  bubbleImg: {
    width: 28,
    height: 28,
    borderRadius: 4,
  },

  // Heading
  heading: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 24,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 34,
    marginTop: 20,
  },
  headingOrange: {
    color: colors.primary,
  },

  spacer: { flex: 1 },

  // CTA button
  cta: {
    width: '100%',
    height: 54,
    borderRadius: 999,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  ctaPressed: { opacity: 0.87 },
  ctaCheck: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: typography.fonts.inter.bold,
    marginRight: 6,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: typography.fonts.inter.semiBold,
  },

  // Legal
  legalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingBottom: 8,
  },
  legalBase: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 11,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  legalLink: {
    textDecorationLine: 'underline',
  },
});
