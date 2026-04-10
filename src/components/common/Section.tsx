import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { fonts, spacing } from '@constants/theme';
import { useColors } from '@hooks/useColors';

interface SectionProps {
  title: string;
  onSeeAll?: () => void;
  seeAllLabel?: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  title,
  onSeeAll,
  seeAllLabel = 'See all',
  children,
}) => {
  const colors = useColors();
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {onSeeAll && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={styles.seeAll}>{seeAllLabel}</Text>
          </TouchableOpacity>
        )}
      </View>
      {children}
    </View>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.text,
    letterSpacing: 0.3,
  },
  seeAll: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.gold,
  },
});
