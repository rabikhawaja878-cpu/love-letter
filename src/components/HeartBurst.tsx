import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

const HEART_PATH =
  'M50 88 C 20 62, 2 44, 2 26 C 2 12, 12, 2 26 2 C 36 2, 45 8, 50 17 C 55 8, 64 2, 74 2 C 88 2, 98 12, 98 26 C 98 44, 80 62, 50 88 Z';
const COLORS = ['#E63946', '#FF6B8A', '#F76C5E', '#FFB3C1', '#C23A4E'];

interface Props {
  visible: boolean;
  onDone: () => void;
}

function BurstHeart({
  angle,
  distance,
  size,
  color,
  progress,
}: {
  angle: number;
  distance: number;
  size: number;
  color: string;
  progress: { value: number };
}) {
  const style = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      opacity: Math.max(0, 1 - p),
      transform: [
        { translateX: Math.cos(angle) * distance * p },
        { translateY: Math.sin(angle) * distance * p - 40 * p },
        { scale: 0.3 + p * 1.1 },
        { rotate: `${(angle * 180) / Math.PI * 0.35 * p}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.heart, { marginLeft: -size / 2, marginTop: -size / 2 }, style]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Path d={HEART_PATH} fill={color} />
      </Svg>
    </Animated.View>
  );
}

export default function HeartBurst({ visible, onDone }: Props) {
  const progress = useSharedValue(0);

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        angle: (i / 14) * Math.PI * 2 + Math.random() * 0.5,
        distance: 90 + Math.random() * 140,
        size: 14 + Math.random() * 28,
        color: COLORS[i % COLORS.length],
      })),
    []
  );

  useEffect(() => {
    if (!visible) return;
    progress.value = 0;
    progress.value = withTiming(1, { duration: 950 });
    const t = setTimeout(onDone, 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      {hearts.map((h, i) => (
        <BurstHeart key={i} {...h} progress={progress} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    position: 'absolute',
    top: '50%',
    left: '50%',
  },
});