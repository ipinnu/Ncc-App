import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { fonts, radius, spacing, eventCategoryColors } from '@constants/theme';
import { useColors } from '@hooks/useColors';
import { formatEventDate, formatEventTime, formatEventDay } from '@utils/time';
import type { EventWithRSVP } from '@types/index';

interface EventRowProps {
  event: EventWithRSVP;
  onPress: () => void;
}

export const EventRow: React.FC<EventRowProps> = ({ event, onPress }) => {
  const colors = useColors();
  const { day, month } = formatEventDate(event.start_time);
  const timeRange = formatEventTime(event.start_time, event.end_time);
  const categoryColor = eventCategoryColors[event.category] ?? colors.royal;
  const styles = getStyles(colors);

  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.75}>
      {/* Date block */}
      <View style={styles.dateBlock}>
        <Text style={styles.dateDay}>{day}</Text>
        <Text style={styles.dateMonth}>{month}</Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>{event.title}</Text>
          <View style={[styles.categoryTag, { backgroundColor: categoryColor + '33' }]}>
            <Text style={[styles.categoryText, { color: categoryColor }]}>
              {event.category}
            </Text>
          </View>
        </View>
        <Text style={styles.meta}>
          {formatEventDay(event.start_time)} · {timeRange}
        </Text>
        <Text style={styles.location} numberOfLines={1}>{event.location}</Text>
      </View>

      {/* RSVP count */}
      <Text style={styles.rsvpCount}>{event.rsvp_count} going</Text>
    </TouchableOpacity>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    gap: spacing.md,
  },
  dateBlock: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.royalDeep,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.gold,
    lineHeight: 18,
  },
  dateMonth: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.textSub,
    letterSpacing: 0.5,
  },
  info: { flex: 1 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 2,
  },
  title: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.text,
    flex: 1,
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.round,
  },
  categoryText: {
    fontFamily: fonts.body,
    fontSize: 10,
    letterSpacing: 0.3,
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textSub,
    marginBottom: 2,
  },
  location: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.gold,
    opacity: 0.8,
  },
  rsvpCount: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSub,
    textAlign: 'right',
  },
});
