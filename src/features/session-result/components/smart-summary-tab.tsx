import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors }     from '@/theme/colors';
import { spacing }    from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { SmartSummary } from '@/features/session-result/types';

interface Props { data: SmartSummary }

interface SectionProps {
  title: string;
  items: string[];
}

const BulletSection: React.FC<SectionProps> = React.memo(({ title, items }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {items.map((txt, i) => (
      <View key={i} style={styles.bulletRow}>
        <View style={styles.dot} />
        <Text style={styles.bulletTxt}>{txt}</Text>
      </View>
    ))}
  </View>
));

export const SmartSummaryTab: React.FC<Props> = ({ data }) => (
  <ScrollView
    style={styles.scroll}
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}
  >
    <BulletSection title="What worked well"  items={data.whatWorkedWell}   />
    <BulletSection title="Overall takeaways" items={data.overallTakeaways} />
  </ScrollView>
);

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 16,
    color: colors.text,
    marginBottom: 14,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.primary,
    marginTop: 6,
    marginRight: 10,
    flexShrink: 0,
  },
  bulletTxt: {
    flex: 1,
    fontFamily: typography.fonts.inter.regular,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 21,
  },
});
