import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Svg, { Circle, Path } from 'react-native-svg';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import { config } from '../config';
import { theme } from '../theme';

const HEART_PATH =
  'M50 88 C 20 62, 2 44, 2 26 C 2 12, 12, 2 26 2 C 36 2, 45 8, 50 17 C 55 8, 64 2, 74 2 C 88 2, 98 12, 98 26 C 98 44, 80 62, 50 88 Z';

type Props = NativeStackScreenProps<RootStackParamList, 'Title'>;

function CoupleIllustration() {
  return (
    <Svg width={220} height={200} viewBox="0 0 220 200">
      {/* sparkles */}
      <Circle cx={26} cy={40} r={4} fill={theme.colors.blush} />
      <Circle cx={196} cy={32} r={5} fill={theme.colors.softRose} />
      <Circle cx={204} cy={96} r={3.5} fill={theme.colors.blush} />
      <Circle cx={16} cy={104} r={3} fill={theme.colors.softRose} />
      {/* big heart */}
      <Path d={HEART_PATH} fill={theme.colors.rose} transform="translate(60,6) scale(1)" />
      <Path
        d={HEART_PATH}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={2.5}
        opacity={0.7}
        transform="translate(67,13) scale(0.86)"
      />
      {/* two figures under the heart */}
      <Circle cx={92} cy={120} r={14} fill={theme.colors.deepRose} />
      <Path d="M68 168 C 68 142, 78 136, 92 136 C 106 136, 112 144, 112 168 Z" fill={theme.colors.deepRose} />
      <Circle cx={132} cy={122} r={12} fill={theme.colors.softRose} />
      <Path d="M112 168 C 112 146, 120 139, 132 139 C 144 139, 152 146, 152 168 Z" fill={theme.colors.softRose} />
      {/* holding hands */}
      <Path d="M108 158 C 113 153, 117 153, 121 158" stroke={theme.colors.deepRose} strokeWidth={4} strokeLinecap="round" fill="none" />
      {/* ground */}
      <Path d="M40 172 C 80 166, 140 166, 180 172" stroke={theme.colors.blush} strokeWidth={5} strokeLinecap="round" fill="none" />
    </Svg>
  );
}

export default function TitleScreen({ navigation }: Props) {
  const goNext = () => navigation.navigate('Poem');

  const pan = Gesture.Pan()
    .activeOffsetY(-15)
    .onEnd((e) => {
      if (e.translationY < -50) goNext();
    });

  return (
    <GradientBackground>
      <GestureDetector gesture={pan}>
        <Pressable style={styles.container} onPress={goNext}>
          <Animated.View entering={FadeIn.duration(900)} style={styles.inner}>
            <CoupleIllustration />
            <Text style={styles.title}>{config.title.line}</Text>
            <Text style={styles.subtitle}>{config.title.subtitle}</Text>
            <Text style={styles.hint}>{config.title.hint}</Text>
          </Animated.View>
        </Pressable>
      </GestureDetector>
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
  title: {
    marginTop: 18,
    fontFamily: theme.fonts.title,
    fontSize: 42,
    color: theme.colors.deepRose,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    fontFamily: theme.fonts.letter,
    fontSize: 24,
    color: theme.colors.rose,
    textAlign: 'center',
  },
  hint: {
    marginTop: 60,
    fontFamily: theme.fonts.letter,
    fontSize: 17,
    color: theme.colors.softRose,
  },
});