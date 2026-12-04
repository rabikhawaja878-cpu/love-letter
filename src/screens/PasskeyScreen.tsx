import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import Keypad from '../components/Keypad';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Passkey'>;

function LockIcon() {
  return (
    <Svg width={72} height={86} viewBox="0 0 72 86">
      <Path
        d="M20 40 L20 26 C 20 13, 28 5, 36 5 C 44 5, 52 13, 52 26 L52 40"
        stroke={theme.colors.deepRose}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
      />
      <Rect x={8} y={38} width={56} height={44} rx={10} fill={theme.colors.deepRose} />
      <Circle cx={36} cy={56} r={6} fill="#FFF6EC" />
      <Rect x={33} y={58} width={6} height={12} rx={3} fill="#FFF6EC" />
    </Svg>
  );
}

export default function PasskeyScreen({ navigation }: Props) {
  const [digits, setDigits] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [wrongTries, setWrongTries] = useState(0);
  const shakeX = useSharedValue(0);

  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shakeX.value }] }));

  useEffect(() => {
    Speech.speak(config.voice.passkeyIntro, { language: 'ur-PK' });
  }, []);

  const verify = (code: string) => {
    if (code === config.passkey) {
      setSuccess(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Speech.speak(config.voice.unlocked, { language: 'ur-PK' });
      setTimeout(() => navigation.replace('Unlocked'), 450);
    } else {
      setError(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const hint =
        wrongTries === 0
          ? config.voice.passkeyWrong1
          : config.voice.passkeyWrong2;
      Speech.speak(hint, { language: 'ur-PK' });
      setWrongTries((t) => t + 1);
      shakeX.value = withSequence(
        withTiming(-14, { duration: 60 }),
        withTiming(14, { duration: 60 }),
        withTiming(-10, { duration: 60 }),
        withTiming(10, { duration: 60 }),
        withTiming(0, { duration: 60 })
      );
      setTimeout(() => {
        setDigits('');
        setError(false);
      }, 550);
    }
  };

  const addDigit = (d: string) => {
    if (success || error || digits.length >= 8) return;
    const next = digits + d;
    setDigits(next);
    if (next.length === 8) setTimeout(() => verify(next), 200);
  };

  const onDelete = () => {
    if (!success && !error) setDigits((s) => s.slice(0, -1));
  };

  const onClear = () => {
    if (!success && !error) setDigits('');
  };

  const dotColor = error ? '#D32F2F' : success ? '#2E7D32' : theme.colors.deepRose;

  return (
    <GradientBackground>
      <View style={styles.container}>
        <LockIcon />
        <Text style={styles.title}>{config.passkeyScreen.title}</Text>
        <Text style={styles.guess}>{config.passkeyScreen.guessPrompt}</Text>
        <Text style={styles.hint}>{config.passkeyScreen.hint}</Text>

        <Animated.View style={[styles.dotsRow, shakeStyle]}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <View
              key={i}
              style={[styles.dot, i < digits.length && { backgroundColor: dotColor }]}
            />
          ))}
        </Animated.View>

        <Keypad onDigit={addDigit} onDelete={onDelete} onClear={onClear} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 30 },
  title: { marginTop: 18, fontFamily: theme.fonts.title, fontSize: 34, color: theme.colors.deepRose },
  guess: {
    marginTop: 10, fontFamily: theme.fonts.letter, fontSize: 20,
    color: theme.colors.deepRose, textAlign: 'center', paddingHorizontal: 20,
  },
  hint: { marginTop: 4, fontFamily: theme.fonts.letter, fontSize: 17, color: theme.colors.softRose },
  dotsRow: { flexDirection: 'row', marginTop: 26, marginBottom: 30 },
  dot: {
    width: 16, height: 16, borderRadius: 8, borderWidth: 2,
    borderColor: theme.colors.deepRose, marginHorizontal: 7, backgroundColor: 'transparent',
  },
});