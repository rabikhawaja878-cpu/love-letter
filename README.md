# Love Letter 💌 — for Kainat

An interactive romantic digital love letter. React Native + Expo (SDK 51, TypeScript). Portrait, Android. GitHub Actions builds an APK on pushes to `main` or when manually run.

## Screens
1. This is for you → 2. Who is the most beautiful? → 3. Do you love me? (runaway No) → 4. Rose shower → 5. From me to you → 6. Poem → 7. Passkey (25062002) → 8. Unlocked → 9. Gallery → 10. Love letter → 11. Closing

## Change media WITHOUT touching code
Upload files on GitHub, then **Actions → Build APK Only → Run workflow**. Install the downloaded APK over the old one.

- **assets/gallery/** — photos. Order with `01-`, `02-`… Caption: `01-Our first trip.jpg` → caption "Our first trip". Hide: start name with `_`.
- **assets/beauty/** — exactly two pictures: `left.jpg` and `right.jpg` (png/webp also fine).
- **assets/sounds/** — one sound: `no.mp3` (wav/m4a/ogg also fine), 1–2 seconds.
- **assets/icon.png** (optional) — 1024×1024 app icon. If missing, a default rose icon is generated during build.
- **assets/splash.png** (optional) — 1284×2778 splash image.

The app is named **Kainat** on the phone. The workflow uploads an APK artifact for 14 days; it does not create a GitHub Release or tag.

## Local run
`npm install --legacy-peer-deps` then `npm start` (prestart auto-runs `node scripts/generate-media.js`).
