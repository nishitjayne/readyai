import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform, Image} from 'react-native';
import { spacing }    from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface PromoCardProps {
  onPress: () => void;
}

export const PromoCard: React.FC<PromoCardProps> = ({ onPress }) => (
  <View style={styles.card}>
    {/* Text column */}
    <View style={styles.textCol}>
      <Text style={styles.trialFor}>3 days free trial for</Text>
      <Text style={styles.price}>₹1</Text>
      <Text style={styles.then}>Then ₹299/month</Text>

      <Pressable
        style={({ pressed }) => [styles.ctaBtn, pressed && { opacity: 0.88 }]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Start 3 days free trial"
      >
        <Text style={styles.ctaTxt}>START 3 DAYS TRIAL @ ₹1</Text>
      </Pressable>
    </View>

    {/* Character — right side, absolute */}
    <Image
      source={{ uri: 'https://i.pravatar.cc/200?img=47' }}
      style={styles.character}
      resizeMode="cover"
      
      accessibilityLabel="Promo character"
    />
  </View>
);

const CARD_BG = '#1A1A2E';
const GOLD    = '#F5C518';

const styles = StyleSheet.create({
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 16,
    marginHorizontal: spacing.screenPadding,
    marginVertical: 16,
    padding: 16,
    minHeight: 144,
    overflow: 'hidden',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 10,
      },
      android: { elevation: 6 },
    }),
  },
  textCol: {
    marginRight: 100,
  },
  trialFor: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 13,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  price: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 34,
    color: '#FFFFFF',
    lineHeight: 40,
  },
  then: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 14,
  },
  ctaBtn: {
    backgroundColor: GOLD,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaTxt: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 13,
    color: CARD_BG,
    letterSpacing: 0.2,
  },
  character: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 95,
    height: 128,
  },
});
