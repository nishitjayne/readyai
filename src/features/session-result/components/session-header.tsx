import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform, Image} from 'react-native';
import { colors }     from '@/theme/colors';
import { spacing }    from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface SessionHeaderProps {
  questionText:   string;
  companyName:    string;
  companyLogoUrl: string;
  onClose:        () => void;
}

export const SessionHeader: React.FC<SessionHeaderProps> = ({
  questionText,
  companyName,
  companyLogoUrl,
  onClose,
}) => (
  <View style={styles.container}>
    {/* Close */}
    <Pressable
      style={({ pressed }) => [styles.closeBtn, pressed && { opacity: 0.65 }]}
      onPress={onClose}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Close"
    >
      <Text style={styles.closeIcon}>✕</Text>
    </Pressable>

    {/* Two overlapping avatars */}
    <View style={styles.avatarRow}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/160?img=3' }}
        style={styles.avatar}
        resizeMode="cover"
        
        accessibilityLabel="Interviewer avatar"
      />
      <Image
        source={{ uri: 'https://i.pravatar.cc/160?img=47' }}
        style={[styles.avatar, styles.avatarRight]}
        resizeMode="cover"
        
        accessibilityLabel="Candidate avatar"
      />
    </View>

    {/* Green question card */}
    <View style={styles.questionCard}>
      <Text style={styles.questionTxt} numberOfLines={3}>
        {questionText}
      </Text>
      <View style={styles.askedRow}>
        <Image
          source={{ uri: companyLogoUrl }}
          style={styles.askedLogo}
          resizeMode="contain"
          
        />
        <Text style={styles.askedTxt}>Asked by {companyName}</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 12,
    paddingBottom: 4,
    alignItems: 'center',
    backgroundColor: colors.background,
  },

  closeBtn: {
    position: 'absolute',
    top: 14,
    right: spacing.screenPadding,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  closeIcon: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: typography.fonts.inter.bold,
  },

  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: -38,
    alignSelf: 'center',
    zIndex: 10,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  avatarRight: {
    marginLeft: -22,
  },
  questionCard: {
    width: '100%',
    backgroundColor: colors.green,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 46, // extra space for avatars
    marginTop: 40,  // push down to allow overlap
    alignItems: 'center',
  },
  questionTxt: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  askedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  askedLogo: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  askedTxt: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 12,
    color: '#FFFFFF',
  },
});
