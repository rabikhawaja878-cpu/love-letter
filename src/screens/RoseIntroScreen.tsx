import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import FallingRoses from '../components/FallingRoses';
import { config } from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'RoseIntro'>;

export default function RoseIntroScreen({ navigation }: Props) {
  const opacity = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    const fadeStart = 3400 + config.roseIntro.holdMs;
    const t1 = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 750 });
    }, fadeStart);
    const t2 = setTimeout(() => navigation.replace('Title'), fadeStart + 760);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <GradientBackground>
      <Animated.View style={[styles.container, animatedStyle]}>
        <FallingRoses count={50} />
      </Animated.View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});