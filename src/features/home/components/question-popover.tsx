import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform } from 'react-native';
import { colors }     from '@/theme/colors';
import { typography } from '@/theme/typography';
import type { Question } from '@/features/home/types';

interface QuestionPopoverProps {
  question: Question | null;
  onFeedbackPress: (questionId: string) => void;
}

export const QuestionPopover: React.FC<QuestionPopoverProps> = ({
  question,
  onFeedbackPress,
}) => {
  if (!question) return null;

  return (
    <View style={styles.container}>
      {/* Small triangle pointer simulating a speech bubble */}
      <View style={styles.pointer} />
      
      <View style={styles.card}>
        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerIcon}>💡</Text>
          <Text style={styles.bannerTxt} numberOfLines={1}>{question.text}</Text>
        </View>

        <View style={styles.content}>
          {/* Asked by text */}
          <Text style={styles.askedTxt}>Asked by {question.companyName}</Text>

          {/* Action buttons */}
          <View style={styles.rowBtn}>
            <Pressable
              style={({ pressed }) => [styles.feedbackBtn, pressed && { opacity: 0.8 }]}
              onPress={() => onFeedbackPress(question.id)}
            >
              <Text style={styles.feedbackTxt}>FEEDBACK</Text>
            </Pressable>

            <Pressable style={styles.listenBtn}>
              <Text style={styles.listenTxt}>AI VS AI (LISTEN)</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 24,
    alignItems: 'center',
    position: 'relative',
    zIndex: 10,
  },
  pointer: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#FFF8E7',
    marginBottom: -1,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 8 },
      android: { elevation: 5 },
    }),
  },
  banner: {
    backgroundColor: '#FFF8E7',
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  bannerTxt: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 13,
    color: '#D97706',
    flex: 1,
  },
  content: {
    padding: 16,
    alignItems: 'center',
  },
  askedTxt: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 14,
    color: colors.text,
    marginBottom: 16,
  },
  rowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  feedbackBtn: {
    backgroundColor: colors.green,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
    marginRight: 10,
  },
  feedbackTxt: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 12,
    color: '#FFFFFF',
  },
  listenBtn: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
  },
  listenTxt: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
