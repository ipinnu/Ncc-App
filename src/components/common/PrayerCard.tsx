import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Avatar } from './Avatar';
import { Card } from './Card';
import { fonts, spacing, radius } from '@constants/theme';
import { useColors } from '@hooks/useColors';
import { timeAgo } from '@utils/time';
import type { PrayerRequestWithCount } from '@types/index';

interface PrayerCardProps {
  request: PrayerRequestWithCount;
  onPray: (id: string) => void;
  onExpand?: (id: string) => void;
}

export const PrayerCard: React.FC<PrayerCardProps> = ({ request, onPray, onExpand }) => {
  const colors = useColors();
  const styles = getStyles(colors);

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Avatar name={request.author_name} size={36} />
        <View style={styles.meta}>
          <Text style={styles.name}>{request.author_name}</Text>
          <Text style={styles.time}>{timeAgo(request.created_at)}</Text>
        </View>
      </View>

      <TouchableOpacity onPress={() => onExpand?.(request.id)} activeOpacity={0.8}>
        <Text style={styles.content} numberOfLines={3}>
          {request.content}
        </Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.prayBtn, request.has_prayed && styles.prayBtnActive]}
          onPress={() => !request.has_prayed && onPray(request.id)}
          activeOpacity={0.75}
        >
          <Text style={styles.prayEmoji}>🙏</Text>
          <Text style={[styles.prayText, request.has_prayed && styles.prayTextActive]}>
            {request.has_prayed ? 'Praying' : 'Pray'} · {request.prayer_count}
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  meta: { flex: 1 },
  name: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.text,
  },
  time: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSub,
  },
  content: {
    fontFamily: fonts.scripture,
    fontSize: 15,
    color: colors.text,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    paddingTop: spacing.sm,
  },
  prayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: 'rgba(200,168,75,0.3)',
  },
  prayBtnActive: {
    backgroundColor: 'rgba(26,26,170,0.15)',
    borderColor: colors.royal,
  },
  prayEmoji: { fontSize: 14 },
  prayText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSub,
  },
  prayTextActive: {
    color: colors.royalLight,
  },
});
