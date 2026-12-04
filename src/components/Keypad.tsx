import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

interface Props {
  onDigit: (digit: string) => void;
  onDelete: () => void;
  onClear: () => void;
}

const KEYS: Array<{ label: string; kind: 'digit' | 'clear' | 'delete' }> = [
  { label: '1', kind: 'digit' },
  { label: '2', kind: 'digit' },
  { label: '3', kind: 'digit' },
  { label: '4', kind: 'digit' },
  { label: '5', kind: 'digit' },
  { label: '6', kind: 'digit' },
  { label: '7', kind: 'digit' },
  { label: '8', kind: 'digit' },
  { label: '9', kind: 'digit' },
  { label: 'C', kind: 'clear' },
  { label: '0', kind: 'digit' },
  { label: '⌫', kind: 'delete' },
];

export default function Keypad({ onDigit, onDelete, onClear }: Props) {
  return (
    <View style={styles.grid}>
      {KEYS.map((k) => (
        <Pressable
          key={k.label}
          onPress={() => {
            if (k.kind === 'digit') onDigit(k.label);
            else if (k.kind === 'clear') onClear();
            else onDelete();
          }}
          style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}
        >
          <Text style={styles.keyText}>{k.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: 288,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  key: {
    width: 76,
    height: 76,
    borderRadius: 38,
    margin: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
  },
  keyPressed: {
    backgroundColor: '#FFE3D8',
    transform: [{ scale: 0.93 }],
  },
  keyText: {
    fontSize: 26,
    fontFamily: theme.fonts.letterBold,
    color: theme.colors.deepRose,
  },
});