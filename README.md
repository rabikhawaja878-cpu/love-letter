# Love Letter 💌

An interactive romantic digital love letter for Kainat.

Built with React Native + Expo (SDK 51, TypeScript). Portrait only, Android APK built automatically by GitHub Actions on every `v*` tag.

## Screens
1. **This is for you** — opening title
2. **Do you love me?** — with a runaway "No" button
3. **Rose shower** — falling SVG roses
4. **Title card** — "From me to you."
5. **Poem card** — with marker highlights
6. **Passkey** — 4-digit keypad (default `1234`)
7. **Unlocked** — short confirmation
8. **Gallery** — polaroid photos (code-drawn placeholders until you add your own)
9. **Love letter** — typewriter letter
10. **Closing** — "I will always love you" + replay

## Editing all content
Every word, the passkey, captions, poem, letter and photo list lives in **`src/config.ts`**. Open that file and edit — no other code changes needed.

## Adding real photos
1. Upload photos to `assets/photos/` in the repo (e.g. `photo1.jpg`).
2. In `src/config.ts`, replace the empty `photos: []` with:
   ```ts
   photos: [
     { id: '1', source: require('../assets/photos/photo1.jpg'), caption: 'Our first photo' },
   ],
   ```

## Building the APK
Push a tag starting with `v` (e.g. `v1.0.0`) — via **Releases → Create a new release** — and GitHub Actions builds `LoveLetter-v1.0.0.apk` and attaches it to the release. You can also run the workflow manually from the **Actions** tab.

The APK is signed with the default debug-style Expo signing key generated during prebuild, so it installs on any normal phone (tap "Install anyway" if Play Protect asks).