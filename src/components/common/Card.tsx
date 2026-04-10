import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { radius, shadows } from '@constants/theme';
import { useColors } from '@hooks/useColors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'glow' | 'flat';
  padding?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
  padding = 16,
}) => {
  const colors = useColors();
  const styles = getStyles(colors);

  return (
    <View
      style={[
        styles.base,
        variant === 'glow' && styles.glow,
        variant === 'flat' && styles.flat,
        { padding },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  base: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...shadows.sm,
  },
  glow: {
    borderColor: colors.gold,
    ...shadows.glow,
  },
  flat: {
    borderWidth: 0,
    backgroundColor: colors.surface,
  },
});
