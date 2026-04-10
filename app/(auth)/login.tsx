import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';

export default function LoginScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signIn, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter your email and password.');
      return;
    }
    const { error } = await signIn(email.trim().toLowerCase(), password);
    if (error) {
      Alert.alert('Login failed', error);
    } else {
      router.replace('/');
    }
  };

  const styles = getStyles(colors);

  return (
    <LinearGradient
      colors={[colors.background, colors.royalDeep]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Back */}
          <TouchableOpacity style={styles.back} onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Image
            source={require('../../assets/images/cropped-NCCLogo-3-1920w.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to your NCC account</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={colors.textSub}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              placeholderTextColor={colors.textSub}
              secureTextEntry
            />

            <TouchableOpacity style={styles.forgotBtn} activeOpacity={0.7}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.signInBtn, isLoading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[colors.gold, colors.goldLight]}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.signInBtnText}>
                {isLoading ? 'Signing in…' : 'Sign in'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signUpLink}
            onPress={() => router.push('/(auth)/signup')}
          >
            <Text style={styles.signUpLinkText}>
              New here?{' '}
              <Text style={styles.signUpLinkAccent}>Join the family →</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl + spacing.xl,
    paddingBottom: spacing.xxl,
  },
  logo: { width: 90, height: 90, borderRadius: 45, marginBottom: spacing.lg },
  back: { marginBottom: spacing.xl },
  backText: { fontFamily: fonts.body, fontSize: 14, color: colors.textSub },
  title: { fontFamily: fonts.display, fontSize: 30, color: colors.text, marginBottom: spacing.xs },
  subtitle: { fontFamily: fonts.body, fontSize: 15, color: colors.textSub, marginBottom: spacing.xxl },
  form: { gap: spacing.xs, marginBottom: spacing.xl },
  label: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.gold, marginTop: spacing.md, marginBottom: spacing.xs },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
  },
  forgotBtn: { alignSelf: 'flex-end', marginTop: spacing.xs },
  forgotText: { fontFamily: fonts.body, fontSize: 12, color: colors.textSub },
  signInBtn: { borderRadius: radius.round, overflow: 'hidden', marginBottom: spacing.lg },
  btnDisabled: { opacity: 0.6 },
  btnGradient: { paddingVertical: spacing.md + 2, alignItems: 'center' },
  signInBtnText: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.background },
  signUpLink: { alignItems: 'center' },
  signUpLinkText: { fontFamily: fonts.body, fontSize: 14, color: colors.textSub },
  signUpLinkAccent: { color: colors.gold },
});
