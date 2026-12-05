import { Audio } from 'expo-av';
import { noSound } from '../generated/media';

let sound: Audio.Sound | null = null;

export async function initNoSound(): Promise<void> {
  try {
    if (sound || noSound === null) return;
    await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    const { sound: s } = await Audio.Sound.createAsync(noSound);
    sound = s;
  } catch (_) { sound = null; }
}

export async function playNoSound(): Promise<void> {
  try {
    if (!sound) return;
    const status = await sound.getStatusAsync();
    if (status.isLoaded) {
      await sound.setPositionAsync(0);
      await sound.playAsync();
    }
  } catch (_) { /* silent */ }
}

export async function unloadNoSound(): Promise<void> {
  try {
    if (sound) { await sound.unloadAsync(); sound = null; }
  } catch (_) { sound = null; }
}