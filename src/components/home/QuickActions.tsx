import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, HeartHandshake, MessageCircle, HandCoins } from 'lucide-react-native';
import { fonts, spacing, radius } from '@constants/theme';
import { useColors } from '@hooks/useColors';

export const QuickActions: React.FC = () => {
  const router = useRouter();
  const colors = useColors();

  const ACTIONS = [
    { label: 'Bible',   icon: BookOpen,       route: '/(tabs)/bible',   color: colors.royal },
    { label: 'Pray',    icon: HeartHandshake, route: '/(tabs)/prayer',  color: colors.royalLight },
    { label: 'Message', icon: MessageCircle,  route: '/messages',       color: colors.textSub },
    { label: 'Give',    icon: HandCoins,      route: '/giving',         color: colors.gold },
  ] as const;

  const styles = getStyles(colors);

  return (
    <View style={styles.grid}>
      {ACTIONS.map(({ label, icon: Icon, route, color }) => (
        <TouchableOpacity
          key={label}
          style={styles.card}
          onPress={() => router.push(route as any)}
          activeOpacity={0.75}
        >
          <View style={[styles.iconWrap, { backgroundColor: color + '22' }]}>
            <Icon size={22} color={color} strokeWidth={1.8} />
          </View>
          <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.lg,
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.text,
    opacity: 0.85,
  },
});
