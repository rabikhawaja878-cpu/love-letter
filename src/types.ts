import type { ImageSourcePropType } from 'react-native';

export type GalleryPhoto = {
  id: string;
  source: ImageSourcePropType;
  caption: string;
};