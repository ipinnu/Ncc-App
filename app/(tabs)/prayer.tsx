import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  TextInput, Modal, StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrayerCard } from '@/components/common/PrayerCard';
import { usePrayer } from '@/hooks/usePrayer';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';

type Filter = 'All' | 'My Church' | 'Answered';
const FILTERS: Filter[] = ['All', 'My Church', 'Answered'];

export default function PrayerScreen() {
  const colors = useColors();
  const [filter, setFilter] = useState<Filter>('All');
  const [showModal, setShowModal] = useState(false);
  const [requestText, setRequestText] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const { requests, isLoading, prayForRequest, submitRequest } = usePrayer(filter);

  const handleSubmit = async () => {
    if (!requestText.trim()) return;
    await submitRequest(requestText.trim(), isAnonymous);
    setRequestText('');
    setShowModal(false);
  };

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Prayer Wall</Text>
        <TouchableOpacity style={styles.postBtn} onPress={() => setShowModal(true)}>
          <Text style={styles.postBtnText}>+ Request</Text>
        </TouchableOpacity>
      </View>

      {/* Filter tabs */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filter, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={requests}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => (
          <PrayerCard request={item} onPray={prayForRequest} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* Post request modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Share your prayer request</Text>
            <TextInput
              style={styles.modalInput}
              value={requestText}
              onChangeText={setRequestText}
              placeholder="What do you need prayer for?"
              placeholderTextColor={colors.textSub}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              autoFocus
            />
            <TouchableOpacity
              style={styles.anonymousRow}
              onPress={() => setIsAnonymous(!isAnonymous)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, isAnonymous && styles.checkboxActive]}>
                {isAnonymous && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.anonymousLabel}>Post anonymously</Text>
            </TouchableOpacity>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowModal(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitBtnText}>🙏 Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.text },
  postBtn: {
    backgroundColor: colors.royal,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.round,
  },
  postBtnText: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.white },
  filterRow: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: spacing.sm, marginBottom: spacing.md },
  filter: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  filterActive: { backgroundColor: colors.royal, borderColor: colors.royal },
  filterText: { fontFamily: fonts.body, fontSize: 13, color: colors.textSub },
  filterTextActive: { color: colors.white },
  list: { paddingBottom: 100 },
  // Modal
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.md,
  },
  modalTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.text },
  modalInput: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.md,
    padding: spacing.md,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    minHeight: 100,
  },
  anonymousRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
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
  anonymousLabel: { fontFamily: fonts.body, fontSize: 14, color: colors.text },
  modalActions: { flexDirection: 'row', gap: spacing.sm },
  cancelBtn: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
  },
  cancelBtnText: { fontFamily: fonts.body, fontSize: 15, color: colors.textSub },
  submitBtn: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.round,
    backgroundColor: colors.royal,
    alignItems: 'center',
  },
  submitBtnText: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.white },
});
