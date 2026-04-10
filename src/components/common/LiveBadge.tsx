import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { fonts, radius } from '@constants/theme';
import { useColors } from '@hooks/useColors';

interface LiveBadgeProps {
  size?: 'sm' | 'md';
}

export const LiveBadge: React.FC<LiveBadgeProps> = ({ size = 'md' }) => {
  const colors = useColors();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.4, duration: 600, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 600, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  const isSmall = size === 'sm';
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.dotWrapper}>
        <Animated.View
          style={[styles.dotPulse, { transform: [{ scale: pulse }] }]}
        />
        <View style={styles.dotCore} />
      </View>
      <Text style={[styles.text, isSmall && styles.textSm]}>LIVE</Text>
    </View>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.scarlet,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.round,
    gap: 6,
  },
  dotWrapper: {
    width: 8,
    height: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotPulse: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotCore: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.white,
  },
  text: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.white,
    letterSpacing: 1.2,
  },
  textSm: {
    fontSize: 9,
  },
});
