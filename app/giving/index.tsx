import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/store/authStore';
import { initializePayment, generateReference, QUICK_AMOUNTS, formatNGN } from '@/services/paystack';
import { supabase } from '@/services/supabase';
import { GIVING_CATEGORIES } from '@/types';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import type { GivingCategory } from '@/types';

export default function GivingScreen() {
  const colors = useColors();
  const { user } = useAuthStore();
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<GivingCategory>('Tithe');
  const [isRecurring, setIsRecurring] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const selectedAmount = Number(amount.replace(/,/g, ''));

  const handleGive = async () => {
    if (!user?.profile || !selectedAmount || selectedAmount < 100) {
      Alert.alert('Invalid amount', 'Please enter an amount of at least ₦100.');
      return;
    }

    setIsLoading(true);
    const reference = generateReference();

    try {
      const { data } = await initializePayment({
        email: user.email,
        amount: selectedAmount,
        reference,
        metadata: {
          userId: user.id,
          churchId: 'NCC_CHURCH_ID',
          category,
          custom_fields: [
            { display_name: 'Giving type', variable_name: 'giving_type', value: category },
          ],
        },
      });

      // Record pending transaction
      await supabase.from('giving_transactions').insert({
        user_id: user.id,
        church_id: 'NCC_CHURCH_ID',
        amount: selectedAmount,
        category,
        reference,
        status: 'pending',
      });

      // In production: open Paystack WebView with data.data.authorization_url
      Alert.alert(
        'Redirecting to payment',
        `Reference: ${reference}\nAmount: ${formatNGN(selectedAmount)}\nCategory: ${category}`,
      );
    } catch {
      Alert.alert('Error', 'Could not initiate payment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <LinearGradient
          colors={[colors.royalDeep, colors.background]}
          style={styles.header}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        >
          <Text style={styles.emoji}>🙌</Text>
          <Text style={styles.title}>Give to NCC</Text>
          <Text style={styles.subtitle}>"Bring the whole tithe into the storehouse" — Mal 3:10</Text>
        </LinearGradient>

        {/* Category */}
        <View style={styles.section}>
          <Text style={styles.label}>Giving type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {GIVING_CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c}
                style={[styles.categoryBtn, category === c && styles.categoryBtnActive]}
                onPress={() => setCategory(c)}
              >
                <Text style={[styles.categoryBtnText, category === c && styles.categoryBtnTextActive]}>
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Quick amounts */}
        <View style={styles.section}>
          <Text style={styles.label}>Quick select</Text>
          <View style={styles.quickAmounts}>
            {QUICK_AMOUNTS.map((a) => (
              <TouchableOpacity
                key={a}
                style={[styles.quickBtn, selectedAmount === a && styles.quickBtnActive]}
                onPress={() => setAmount(String(a))}
              >
                <Text style={[styles.quickBtnText, selectedAmount === a && styles.quickBtnTextActive]}>
                  {formatNGN(a)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Custom amount */}
        <View style={styles.section}>
          <Text style={styles.label}>Custom amount (₦)</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            placeholder="Enter amount"
            placeholderTextColor={colors.textSub}
            keyboardType="numeric"
          />
        </View>

        {/* Recurring toggle */}
        <TouchableOpacity
          style={styles.recurringRow}
          onPress={() => setIsRecurring(!isRecurring)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, isRecurring && styles.checkboxActive]}>
            {isRecurring && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.recurringLabel}>Set as recurring (monthly)</Text>
        </TouchableOpacity>

        {/* CTA */}
        <TouchableOpacity
          style={[styles.giveBtn, isLoading && styles.giveBtnDisabled]}
          onPress={handleGive}
          disabled={isLoading}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={[colors.gold, colors.goldLight]}
            style={styles.giveBtnGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.giveBtnText}>
              {isLoading ? 'Processing…' : `Give ${selectedAmount ? formatNGN(selectedAmount) : 'now'} →`}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.paystackNote}>
          Payments powered by Paystack · Secured & encrypted
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: 60 },
  header: {
    alignItems: 'center',
    padding: spacing.xxl,
    gap: spacing.sm,
  },
  emoji: { fontSize: 48 },
  title: { fontFamily: fonts.display, fontSize: 28, color: colors.text },
  subtitle: { fontFamily: fonts.scripture, fontSize: 14, color: colors.gold, textAlign: 'center' },
  section: { paddingHorizontal: spacing.md, marginBottom: spacing.lg },
  label: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.gold, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: spacing.sm },
  categoryScroll: { marginHorizontal: -spacing.md, paddingHorizontal: spacing.md },
  categoryBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginRight: spacing.sm,
  },
  categoryBtnActive: { backgroundColor: colors.royal, borderColor: colors.royal },
  categoryBtnText: { fontFamily: fonts.body, fontSize: 13, color: colors.textSub },
  categoryBtnTextActive: { color: colors.white },
  quickAmounts: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  quickBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  quickBtnActive: { backgroundColor: 'rgba(200,168,75,0.2)', borderColor: colors.gold },
  quickBtnText: { fontFamily: fonts.body, fontSize: 13, color: colors.textSub },
  quickBtnTextActive: { color: colors.gold },
  amountInput: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.text,
  },
  recurringRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xl,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.textSub,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: { backgroundColor: colors.royal, borderColor: colors.royal },
  checkmark: { fontSize: 12, color: colors.white },
  recurringLabel: { fontFamily: fonts.body, fontSize: 14, color: colors.text },
  giveBtn: { marginHorizontal: spacing.md, borderRadius: radius.round, overflow: 'hidden' },
  giveBtnDisabled: { opacity: 0.6 },
  giveBtnGradient: { paddingVertical: spacing.md + 4, alignItems: 'center' },
  giveBtnText: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.background },
  paystackNote: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSub,
    textAlign: 'center',
    marginTop: spacing.md,
    opacity: 0.6,
  },
});
