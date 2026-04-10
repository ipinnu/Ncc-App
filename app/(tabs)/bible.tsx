import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBibleStore } from '@/store/bibleStore';
import { ScriptureText } from '@/components/common/ScriptureText';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { TRANSLATIONS } from '@/constants/config';
import { parseVerseId, stripHtml } from '@/utils/scripture';
import type { BibleVerse } from '@/types';

export default function BibleScreen() {
  const colors = useColors();
  const {
    currentBook, currentChapterNumber, currentVerses,
    selectedTranslation, readAlongActive, readAlongVerse, readAlongReaderCount,
    highlightedVerseIds, isLoading,
    loadBooks, loadVerses, setTranslation, setReadAlong, toggleHighlight,
  } = useBibleStore();

  useEffect(() => { loadBooks(); }, []);
  useEffect(() => { if (currentBook) loadVerses(); }, [currentBook, currentChapterNumber, selectedTranslation]);

  const styles = getStyles(colors);

  const renderVerse = ({ item }: { item: BibleVerse }) => {
    const isHighlighted = highlightedVerseIds.has(item.id);
    const isReadAlong = readAlongActive && readAlongVerse === item.id;

    return (
      <TouchableOpacity
        onPress={() => toggleHighlight(item.id)}
        activeOpacity={0.75}
        style={[styles.verseRow, isHighlighted && styles.verseHighlighted, isReadAlong && styles.verseReadAlong]}
      >
        <Text style={styles.verseNumber}>{item.id.split('.')[2]} </Text>
        <ScriptureText size="md" style={styles.verseText}>
          {stripHtml(item.content)}
        </ScriptureText>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.reference}>
          {currentBook?.name ?? 'Bible'} {currentChapterNumber}
        </Text>

        {/* Translation switcher */}
        <View style={styles.translationRow}>
          {TRANSLATIONS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.translationBtn, selectedTranslation === t && styles.translationBtnActive]}
              onPress={() => setTranslation(t)}
            >
              <Text style={[styles.translationText, selectedTranslation === t && styles.translationTextActive]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Read-along banner */}
      <View style={styles.readAlongRow}>
        <View>
          <Text style={styles.readAlongLabel}>Read along with Pastor</Text>
          {readAlongActive && (
            <Text style={styles.readAlongCount}>
              📖 {readAlongReaderCount} reading with you
            </Text>
          )}
        </View>
        <Switch
          value={readAlongActive}
          onValueChange={setReadAlong}
          trackColor={{ false: colors.surface, true: colors.royal }}
          thumbColor={readAlongActive ? colors.gold : colors.textSub}
        />
      </View>

      {/* Verses */}
      {isLoading ? (
        <ActivityIndicator color={colors.gold} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={currentVerses}
          renderItem={renderVerse}
          keyExtractor={(v) => v.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.md, paddingTop: spacing.md, paddingBottom: spacing.sm },
  reference: { fontFamily: fonts.display, fontSize: 22, color: colors.text, marginBottom: spacing.sm },
  translationRow: { flexDirection: 'row', gap: spacing.xs },
  translationBtn: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  translationBtnActive: { backgroundColor: colors.royal, borderColor: colors.royal },
  translationText: { fontFamily: fonts.body, fontSize: 12, color: colors.textSub },
  translationTextActive: { color: colors.white },
  readAlongRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.cardBorder,
  },
  readAlongLabel: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.text },
  readAlongCount: { fontFamily: fonts.body, fontSize: 11, color: colors.gold, marginTop: 2 },
  list: { padding: spacing.md, paddingBottom: 100 },
  verseRow: { flexDirection: 'row', marginBottom: spacing.md, paddingHorizontal: spacing.xs },
  verseHighlighted: {
    backgroundColor: 'rgba(200,168,75,0.12)',
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
  },
  verseReadAlong: {
    backgroundColor: 'rgba(200,168,75,0.08)',
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
  },
  verseNumber: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.gold, marginTop: 3 },
  verseText: { flex: 1, lineHeight: 26 },
});
