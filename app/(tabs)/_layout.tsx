import { Tabs } from 'expo-router';
import { BookOpen, Home, Mic2, HeartHandshake, User } from 'lucide-react-native';
import { fonts } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { MiniPlayer } from '@/components/common/MiniPlayer';
import { View } from 'react-native';
import { usePlayerStore } from '@/store/playerStore';

function TabLayout() {
  const colors = useColors();
  const hasTrack = usePlayerStore((s) => !!s.track);

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.tabBar,
            borderTopColor: 'rgba(200,168,75,0.2)',
            borderTopWidth: 1,
            paddingBottom: hasTrack ? 56 : 8,
            height: hasTrack ? 88 : 64,
          },
          tabBarActiveTintColor: colors.gold,
          tabBarInactiveTintColor: colors.textSub,
          tabBarLabelStyle: {
            fontFamily: fonts.body,
            fontSize: 10,
            marginTop: -2,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => <Home size={size} color={color} strokeWidth={1.8} />,
          }}
        />
        <Tabs.Screen
          name="bible"
          options={{
            title: 'Bible',
            tabBarIcon: ({ color, size }) => <BookOpen size={size} color={color} strokeWidth={1.8} />,
          }}
        />
        <Tabs.Screen
          name="sermons"
          options={{
            title: 'Sermons',
            tabBarIcon: ({ color, size }) => <Mic2 size={size} color={color} strokeWidth={1.8} />,
          }}
        />
        <Tabs.Screen
          name="prayer"
          options={{
            title: 'Prayer',
            tabBarIcon: ({ color, size }) => <HeartHandshake size={size} color={color} strokeWidth={1.8} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => <User size={size} color={color} strokeWidth={1.8} />,
          }}
        />
      </Tabs>

      {/* Persistent mini player sits above the tab bar */}
      {hasTrack && <MiniPlayer />}
    </View>
  );
}

export default TabLayout;
