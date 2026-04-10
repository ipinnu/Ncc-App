import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { upsertProfile } from '@/services/supabase';
import { TRANSLATIONS } from '@/constants/config';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, setProfile } = useAuthStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [translation, setTranslation] = useState<string>('NIV');
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter your name.');
      return;
    }
    if (!user) return;

    setIsLoading(true);
    const { data, error } = await upsertProfile({
      user_id: user.id,
      full_name: name.trim(),
      phone: phone.trim() || null,
      translation_pref: translation,
      branch_id: null,
      avatar_url: null,
    });
    setIsLoading(false);

    if (error) {
      Alert.alert('Error', 'Could not save profile. Please try again.');
      return;
    }
    if (data) setProfile(data);
    router.replace('/(tabs)');
  };

  const styles = getStyles(colors);

  return (
    <LinearGradient colors={[colors.background, colors.royalDeep]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.emoji}>🕊️</Text>
        <Text style={styles.title}>Welcome to the family</Text>
        <Text style={styles.subtitle}>Let's set up your profile</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Your full name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Adaeze Okonkwo"
            placeholderTextColor={colors.textSub}
            autoCapitalize="words"
          />

          <Text style={styles.label}>Phone number (optional)</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="+234 xxx xxxx xxx"
            placeholderTextColor={colors.textSub}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Preferred Bible translation</Text>
          <View style={styles.translationRow}>
            {TRANSLATIONS.map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.translationBtn, translation === t && styles.translationBtnActive]}
                onPress={() => setTranslation(t)}
                activeOpacity={0.75}
              >
                <Text style={[styles.translationBtnText, translation === t && styles.translationBtnTextActive]}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.btn, isLoading && styles.btnDisabled]}
          onPress={handleSave}
          disabled={isLoading}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={[colors.gold, colors.goldLight]}
            style={styles.btnGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.btnText}>{isLoading ? 'Saving…' : 'Enter the sanctuary →'}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl + spacing.xl,
    paddingBottom: spacing.xxl,
  },
  emoji: { fontSize: 48, textAlign: 'center', marginBottom: spacing.md },
  title: { fontFamily: fonts.display, fontSize: 28, color: colors.text, textAlign: 'center', marginBottom: spacing.xs },
  subtitle: { fontFamily: fonts.body, fontSize: 15, color: colors.textSub, textAlign: 'center', marginBottom: spacing.xxl },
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
  translationRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
    marginTop: spacing.xs,
  },
  translationBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  translationBtnActive: {
    backgroundColor: colors.royal,
    borderColor: colors.royal,
  },
  translationBtnText: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.textSub },
  translationBtnTextActive: { color: colors.white },
  btn: { borderRadius: radius.round, overflow: 'hidden' },
  btnDisabled: { opacity: 0.6 },
  btnGradient: { paddingVertical: spacing.md + 2, alignItems: 'center' },
  btnText: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.background },
});
