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

export default function SignupScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signUp, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSignup = async () => {
    if (!email || !password || !confirm) {
      Alert.alert('Missing fields', 'Please fill in all fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Password mismatch', 'Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Weak password', 'Password must be at least 8 characters.');
      return;
    }
    const { error } = await signUp(email.trim().toLowerCase(), password);
    if (error) {
      Alert.alert('Sign up failed', error);
    } else {
      router.replace('/(auth)/onboarding');
    }
  };

  const styles = getStyles(colors);

  return (
    <LinearGradient colors={[colors.background, colors.royalDeep]} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.inner}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <TouchableOpacity style={styles.back} onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Image
            source={require('../../assets/images/cropped-NCCLogo-3-1920w.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Join the family</Text>
          <Text style={styles.subtitle}>Create your NCC account</Text>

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
            />
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Min. 8 characters"
              placeholderTextColor={colors.textSub}
              secureTextEntry
            />
            <Text style={styles.label}>Confirm password</Text>
            <TextInput
              style={styles.input}
              value={confirm}
              onChangeText={setConfirm}
              placeholder="Repeat your password"
              placeholderTextColor={colors.textSub}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[styles.btn, isLoading && styles.btnDisabled]}
            onPress={handleSignup}
            disabled={isLoading}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[colors.gold, colors.goldLight]}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.btnText}>{isLoading ? 'Creating account…' : 'Create account'}</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signInLink} onPress={() => router.push('/(auth)/login')}>
            <Text style={styles.signInLinkText}>
              Already a member?{' '}
              <Text style={styles.signInLinkAccent}>Sign in →</Text>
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
  btn: { borderRadius: radius.round, overflow: 'hidden', marginBottom: spacing.lg },
  btnDisabled: { opacity: 0.6 },
  btnGradient: { paddingVertical: spacing.md + 2, alignItems: 'center' },
  btnText: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.background },
  signInLink: { alignItems: 'center' },
  signInLinkText: { fontFamily: fonts.body, fontSize: 14, color: colors.textSub },
  signInLinkAccent: { color: colors.gold },
});
