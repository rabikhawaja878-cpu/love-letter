import type { ImageSourcePropType } from 'react-native';

export interface PhotoItem {
  id: string;
  source: ImageSourcePropType;
  caption?: string;
}

export const config = {
  girlfriendName: 'Kainat',

  // The 4-digit passkey for screen 6. Change it to anything you like.
  passkey: '1234',

  welcome: {
    title: 'This is for you, Kainat',
    button: 'Next',
  },

  loveQuestion: {
    title: 'Do you love me?',
    yes: 'Yes',
    no: 'No',
    // Shown under the title — cycles after every dodge of the "No" button.
    teasingCaptions: [
      'Nice try 😏',
      'The button is shy, just like you 🙈',
      'Catch me if you can! 💨',
      'Wrong answer… try the other one 😌',
      'Okay, now you are just being stubborn 😄',
    ],
  },

  roseIntro: {
    // how long (ms) the filled rose screen holds before fading out
    holdMs: 1200,
  },

  title: {
    line: 'From me to you.',
    subtitle: 'This is how much I love you.',
    hint: 'Tap or swipe up to continue',
  },

  poem: {
    lines: [
      'Your smile is my sunrise, your peace is my night,',
      'With your love I am home, everything feels right.',
    ],
    // Words that get the marker-highlight animation, and their colors.
    highlightedWords: {
      smile: '#FFD166',
      peace: '#A8E6CF',
      love: '#FF8FA3',
      home: '#BDB2FF',
    },
    continueLabel: 'Continue →',
  },

  passkeyScreen: {
    title: 'Enter Passkey',
    hint: 'A little gate, just for us 🔒',
  },

  unlocked: {
    text: '✓ Unlocked',
    // how long (ms) the confirmation shows before moving on
    durationMs: 1500,
  },

  gallery: {
    placeholderCaptions: [
      'Us',
      'Forever',
      'Always',
      'Smiles',
      'Moments',
      'Dreams',
      'Laughter',
      'You & Me',
    ],
    letterButton: '💌 Read our letter',
  },

  letter: {
    title: 'For You',
    backButton: '← Back',
    tapHint: 'Tap the letter to finish instantly',
    text: `Dear Kainat,

From the day you walked into my life, every ordinary moment has felt like a small celebration. Your laugh is my favorite sound, your name is my favorite word, and your happiness is my life's quiet mission.

Thank you for turning my worst days into stories we can laugh about, and my best days into memories I will keep forever. Loving you is the easiest thing I have ever done, and the thing I am most proud of.

Whatever comes our way, I promise to choose you. Again and again, in every lifetime.`,
  },

  closing: {
    line1: 'I will always love you',
    line2: 'From, your forever',
    replayButton: '↺ Replay',
  },

  signature: 'Forever yours ❤',

  // ── PHOTOS ──────────────────────────────────────────────────────────
  // Empty by default: the gallery then shows 8 code-drawn polaroid
  // placeholders. To add real photos, upload them to assets/photos/ and
  // list them here like this:
  //
  // photos: [
  //   { id: '1', source: require('../assets/photos/photo1.jpg'), caption: 'Our first photo' },
  //   { id: '2', source: require('../assets/photos/photo2.jpg'), caption: 'That evening' },
  // ],
  photos: [] as PhotoItem[],
};