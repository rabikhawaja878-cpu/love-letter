import React, { useEffect, useState } from 'react';
import { Text, StyleProp, TextStyle } from 'react-native';

interface Props {
  text: string;
  speed?: number; // ms per character
  active: boolean;
  style?: StyleProp<TextStyle>;
  onProgress?: (count: number) => void;
  onDone?: () => void;
}

export default function Typewriter({ text, speed = 34, active, style, onProgress, onDone }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (active && count > 0) onProgress?.(count);
  }, [count, active]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!active) return;
    if (count >= text.length) {
      onDone?.();
      return;
    }
    const ch = text[count];
    const pause = ch === ',' ? 280 : ch === '.' || ch === '!' || ch === '?' ? 440 : speed;
    const t = setTimeout(() => setCount((c) => c + 1), pause);
    return () => clearTimeout(t);
  }, [count, active, text]); // eslint-disable-line react-hooks/exhaustive-deps

  return <Text style={style}>{text.slice(0, count)}</Text>;
}