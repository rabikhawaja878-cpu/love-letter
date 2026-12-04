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
    welcome: 'Yeh sirf aap ke liye hai, meri pyari Kainat.',
    loveQuestion: 'Kya aap mujh se pyaar karti hain?',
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
    letterStart: 'Meri jaan, yeh khat sirf aap ke liye hai.',
    closing: 'Main hamesha aap se pyaar karoon ga. Hamesha ke liye, aap ka.',
  },

  welcome: {
    title: 'یہ آپ کے لیے ہے، کائنات',
    subtitle: 'ایک چھوٹا سا تحفہ، سارے دل کے ساتھ',
    button: 'آگے',
  },

  loveQuestion: {
    title: 'کیا آپ مجھ سے پیار کرتی ہیں؟',
    yes: 'ہاں',
    no: 'نہیں',
    teasingCaptions: [
      'Hahaha! Ghalat jawab 😏',
      'No chance to say no! 😄',
      'Button bhi sharma gaya 🙈',
      'Sirf "ہاں" likha hai qismat mein 😌',
      'Ek hi option hai meri jaan ❤',
    ],
  },

  roseIntro: {
    holdMs: 1200,
  },

  title: {
    line: 'مجھ سے، آپ کے لیے۔',
    subtitle: 'یہ ہے میرا پیار۔',
    hint: 'Tap ya swipe up karein',
  },

  poem: {
    lines: [
      'آپ کی مسکراہٹ میری صبح ہے، آپ کی سکون میری رات ہے،',
      'آپ کے پیار سے گھر لگتا ہے، سب کچھ ٹھیک لگتا ہے۔',
    ],
    highlightedWords: {
      مسکراہٹ: '#FFD166',
      سکون: '#A8E6CF',
      پیار: '#FF8FA3',
      گھر: '#BDB2FF',
    },
    continueLabel: 'آگے →',
  },

  passkeyScreen: {
    title: 'پاس کیڈ',
    guessPrompt: 'پہلے guess کریں — یہ آپ کا unique number ہے',
    hint: '8 digits',
  },

  unlocked: {
    text: '✓ Unlocked',
    durationMs: 1500,
  },

  gallery: {
    placeholderCaptions: [
      'ہم',
      'ہمیشہ',
      'سدا',
      'مسکراہٹ',
      'لمحے',
      'خواب',
      'ہنسی',
      'آپ اور میں',
    ],
    letterButton: '💌 خط پڑھیں',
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
    line1: 'میں ہمیشہ آپ سے پیار کروں گا',
    line2: 'سدا کے لیے، آپ کا',
    replayButton: '↺ دوبارہ',
  },

  signature: 'سدا آپ کا ❤',
  photos: [] as PhotoItem[],
};