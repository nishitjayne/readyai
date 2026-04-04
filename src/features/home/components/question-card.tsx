import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform, Image } from 'react-native';
import { colors }     from '@/theme/colors';
import { typography } from '@/theme/typography';
import type { Question } from '@/features/home/types';

interface QuestionCardProps {
  question: Question;
  index: number;
  onPress: (q: Question) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = React.memo(({ question, index, onPress }) => {
  const isFirst = question.questionNumber === 1;
  // Mock locked state (e.g. anything > 2 is locked)
  const isLocked = question.questionNumber > 2;
  
  // Sine wave offset for the whole row
  const offset = Math.sin(index * 0.7) * 70;
  
  // Which side should the pill be on?
  // Let's alternate every 2 items to match the "PhonePe/Amazon on left, PhonePe/Google on right" vibe.
  const pillOnLeft = Math.cos(index * 0.7) > 0;

  const renderPill = () => (
    <View style={[styles.pill, pillOnLeft ? styles.pillMarginLeft : styles.pillMarginRight]}>
      <Image
        source={{ uri: question.companyLogoUrl }}
        style={[styles.logo, isLocked && styles.logoLocked]}
        resizeMode="contain"
      />
      <Text style={styles.companyName} numberOfLines={1}>
        {question.companyName}
      </Text>
      {isLocked && <Text style={styles.lockIcon}>🔒</Text>}
    </View>
  );

  return (
    <View style={styles.outerContainer}>
      {/* Optional dashed line linking to next (simulated visually) */}
      {!isFirst && <View style={styles.dashLineTop} />}
      
      <Pressable
        style={[styles.nodeRow, { transform: [{ translateX: offset }] }]}
        onPress={() => onPress(question)}
      >
        {pillOnLeft && renderPill()}
        
        {/* The Circle */}
        <View style={styles.circleContainer}>
          <View style={[
            styles.badge, 
            isFirst ? styles.badgeGreen : isLocked ? styles.badgeGray : styles.badgeYellow
          ]}>
            <Text style={styles.badgeNum}>{question.questionNumber}</Text>
          </View>
          {isFirst && (
            <View style={styles.startBubble}>
              <Text style={styles.startLabel}>START</Text>
            </View>
          )}
        </View>

        {!pillOnLeft && renderPill()}
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  outerContainer: {
    alignItems: 'center',
    marginVertical: 12,
    position: 'relative',
  },
  dashLineTop: {
    position: 'absolute',
    top: -30,
    width: 2,
    height: 44,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  pillMarginLeft: { marginRight: -12, zIndex: 2 },
  pillMarginRight: { marginLeft: -12, zIndex: 2 },
  logo: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
  },
  logoLocked: {
    opacity: 0.5,
    tintColor: 'gray',
  },
  companyName: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 13,
    color: colors.text,
  },
  lockIcon: {
    fontSize: 12,
    marginLeft: 6,
  },
  circleContainer: {
    position: 'relative',
    zIndex: 1,
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6 },
      android: { elevation: 4 },
    }),
  },
  badgeGreen: { backgroundColor: colors.green },
  badgeYellow: { backgroundColor: '#F5C518' },
  badgeGray: { backgroundColor: '#E5E7EB', borderColor: '#F3F4F6' },
  badgeNum: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 24,
    color: '#FFFFFF',
  },
  startBubble: {
    position: 'absolute',
    top: -12,
    right: -20,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4 },
      android: { elevation: 3 },
    }),
  },
  startLabel: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 10,
    color: colors.green,
    letterSpacing: 1,
  },
});
