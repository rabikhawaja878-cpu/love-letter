import React, { useCallback, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import HeartBurst from '../components/HeartBurst';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DoYouLoveMe'>;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const EDGE_PAD = 24;

function paddedOverlap(a: Rect, b: Rect, pad: number): boolean {
  return (
    a.x - pad < b.x + b.w &&
    a.x + a.w + pad > b.x &&
    a.y - pad < b.y + b.h &&
    a.y + a.h + pad > b.y
  );
}

export default function DoYouLoveMeScreen({ navigation }: Props) {
  const screen = useRef({ w: 0, h: 0 });
  const yesRect = useRef<Rect | null>(null);
  const titleRect = useRef<Rect | null>(null);
  const [noSize, setNoSize] = useState({ w: 130, h: 56 });
  const [initialized, setInitialized] = useState(false);

  const noX = useSharedValue(0);
  const noY = useSharedValue(0);
  const yesScale = useSharedValue(1);
  const [dodges, setDodges] = useState(0);
  const [bursting, setBursting] = useState(false);

  const onScreenLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    screen.current = { w: width, h: height };
    if (!initialized && width > 0) {
      noX.value = width * 0.52;
      noY.value = height * 0.68;
      setInitialized(true);
    }
  };

  const dodge = useCallback(() => {
    const { w: W, h: H } = screen.current;
    if (!W || !yesRect.current || !titleRect.current || bursting) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const bw = noSize.w;
    const bh = noSize.h;
    const prevX = noX.value;
    const prevY = noY.value;
    const minDist = W * 0.4;
    // padding grows with the Yes button so the grown area is avoided too
    const yesPad = 32 + Math.min(dodges, 10) * 5;

    let best: { x: number; y: number } | null = null;
    let bestDist = -1;
    for (let i = 0; i < 30; i++) {
      const x = EDGE_PAD + Math.random() * Math.max(1, W - EDGE_PAD * 2 - bw);
      const y = EDGE_PAD + Math.random() * Math.max(1, H - EDGE_PAD * 2 - bh);
      const cand: Rect = { x, y, w: bw, h: bh };
      if (paddedOverlap(cand, yesRect.current, yesPad)) continue;
      if (paddedOverlap(cand, titleRect.current, 20)) continue;
      const d = Math.hypot(x - prevX, y - prevY);
      if (d >= minDist) {
        best = { x, y };
        break;
      }
      if (d > bestDist) {
        bestDist = d;
        best = { x, y };
      }
    }
    if (best) {
      noX.value = withSpring(best.x, { damping: 11, stiffness: 170 });
      noY.value = withSpring(best.y, { damping: 11, stiffness: 170 });
    }
    yesScale.value = withSpring(Math.min(1.5, 1 + (dodges + 1) * 0.06));
    setDodges((d) => d + 1);
  }, [noSize, dodges, bursting]);

  const yesAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: yesScale.value }] }));
  const noAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: noX.value }, { translateY: noY.value }],
  }));

  const onYes = () => {
    if (bursting) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setBursting(true);
  };

  const caption =
    config.loveQuestion.teasingCaptions[dodges % config.loveQuestion.teasingCaptions.length];

  return (
    <GradientBackground>
      <View style={styles.container} onLayout={onScreenLayout}>
        <View
          onLayout={(e) => {
            const l = e.nativeEvent.layout;
            titleRect.current = { x: l.x, y: l.y, w: l.width, h: l.height };
          }}
          style={styles.titleWrap}
        >
          <Animated.Text entering={FadeIn.duration(800)} style={styles.title}>
            {config.loveQuestion.title}
          </Animated.Text>
          <Text style={styles.caption}>{initialized ? caption : ''}</Text>
        </View>

        <View
          style={styles.yesWrap}
          onLayout={(e) => {
            const l = e.nativeEvent.layout;
            yesRect.current = { x: l.x, y: l.y, w: l.width, h: l.height };
          }}
        >
          <Pressable onPress={onYes}>
            <Animated.View style={[styles.yesButton, yesAnimatedStyle]}>
              <Text style={styles.yesText}>{config.loveQuestion.yes}</Text>
            </Animated.View>
          </Pressable>
        </View>

        <Animated.View
          style={[styles.noWrap, noAnimatedStyle]}
          onLayout={(e) => {
            const l = e.nativeEvent.layout;
            setNoSize({ w: l.width, h: l.height });
          }}
          onTouchStart={dodge}
        >
          <Pressable onPressIn={dodge} onPress={dodge} style={styles.noButton}>
            <Text style={styles.noText}>{config.loveQuestion.no}</Text>
          </Pressable>
        </Animated.View>

        <HeartBurst
          visible={bursting}
          onDone={() => navigation.navigate('RoseIntro')}
        />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleWrap: {
    alignItems: 'center',
    marginTop: 40,
  },
  title: {
    fontFamily: theme.fonts.title,
    fontSize: 40,
    color: theme.colors.deepRose,
    textAlign: 'center',
  },
  caption: {
    marginTop: 14,
    fontFamily: theme.fonts.letter,
    fontSize: 20,
    color: theme.colors.rose,
    minHeight: 26,
  },
  yesWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '52%',
    alignItems: 'center',
  },
  yesButton: {
    backgroundColor: theme.colors.deepRose,
    paddingHorizontal: 68,
    paddingVertical: 18,
    borderRadius: theme.radius.button,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  yesText: {
    fontFamily: theme.fonts.letterBold,
    fontSize: 26,
    color: '#FFFFFF',
  },
  noWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  noButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 46,
    paddingVertical: 14,
    borderRadius: theme.radius.button,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  noText: {
    fontFamily: theme.fonts.letterBold,
    fontSize: 24,
    color: theme.colors.rose,
  },
});