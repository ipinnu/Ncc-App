import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { getInitials, stringToColor } from '@utils/color';
import { fonts, radius } from '@constants/theme';

interface AvatarProps {
  name: string;
  uri?: string | null;
  size?: number;
}

export const Avatar: React.FC<AvatarProps> = ({ name, uri, size = 40 }) => {
  const bg = stringToColor(name);
  const initials = getInitials(name);

  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
      />
    );
  }

  return (
    <View
      style={[
        styles.fallback,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#222',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontFamily: fonts.bodyMedium,
    color: '#fff',
  },
});
