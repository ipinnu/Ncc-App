import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { fonts } from '@constants/theme';
import { useColors } from '@hooks/useColors';

interface ScriptureTextProps {
  children: React.ReactNode;
  style?: TextStyle;
  reference?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  gold?: boolean;
}

const SIZE_MAP = { sm: 14, md: 18, lg: 22, xl: 28 };

export const ScriptureText: React.FC<ScriptureTextProps> = ({
  children,
  style,
  reference,
  size = 'md',
  gold = false,
}) => {
  const colors = useColors();
  const styles = getStyles(colors);

  return (
    <>
      <Text
        style={[
          styles.scripture,
          { fontSize: SIZE_MAP[size] },
          gold && styles.gold,
          style,
        ]}
      >
        {children}
      </Text>
      {reference && <Text style={styles.reference}>{reference}</Text>}
    </>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  scripture: {
    fontFamily: fonts.scripture,
    color: colors.text,
    lineHeight: 30,
    letterSpacing: 0.2,
  },
  reference: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.gold,
    marginTop: 6,
    letterSpacing: 0.5,
  },
  gold: {
    color: colors.goldLight,
  },
});
