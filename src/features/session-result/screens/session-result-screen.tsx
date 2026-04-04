import React, { useCallback, useState } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import { SessionHeader }   from '@/features/session-result/components/session-header';
import { AnimatedTabBar, type TabIndex } from '@/features/session-result/components/animated-tab-bar';
import { SmartSummaryTab } from '@/features/session-result/components/smart-summary-tab';
import { KeyMomentsTab }   from '@/features/session-result/components/key-moments-tab';
import { colors }          from '@/theme/colors';
import type { SessionResult }            from '@/features/session-result/types';
import type { SessionResultScreenProps } from '@/navigation/types';

import rawResult from '@/mock-data/session-result.json';

const SESSION = rawResult as SessionResult;

export const SessionResultScreen: React.FC<SessionResultScreenProps> = ({
  navigation,
  route,
}) => {
  // In production: filter array by route.params.questionId
  // Single mock entry — used regardless of questionId for now
  const result: SessionResult = SESSION.questionId === route.params.questionId
    ? SESSION
    : SESSION;

  const [activeTab, setActiveTab] = useState<TabIndex>(0);
  const tabProgress = useSharedValue<number>(0);

  const onTabPress = useCallback((i: TabIndex) => {
    setActiveTab(i);
    tabProgress.value = i;
  }, [tabProgress]);

  const onClose = useCallback(() => navigation.goBack(), [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <SessionHeader
          questionText={result.questionText}
          companyName={result.companyName}
          companyLogoUrl={result.companyLogoUrl}
          onClose={onClose}
        />

        <AnimatedTabBar
          activeIndex={activeTab}
          tabProgress={tabProgress}
          onTabPress={onTabPress}
        />

        <View style={styles.content}>
          {activeTab === 0
            ? <SmartSummaryTab data={result.smartSummary} />
            : (
              <KeyMomentsTab
                keyMoments={result.keyMoments}
                audioDurationSeconds={result.audioDurationSeconds}
              />
            )
          }
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
});
