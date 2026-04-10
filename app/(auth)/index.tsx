import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { ScriptureText } from '@/components/common/ScriptureText';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const colors = useColors();
  const doveOpacity = useRef(new Animated.Value(0)).current;
  const doveScale = useRef(new Animated.Value(0.7)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const ctaOpacity = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // Dove appears
      Animated.parallel([
        Animated.timing(doveOpacity, { toValue: 1, duration: 1000, useNativeDriver: true }),
        Animated.spring(doveScale, { toValue: 1, friction: 6, useNativeDriver: true }),
      ]),
      // Tagline fades in
      Animated.timing(taglineOpacity, { toValue: 1, duration: 800, delay: 200, useNativeDriver: true }),
      // CTAs appear
      Animated.timing(ctaOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    // Gold shimmer loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  const shimmerOpacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.8] });
  const styles = getStyles(colors);

  return (
    <LinearGradient
      colors={[colors.background, colors.royalDeep, colors.background]}
      style={styles.container}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    >
      {/* Gold shimmer particles (simplified) */}
      <Animated.View style={[styles.shimmer, { opacity: shimmerOpacity }]} />

      {/* Logo */}
      <Animated.View style={[styles.logoWrapper, { opacity: doveOpacity, transform: [{ scale: doveScale }] }]}>
        <Image
          source={require('../../assets/images/cropped-NCCLogo-3-1920w.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.churchName}>New Covenant Church</Text>
        <Text style={styles.location}>Lagos, Nigeria</Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.View style={[styles.taglineWrapper, { opacity: taglineOpacity }]}>
        <ScriptureText size="md" style={styles.tagline}>
          "Enter His gates with thanksgiving"
        </ScriptureText>
        <Text style={styles.taglineRef}>— Psalm 100:4</Text>
      </Animated.View>

      {/* CTAs */}
      <Animated.View style={[styles.ctaWrapper, { opacity: ctaOpacity }]}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/(auth)/signup')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={[colors.gold, colors.goldLight]}
            style={styles.btnGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.primaryBtnText}>Join the family</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.push('/(auth)/login')}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryBtnText}>I'm already a member</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  shimmer: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width * 0.75,
    backgroundColor: colors.gold,
    opacity: 0.03,
    top: -width * 0.25,
    left: -width * 0.25,
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: spacing.lg,
    borderRadius: 75,
  },
  churchName: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  location: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSub,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  taglineWrapper: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  tagline: {
    textAlign: 'center',
    fontSize: 17,
    lineHeight: 26,
  },
  taglineRef: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.gold,
    marginTop: spacing.sm,
  },
  ctaWrapper: {
    width: '100%',
    gap: spacing.md,
  },
  primaryBtn: {
    borderRadius: radius.round,
    overflow: 'hidden',
  },
  btnGradient: {
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
    borderRadius: radius.round,
  },
  primaryBtnText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    color: colors.background,
    letterSpacing: 0.5,
  },
  secondaryBtn: {
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(200,168,75,0.4)',
    borderRadius: radius.round,
  },
  secondaryBtnText: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    opacity: 0.85,
  },
});
