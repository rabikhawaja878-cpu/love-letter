import type { ImageSourcePropType } from 'react-native';

export interface PhotoItem {
  id: string;
  source: ImageSourcePropType;
  caption?: string;
}

export const config = {
  girlfriendName: 'Kainat',
  passkey: '25062002',

  voice: {
    welcome: 'This is for you, my dear Kainat.',
    loveQuestion: 'Do you love me?',
    noTeases: [
      'Hahaha! Ghalat jawab. Doosra button try karein.',
      'Hahaha! Aap ko mujh se pyaar karna parega. No chance to say no!',
      'Hahaha! Dekha? Yeh button bhi sharma gaya!',
      'Hahaha! Qismat mein sirf "Yes" likha hai!',
      'Hahaha! Ek hi option hai, meri jaan!',
    ],
    yesResponse: 'Yay! Mujhe pata tha! I love you too Kainat!',
    title: 'Mujh se, aap ke liye. Yeh hai mera pyaar.',
    poem: 'Aap ki muskurahat meri subah hai, aap ki sukoon meri raat hai. Aap ke pyaar se ghar lagta hai, sab kuch theek lagta hai.',
    passkeyIntro: 'Pehle passkey guess karein. Yeh aap ka unique number hai.',
    passkeyWrong1: 'Ghalat! Hint: yeh aap ki date of birth hai. Try it!',
    passkeyWrong2: 'Aray yaar, aap ki date of birth! Din pehle, phir month, phir saal.',
    unlocked: 'Unlocked! Chalein, aage chalte hain.',
    gallery: 'Yeh hain humari yaadein. Tap kar ke dekhein.',
    letterStart: 'میری جان، یہ خط صرف آپ کے لیے ہے۔',
    closing: 'Main hamesha aap se pyaar karoon ga. Hamesha ke liye, aap ka.',
  },

  welcome: {
    title: 'This is for you, Kainat',
    subtitle: 'a tiny app, with all my heart',
    button: 'Next',
  },

  loveQuestion: {
    title: 'Do you love me?',
    yes: 'Yes',
    no: 'No',
    teasingCaptions: [
      'Hahaha! Wrong answer 😏',
      'No chance to say no! 😄',
      'Even the button got shy 🙈',
      'Only "Yes" is written in your destiny 😌',
      'You have only one option, my love ❤',
    ],
  },

  roseIntro: {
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
    guessPrompt: 'First, guess the passkey — it is your unique number',
    hint: '8 digits',
  },

  unlocked: {
    text: '✓ Unlocked',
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
    title: 'آپ کے لیے',
    backButton: '← واپس',
    tapHint: 'Tap کریں — فوراً پورا خط',
    text: `میری پیاری کائنات،

جس دن سے آپ میری زندگی میں آئیں، ہر معمولی لمحہ ایک چھوٹا سا تہوار بن گیا۔ آپ کی ہنسی میری پسندیدہ آواز ہے، آپ کا نام میری پسندیدہ دعا ہے، اور آپ کی خوشی میری زندگی کا مقصد ہے۔

شکریہ کہ آپ نے میرے برے دنوں کو ایسی کہانیوں میں بدل دیا جن پر ہم ہنستے ہیں، اور اچھے دنوں کو ایسی یادوں میں جو میں ہمیشہ سنبھال کر رکھوں گا۔

جو بھی آئے، میں آپ کو چنوں گا۔ بار بار، ہر زندگی میں۔`,
  },

  closing: {
    line1: 'I will always love you',
    line2: 'From, your forever',
    replayButton: '↺ Replay',
  },

  signature: 'سدا آپ کا ❤',
  photos: [] as PhotoItem[],
};