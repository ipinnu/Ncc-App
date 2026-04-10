import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { fonts, spacing, radius } from '@constants/theme';
import { useColors } from '@hooks/useColors';
import { ScriptureText } from '@components/common/ScriptureText';
import { getGreeting } from '@utils/time';
import { truncateVerse } from '@utils/scripture';
import { useBibleStore } from '@store/bibleStore';
import { useAuthStore } from '@store/authStore';

export const GreetingHeader: React.FC = () => {
  const router = useRouter();
  const colors = useColors();
  const firstName = useAuthStore((s) => s.user?.profile?.full_name?.split(' ')[0] ?? 'Friend');
  const dailyVerse = useBibleStore((s) => s.dailyVerse);
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Image
          source={require('../../../assets/images/cropped-NCCLogo-3-1920w.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.greeting}>{getGreeting(firstName)}</Text>
      </View>

      {dailyVerse && (
        <TouchableOpacity
          style={styles.versePill}
          onPress={() => router.push('/(tabs)/bible')}
          activeOpacity={0.8}
        >
          <Text style={styles.verseIcon}>📖</Text>
          <ScriptureText size="sm" style={styles.verseText}>
            {truncateVerse(dailyVerse.content, 80)}
          </ScriptureText>
          <Text style={styles.verseRef}>{dailyVerse.reference}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  greeting: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.text,
    flex: 1,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  versePill: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  verseIcon: {
    fontSize: 16,
    marginBottom: spacing.xs,
  },
  verseText: {
    lineHeight: 22,
  },
  verseRef: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.gold,
    marginTop: spacing.xs,
  },
});
