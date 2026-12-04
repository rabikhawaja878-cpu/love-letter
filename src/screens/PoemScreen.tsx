import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Poem'>;

function MarkerWord({
  word,
  color,
  delay,
  bold,
}: {
  word: string;
  color?: string;
  delay: number;
  bold: boolean;
}) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(delay, withTiming(1, { duration: 550 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const barStyle = useAnimatedStyle(() => ({
    opacity: p.value * 0.8,
    transform: [{ scaleX: Math.max(0.001, p.value) }],
  }));

  return (
    <View style={styles.wordWrap}>
      {color ? <Animated.View style={[styles.marker, { backgroundColor: color }, barStyle]} /> : null}
      <Text style={[styles.poemWord, bold && styles.poemWordBold]}>{word}</Text>
    </View>
  );
}

export default function PoemScreen({ navigation }: Props) {
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const totalWords = config.poem.lines.reduce((n, l) => n + l.split(' ').length, 0);
    const t = setTimeout(() => setShowContinue(true), 800 + totalWords * 430 + 400);
    return () => clearTimeout(t);
  }, []);

  let wordIndex = 0;

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Animated.View entering={FadeIn.duration(800)} style={styles.card}>
          <Text style={styles.cardTitle}>a little poem</Text>
          {config.poem.lines.map((line, li) => (
            <View key={li} style={styles.lineRow}>
              {line.split(' ').map((raw, wi) => {
                const delay = 800 + wordIndex * 430;
                wordIndex += 1;
                const clean = raw.replace(/[^a-zA-Z]/g, '').toLowerCase();
                const color = (config.poem.highlightedWords as Record<string, string>)[clean];
                return (
                  <MarkerWord
                    key={wi}
                    word={raw}
                    color={color}
                    delay={delay}
                    bold={!!color}
                  />
                );
              })}
            </View>
          ))}
        </Animated.View>

        {showContinue ? (
          <Animated.View entering={FadeIn.duration(500)} style={styles.continueWrap}>
            <Pressable
              style={({ pressed }) => [styles.continueButton, pressed && styles.continuePressed]}
              onPress={() => navigation.navigate('Passkey')}
            >
              <Text style={styles.continueText}>{config.poem.continueLabel}</Text>
            </Pressable>
          </Animated.View>
        ) : null}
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
  card: {
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.75)',
    paddingHorizontal: 26,
    paddingVertical: 36,
    width: '100%',
    maxWidth: 420,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 6,
  },
  cardTitle: {
    fontFamily: theme.fonts.letter,
    fontSize: 20,
    color: theme.colors.softRose,
    marginBottom: 22,
    textAlign: 'center',
  },
  lineRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 14,
  },
  wordWrap: {
    position: 'relative',
    marginHorizontal: 3,
    marginBottom: 6,
  },
  marker: {
    position: 'absolute',
    left: -3,
    right: -3,
    top: '22%',
    height: '56%',
    borderRadius: 6,
  },
  poemWord: {
    fontFamily: theme.fonts.titleRegular,
    fontSize: 25,
    color: theme.colors.deepRose,
  },
  poemWordBold: {
    fontFamily: theme.fonts.title,
  },
  continueWrap: {
    marginTop: 44,
  },
  continueButton: {
    backgroundColor: theme.colors.deepRose,
    paddingHorizontal: 44,
    paddingVertical: 14,
    borderRadius: theme.radius.button,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 7,
  },
  continuePressed: {
    transform: [{ scale: 0.95 }],
  },
  continueText: {
    fontFamily: theme.fonts.letterBold,
    fontSize: 22,
    color: '#FFFFFF',
  },
});