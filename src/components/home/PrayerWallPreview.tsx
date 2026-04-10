import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Section } from '@components/common/Section';
import { PrayerCard } from '@components/common/PrayerCard';
import { usePrayer } from '@hooks/usePrayer';
import { fonts, spacing } from '@constants/theme';
import { useColors } from '@hooks/useColors';

export const PrayerWallPreview: React.FC = () => {
  const router = useRouter();
  const colors = useColors();
  const { requests, prayForRequest } = usePrayer();
  const styles = getStyles(colors);

  return (
    <Section
      title="Prayer Wall"
      onSeeAll={() => router.push('/(tabs)/prayer')}
      seeAllLabel="All requests →"
    >
      {requests.slice(0, 2).map((req) => (
        <PrayerCard
          key={req.id}
          request={req}
          onPray={prayForRequest}
          onExpand={() => router.push('/(tabs)/prayer')}
        />
      ))}
      <TouchableOpacity
        style={styles.postBtn}
        onPress={() => router.push('/(tabs)/prayer')}
        activeOpacity={0.8}
      >
        <Text style={styles.postBtnText}>+ Post a prayer request</Text>
      </TouchableOpacity>
    </Section>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  postBtn: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(200,168,75,0.3)',
    borderRadius: 12,
    borderStyle: 'dashed',
  },
  postBtnText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.gold,
    opacity: 0.8,
  },
});
