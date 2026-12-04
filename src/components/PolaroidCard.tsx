import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { BounceIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { theme } from '../theme';
import type { PhotoItem } from '../config';

const HEART_PATH =
  'M50 88 C 20 62, 2 44, 2 26 C 2 12, 12, 2 26 2 C 36 2, 45 8, 50 17 C 55 8, 64 2, 74 2 C 88 2, 98 12, 98 26 C 98 44, 80 62, 50 88 Z';

interface Props {
  item: PhotoItem | null; // null → code-drawn placeholder
  caption: string;
  rotation: number;
  index: number;
  onPress: () => void;
}

export default function PolaroidCard({ item, caption, rotation, index, onPress }: Props) {
  const { width } = useWindowDimensions();
  const cardW = Math.min((width - 32 * 2 - 20) / 2, 180);

  return (
    <Animated.View entering={BounceIn.delay(index * 190)} style={{ width: cardW, margin: 8 }}>
      <Pressable onPress={onPress} style={[styles.card, { transform: [{ rotate: `${rotation}deg` }] }]}>
        {item ? (
          <Image source={item.source} style={styles.photo} resizeMode="cover" />
        ) : (
          <LinearGradient
            colors={['#FFE3D8', '#FFC9D2', '#F7A8B8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.photo}
          >
            <View style={styles.heartWrap}>
              <Svg width={cardW * 0.42} height={cardW * 0.42} viewBox="0 0 100 100">
                <Path d={HEART_PATH} fill="#FFFFFF" opacity={0.95} />
                <Path d={HEART_PATH} fill="none" stroke={theme.colors.rose} strokeWidth={3} />
              </Svg>
            </View>
          </LinearGradient>
        )}
        <Text style={styles.caption} numberOfLines={1}>
          {item?.caption ?? caption}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    padding: 10,
    paddingBottom: 8,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 7,
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 3,
    overflow: 'hidden',
  },
  heartWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    marginTop: 8,
    textAlign: 'center',
    fontFamily: theme.fonts.letterBold,
    fontSize: 17,
    color: theme.colors.deepRose,
  },
});