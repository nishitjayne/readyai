import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list';
import { colors }     from '@/theme/colors';
import { spacing }    from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { KeyMoment } from '@/features/session-result/types';

interface Props {
  keyMoments:           KeyMoment[];
  audioDurationSeconds: number;
}

const fmt = (s: number): string => {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
};

// ── Mock audio player ──────────────────────────────────────────────────────

const AudioPlayer: React.FC<{ duration: string }> = React.memo(({ duration }) => (
  <View style={styles.player}>
    {/* Play button */}
    <View style={styles.playBtn}>
      {/* Triangle via border trick */}
      <View style={styles.triangle} />
    </View>
    {/* Track */}
    <View style={styles.trackWrap}>
      <View style={styles.trackBg}>
        <View style={styles.trackFill} />
      </View>
    </View>
    <Text style={styles.duration}>{duration}</Text>
  </View>
));

// ── Moment row ─────────────────────────────────────────────────────────────

interface MomentRowProps {
  item:   KeyMoment;
  isLast: boolean;
}

const MomentRow: React.FC<MomentRowProps> = React.memo(({ item, isLast }) => (
  <View style={[styles.momentRow, !isLast && styles.momentDivider]}>
    <Text style={styles.timestamp}>{item.timestamp}</Text>
    <Text style={styles.momentDesc}>{item.description}</Text>
  </View>
));

// ── Main component ─────────────────────────────────────────────────────────

export const KeyMomentsTab: React.FC<Props> = ({ keyMoments, audioDurationSeconds }) => {
  const durationStr = fmt(audioDurationSeconds);

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<KeyMoment>) => (
      <MomentRow item={item} isLast={index === keyMoments.length - 1} />
    ),
    [keyMoments.length],
  );

  const keyExtractor = useCallback((item: KeyMoment) => item.timestamp, []);

  const Header = useCallback(
    () => <AudioPlayer duration={durationStr} />,
    [durationStr],
  );

  return (
    <FlashList
      data={keyMoments}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      estimatedItemSize={62}
      ListHeaderComponent={Header}
      contentContainerStyle={styles.listPad}
      showsVerticalScrollIndicator={false}
    />
  );
};

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  listPad: {
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 16,
    paddingBottom: 40,
  },

  // Player
  player: {
    height: 56,
    backgroundColor: colors.surface,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  playBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  triangle: {
    width: 0,
    height: 0,
    borderTopWidth: 7,
    borderBottomWidth: 7,
    borderLeftWidth: 12,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#FFFFFF',
    marginLeft: 3,
  },
  trackWrap: {
    flex: 1,
    marginRight: 10,
  },
  trackBg: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  trackFill: {
    width: '0%',
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  duration: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 12,
    color: colors.textSecondary,
    minWidth: 38,
    textAlign: 'right',
  },

  // Moment rows
  momentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
  },
  momentDivider: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.border,
  },
  timestamp: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 13,
    color: colors.primary,
    minWidth: 44,
    marginRight: 12,
    flexShrink: 0,
  },
  momentDesc: {
    flex: 1,
    fontFamily: typography.fonts.inter.regular,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },
});
