import React from 'react';
import Svg, { Path } from 'react-native-svg';

function darken(hex: string, amount: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, ((n >> 16) & 0xff) - amount);
  const g = Math.max(0, ((n >> 8) & 0xff) - amount);
  const b = Math.max(0, (n & 0xff) - amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

interface Props {
  size: number;
  color: string;
}

export default function RoseSvg({ size, color }: Props) {
  const dark = darken(color, 40);
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* outer petals */}
      <Path d="M50 6 C 79 6, 95 26, 95 51 C 95 77, 75 95, 50 95 C 25 95, 5 77, 5 51 C 5 26, 21 6, 50 6 Z" fill={color} />
      {/* mid petals */}
      <Path d="M50 16 C 70 16, 85 31, 85 51 C 85 71, 69 86, 50 86 C 31 86, 15 71, 15 51 C 15 31, 30 16, 50 16 Z" fill={dark} opacity={0.45} />
      <Path d="M50 26 C 63 26, 75 37, 75 51 C 75 65, 63 76, 50 76 C 37 76, 25 65, 25 51 C 25 37, 37 26, 50 26 Z" fill={color} />
      {/* inner petal */}
      <Path d="M50 35 C 58 35, 65 42, 65 51 C 65 60, 58 67, 50 67 C 42 67, 35 60, 35 51 C 35 42, 42 35, 50 35 Z" fill={dark} opacity={0.5} />
      {/* spiral heart of the rose */}
      <Path d="M50 43 c 6 0, 10 4, 10 9 c 0 7,-6 12,-13 12 c -8 0,-14 -6,-14 -14 c 0 -9, 7 -16, 18 -16" stroke={dark} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* little leaves */}
      <Path d="M28 93 C 20 98, 11 98, 5 93 C 12 87, 22 87, 28 93 Z" fill="#8FAE8B" />
      <Path d="M72 93 C 80 98, 89 98, 95 93 C 88 87, 78 87, 72 93 Z" fill="#8FAE8B" />
    </Svg>
  );
}