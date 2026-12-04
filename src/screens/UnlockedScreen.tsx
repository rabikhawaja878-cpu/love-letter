import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Unlocked'>;

export default function UnlockedScreen({ navigation }: Props) {
  const opacity = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 500 });
    const t = setTimeout(
      () => navigation.replace('Gallery'),
      config.unlocked.durationMs + 400
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Animated.View entering={FadeIn.duration(500)} style={[styles.inner, animatedStyle]}>
          <Text style={styles.checkmark}>✓</Text>
          <Text style={styles.text}>{config.unlocked.text.replace('✓ ', '')}</Text>
        </Animated.View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 72,
    color: '#2E7D32',
    fontFamily: theme.fonts.letterBold,
  },
  text: {
    marginTop: 8,
    fontFamily: theme.fonts.title,
    fontSize: 42,
    color: theme.colors.deepRose,
  },
});