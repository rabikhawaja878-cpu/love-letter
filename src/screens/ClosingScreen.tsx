import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { CommonActions } from '@react-navigation/native';
import Svg, { Path } from 'react-native-svg';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Closing'>;

const HEART_PATH =
  'M50 88 C 20 62, 2 44, 2 26 C 2 12, 12, 2, 26 2 C 36 2, 45 8, 50 17 C 55 8, 64 2, 74 2 C 88 2, 98 12, 98 26 C 98 44, 80 62, 50 88 Z';

export default function ClosingScreen({ navigation }: Props) {
  const replay = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      })
    );
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Animated.View entering={FadeIn.duration(900)} style={styles.inner}>
          <Svg width={90} height={90} viewBox="0 0 100 100">
            <Path d={HEART_PATH} fill={theme.colors.rose} />
          </Svg>
          <Text style={styles.line1}>{config.closing.line1}</Text>
          <Text style={styles.line2}>{config.closing.line2}</Text>
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={replay}
          >
            <Text style={styles.buttonText}>{config.closing.replayButton}</Text>
          </Pressable>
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
  line1: {
    marginTop: 24,
    fontFamily: theme.fonts.title,
    fontSize: 36,
    color: theme.colors.deepRose,
    textAlign: 'center',
    lineHeight: 46,
  },
  line2: {
    marginTop: 14,
    fontFamily: theme.fonts.letter,
    fontSize: 24,
    color: theme.colors.rose,
    textAlign: 'center',
  },
  button: {
    marginTop: 60,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 52,
    paddingVertical: 15,
    borderRadius: theme.radius.button,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonPressed: {
    transform: [{ scale: 0.94 }],
  },
  buttonText: {
    fontFamily: theme.fonts.letterBold,
    fontSize: 23,
    color: theme.colors.deepRose,
  },
});