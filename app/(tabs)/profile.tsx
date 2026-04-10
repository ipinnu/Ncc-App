import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Alert, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  BookMarked, StickyNote, HandCoins, Users,
  HeartHandshake, Bell, Settings, LogOut, ChevronRight,
} from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { TRANSLATIONS } from '@/constants/config';
import type { TranslationKey } from '@/constants/config';

interface MenuItemProps {
  icon: React.ElementType;
  label: string;
  onPress: () => void;
  color?: string;
}

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, signOut } = useAuthStore();
  const { fontSize, toggleColorScheme } = useAppStore();

  const profile = user?.profile;

  const MenuItem: React.FC<MenuItemProps> = ({ icon: Icon, label, onPress, color = colors.textSub }) => {
    const styles = getStyles(colors);
    return (
      <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
        <Icon size={18} color={color} strokeWidth={1.8} />
        <Text style={[styles.menuLabel, color !== colors.textSub && { color }]}>{label}</Text>
        <ChevronRight size={14} color={colors.textSub} />
      </TouchableOpacity>
    );
  };

  const handleSignOut = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: signOut },
    ]);
  };

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Avatar & name */}
        <View style={styles.hero}>
          <Image
            source={require('../../assets/images/cropped-NCCLogo-3-1920w.png')}
            style={styles.churchLogo}
            resizeMode="contain"
          />
          <Avatar name={profile?.full_name ?? 'Member'} uri={profile?.avatar_url} size={80} />
          <Text style={styles.name}>{profile?.full_name ?? 'Member'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          {profile?.branch_id && (
            <View style={styles.branchTag}>
              <Text style={styles.branchText}>NCC Lagos</Text>
            </View>
          )}
        </View>

        {/* My Content */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>My Content</Text>
          <MenuItem icon={BookMarked} label="My Bible highlights" onPress={() => {}} color={colors.gold} />
          <MenuItem icon={StickyNote} label="My notes" onPress={() => {}} />
          <MenuItem icon={HandCoins} label="Giving history" onPress={() => {}} color={colors.royal} />
          <MenuItem icon={Users} label="My ministries" onPress={() => {}} />
          <MenuItem icon={HeartHandshake} label="My prayer journal" onPress={() => {}} color={colors.royal} />
        </Card>

        {/* Settings */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <MenuItem icon={Bell} label="Notification preferences" onPress={() => {}} />
          <MenuItem icon={Settings} label="Display settings" onPress={toggleColorScheme} />
        </Card>

        {/* Sign out */}
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut} activeOpacity={0.8}>
          <LogOut size={16} color={colors.scarlet} />
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>NCC App v1.0.0 · Lagos, Nigeria 🇳🇬</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: 100 },
  hero: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  churchLogo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: spacing.md,
    opacity: 0.9,
  },
  name: { fontFamily: fonts.display, fontSize: 22, color: colors.text, marginTop: spacing.md },
  email: { fontFamily: fonts.body, fontSize: 13, color: colors.textSub, marginTop: spacing.xs },
  branchTag: {
    marginTop: spacing.sm,
    backgroundColor: colors.royalDeep,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  branchText: { fontFamily: fonts.body, fontSize: 12, color: colors.gold },
  section: { marginHorizontal: spacing.md, marginBottom: spacing.md },
  sectionTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.textSub,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  menuLabel: { flex: 1, fontFamily: fonts.body, fontSize: 14, color: colors.text },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(179,32,0,0.3)',
  },
  signOutText: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.scarlet },
  version: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSub,
    textAlign: 'center',
    marginTop: spacing.xl,
    opacity: 0.5,
  },
});
