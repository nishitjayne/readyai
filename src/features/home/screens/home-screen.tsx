import React, { useCallback, useMemo, useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { QuestionCard }        from '@/features/home/components/question-card';
import { QuestionPopover }     from '@/features/home/components/question-popover';
import { ReadyLogo }           from '@/components/ui/ready-logo';
import { colors }              from '@/theme/colors';
import { spacing }             from '@/theme/spacing';
import { typography }          from '@/theme/typography';
import type { Company, CompanyMap, Question } from '@/features/home/types';
import type { RootStackParamList }            from '@/navigation/types';

import rawQuestions from '@/mock-data/questions.json';
import rawCompanies from '@/mock-data/companies.json';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

type HomeNav = NativeStackNavigationProp<RootStackParamList>;

const QUESTIONS = rawQuestions as Question[];
const COMPANIES = rawCompanies as Company[];

const PRACTICE_TITLE = 'Practicing Top 50 Questions for\nBig Tech Companies';

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNav>();

  const [expanded,  setExpanded]  = useState(true);
  const [selected,  setSelected]  = useState<Question | null>(null);

  // O(1) company lookup — only rebuilt if COMPANIES reference changes (never)
  const companyMap = useMemo<CompanyMap>(
    () => COMPANIES.reduce<CompanyMap>((m, c) => { m[c.id] = c; return m; }, {}),
    [],
  );

  const _cm = companyMap; // available for future logo overrides

  const toggleExpand = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((v) => !v);
  }, []);

  const onCardPress = useCallback((q: Question) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelected((prev) => prev?.id === q.id ? null : q); // Toggle popover
  }, []);

  const onFeedback = useCallback((questionId: string) => {
    navigation.navigate('SessionResult', { questionId });
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <ReadyLogo size="md" />
        <View style={styles.headerRight}>
          <View style={styles.notifBadge}>
            <Text style={styles.notifNum}>8</Text>
            {/* Small yellow bolt icon next to the number as per mock */}
            <Text style={styles.notifBolt}>⚡</Text>
          </View>
          <Pressable
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Open menu"
            onPress={() => { /* TODO: drawer */ }}
            style={styles.hamburger}
          >
            <View style={styles.hLine} />
            <View style={styles.hLine} />
            <View style={styles.hLine} />
          </Pressable>
        </View>
      </View>

      {/* ── Practice set card ── */}
      <Pressable
        style={styles.practiceCard}
        onPress={toggleExpand}
        accessibilityRole="button"
        accessibilityLabel="Practice set — tap to expand or collapse"
      >
        <View style={styles.bulbCircle}>
          <Text style={{ fontSize: 16 }}>💡</Text>
        </View>
        {expanded && (
          <Text style={styles.practiceTitle} numberOfLines={2}>
            {PRACTICE_TITLE}
          </Text>
        )}
        <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
      </Pressable>

      {/* ── Question Path View ── */}
      <ScrollView
        contentContainerStyle={styles.scrollPad}
        showsVerticalScrollIndicator={false}
      >
        {QUESTIONS.map((question, index) => {
          const isSelected = selected?.id === question.id;
          return (
            <View key={question.id}>
              <QuestionCard
                question={question}
                index={index}
                onPress={onCardPress}
              />
              {isSelected && (
                <QuestionPopover
                  question={question}
                  onFeedbackPress={onFeedback}
                />
              )}
            </View>
          );
        })}
      </ScrollView>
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
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notifBadge: {
    paddingHorizontal: 8,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  notifNum: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 14,
    color: '#FFFFFF',
  },
  notifBolt: {
    fontSize: 12,
    marginLeft: 2,
    color: '#F5C518',
  },
  hamburger: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,
  },
  hLine: {
    width: 22,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: colors.text,
    marginVertical: 2,
  },

  // Practice card
  practiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E7',
    borderRadius: 16,
    marginHorizontal: spacing.screenPadding,
    marginBottom: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#FDE047',
    ...Platform.select({
      ios: {
        shadowColor: '#FEF08A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.8,
        shadowRadius: 8,
      },
      android: { elevation: 2 },
    }),
  },
  bulbCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FDE047',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    flexShrink: 0,
  },
  practiceTitle: {
    flex: 1,
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
    marginRight: 6,
  },
  chevron: {
    fontSize: 11,
    color: colors.textSecondary,
    flexShrink: 0,
  },

  scrollPad: {
    paddingTop: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
});
