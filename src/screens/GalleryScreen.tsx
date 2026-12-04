import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import PolaroidCard from '../components/PolaroidCard';
import { config, PhotoItem } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Gallery'>;

const HEART_PATH =
  'M50 88 C 20 62, 2 44, 2 26 C 2 12, 12, 2, 26 2 C 36 2, 45 8, 50 17 C 55 8, 64 2, 74 2 C 88 2, 98 12, 98 26 C 98 44, 80 62, 50 88 Z';
const ROTATIONS = [-5, 3, -2, 6, -4, 2, -6, 4];

interface DisplayItem {
  item: PhotoItem | null;
  caption: string;
  rotation: number;
}

export default function GalleryScreen({ navigation }: Props) {
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);

  const items: DisplayItem[] =
    config.photos.length > 0
      ? config.photos.map((p, i) => ({
          item: p,
          caption: p.caption ?? '',
          rotation: ROTATIONS[i % ROTATIONS.length],
        }))
      : config.gallery.placeholderCaptions.map((c, i) => ({
          item: null,
          caption: c,
          rotation: ROTATIONS[i % ROTATIONS.length],
        }));

  const zoomed = zoomedIndex !== null ? items[zoomedIndex] : null;

  return (
    <GradientBackground>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our little gallery</Text>
        <Pressable
          style={({ pressed }) => [styles.heartButton, pressed && { transform: [{ scale: 0.9 }] }]}
          onPress={() => navigation.navigate('Letter')}
        >
          <Svg width={30} height={30} viewBox="0 0 100 100">
            <Path d={HEART_PATH} fill="#FFFFFF" />
          </Svg>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.grid}>
          {items.map((it, i) => (
            <PolaroidCard
              key={it.item?.id ?? i}
              item={it.item}
              caption={it.caption}
              rotation={it.rotation}
              index={i}
              onPress={() => setZoomedIndex(i)}
            />
          ))}
        </View>
      </ScrollView>

      <Modal visible={zoomedIndex !== null} transparent animationType="fade">
        <Pressable style={styles.modalBackdrop} onPress={() => setZoomedIndex(null)}>
          {zoomed ? (
            <View style={styles.zoomedCard}>
              {zoomed.item ? (
                <Image
                  source={zoomed.item.source}
                  style={styles.zoomedPhoto}
                  resizeMode="cover"
                />
              ) : (
                <LinearGradient
                  colors={['#FFE3D8', '#FFC9D2', '#F7A8B8']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.zoomedPhoto}
                >
                  <View style={styles.heartWrap}>
                    <Svg width={130} height={130} viewBox="0 0 100 100">
                      <Path d={HEART_PATH} fill="#FFFFFF" opacity={0.95} />
                      <Path d={HEART_PATH} fill="none" stroke={theme.colors.rose} strokeWidth={3} />
                    </Svg>
                  </View>
                </LinearGradient>
              )}
              {zoomed.caption ? <Text style={styles.zoomedCaption}>{zoomed.caption}</Text> : null}
              <Text style={styles.zoomHint}>tap anywhere to close</Text>
            </View>
          ) : null}
        </Pressable>
      </Modal>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  headerTitle: {
    fontFamily: theme.fonts.title,
    fontSize: 30,
    color: theme.colors.deepRose,
  },
  heartButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: theme.colors.deepRose,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingTop: 10,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(60, 10, 20, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  zoomedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    maxWidth: 420,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 16,
  },
  zoomedPhoto: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 6,
  },
  heartWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomedCaption: {
    marginTop: 12,
    fontFamily: theme.fonts.letterBold,
    fontSize: 22,
    color: theme.colors.deepRose,
  },
  zoomHint: {
    marginTop: 6,
    fontFamily: theme.fonts.letter,
    fontSize: 15,
    color: theme.colors.softRose,
  },
});