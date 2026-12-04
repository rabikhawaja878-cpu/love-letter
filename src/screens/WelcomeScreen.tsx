import React from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import * as Speech from 'expo-speech';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const titleSize = Math.min(46, width * 0.11);

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Animated.View entering={FadeIn.duration(1000)} style={styles.inner}>
          <Text style={[styles.title, { fontSize: titleSize }]}>
            {config.welcome.title}
          </Text>
          <Text style={styles.subtitle}>{config.welcome.subtitle}</Text>
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={() => {
              Speech.speak(config.voice.welcome, { language: 'ur-PK' });
              navigation.navigate('DoYouLoveMe');
            }}
          >
            <Text style={styles.buttonText}>{config.welcome.button}</Text>
          </Pressable>
        </Animated.View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  inner: { alignItems: 'center' },
  title: { fontFamily: theme.fonts.title, color: theme.colors.deepRose, textAlign: 'center', lineHeight: 56 },
  subtitle: { marginTop: 14, fontFamily: theme.fonts.letter, fontSize: 22, color: theme.colors.rose },
  button: {
    marginTop: 56, backgroundColor: theme.colors.deepRose, paddingHorizontal: 64, paddingVertical: 16,
    borderRadius: theme.radius.button, shadowColor: theme.colors.shadow, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 12, elevation: 8,
  },
  buttonPressed: { transform: [{ scale: 0.95 }], backgroundColor: theme.colors.rose },
  buttonText: { fontFamily: theme.fonts.letterBold, fontSize: 24, color: '#FFFFFF' },
});