import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import * as Speech from 'expo-speech';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import Typewriter from '../components/Typewriter';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Letter'>;

const HEART_PATH =
  'M50 88 C 20 62, 2 44, 2 26 C 2 12, 12, 2, 26 2 C 36 2, 45 8, 50 17 C 55 8, 64 2, 74 2 C 88 2, 98 12, 98 26 C 98 44, 80 62, 50 88 Z';

export default function LetterScreen({ navigation }: Props) {
  const fullText = `${config.letter.text}\n\n${config.signature}`;
  const [finished, setFinished] = useState(false);
  const [typingDone, setTypingDone] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    Speech.speak(config.voice.letterStart, { language: 'ur-PK' });
    return () => Speech.stop();
  }, []);

  useEffect(() => {
    if (finished) scrollRef.current?.scrollToEnd({ animated: true });
  }, [finished]);

  const finishNow = () => {
    if (!finished) {
      Speech.stop();
      setFinished(true);
    }
  };

  const onTypingDone = () => {
    setTypingDone(true);
    Speech.speak(config.signature, { language: 'ur-PK' });
  };

  return (
    <GradientBackground>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.back}>{config.letter.backButton}</Text>
        </Pressable>
        <Text style={styles.title}>{config.letter.title}</Text>
        <View style={{ width: 52 }} />
      </View>

      <Pressable style={styles.flexArea} onPress={finishNow}>
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.paper}>
            {finished ? (
              <Text style={styles.letterText}>{fullText}</Text>
            ) : (
              <Typewriter
                text={fullText}
                active={!finished}
                speed={34}
                style={styles.letterText}
                onProgress={() => scrollRef.current?.scrollToEnd({ animated: true })}
                onDone={onTypingDone}
              />
            )}
          </View>
        </ScrollView>
      </Pressable>

      {!finished ? (
        <Text style={styles.tapHint}>{config.letter.tapHint}</Text>
      ) : null}

      {typingDone || finished ? (
        <Animated.View entering={FadeIn.duration(500)} style={styles.heartWrap}>
          <Pressable
            style={({ pressed }) => [styles.heartButton, pressed && { transform: [{ scale: 0.88 }] }]}
            onPress={() => navigation.navigate('Closing')}
          >
            <Svg width={34} height={34} viewBox="0 0 100 100">
              <Path d={HEART_PATH} fill="#FFFFFF" />
            </Svg>
            <Text style={styles.heartLabel}>one last thing</Text>
          </Pressable>
        </Animated.View>
      ) : null}
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  back: {
    fontFamily: theme.fonts.letterBold,
    fontSize: 20,
    color: theme.colors.rose,
    width: 52,
  },
  title: {
    fontFamily: theme.fonts.title,
    fontSize: 30,
    color: theme.colors.deepRose,
  },
  flexArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  paper: {
    backgroundColor: '#FFFDF6',
    borderRadius: 14,
    padding: 24,
    transform: [{ rotate: '-0.6deg' }],
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  letterText: {
    fontFamily: theme.fonts.letter,
    fontSize: 23,
    lineHeight: 33,
    color: theme.colors.deepRose,
    writingDirection: 'rtl',
    textAlign: 'right',
  },
  tapHint: {
    textAlign: 'center',
    fontFamily: theme.fonts.letter,
    fontSize: 15,
    color: theme.colors.softRose,
    paddingVertical: 6,
  },
  heartWrap: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  heartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.deepRose,
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: theme.radius.button,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 7,
  },
  heartLabel: {
    marginLeft: 10,
    fontFamily: theme.fonts.letterBold,
    fontSize: 20,
    color: '#FFFFFF',
  },
});