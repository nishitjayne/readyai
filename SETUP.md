# SETUP.md — Exact Steps To Run This App

## What Was Wrong (from your error screenshots)

| Screenshot time | Error | Root cause | Fixed by |
|---|---|---|---|
| 9:13 | `Cannot find module 'react-native-worklets/plugin'` | reanimated 3.10.x needs a separate `worklets-core` package | Pinned reanimated to `3.6.2` |
| 9:19 | `Duplicate plugin/preset detected` | babel-preset-expo auto-adds reanimated plugin + we also added it manually | Removed manual plugin from babel.config.js |
| 9:25 | `RNGestureHandlerModule could not be found` | Native binary not rebuilt after installing gesture-handler | Full `prebuild --clean` required |
| 9:21–10:04 | `TypeError: Cannot read property 'S' of undefined` | Reanimated not initialized because babel plugin conflicts above | All 3 fixes combined |

---

## Step-by-step Commands (run in this EXACT order)

Open a terminal, `cd` into the `ready-clean` folder, then:

### Step 1 — Delete any old node_modules and caches
```bash
rmdir /s /q node_modules        # Windows
# OR on Mac/Linux:
rm -rf node_modules

rmdir /s /q android             # Windows
rmdir /s /q ios                 # Windows
# OR on Mac/Linux:
rm -rf android ios
```

### Step 2 — Install dependencies
```bash
yarn
```
> This installs `react-native-reanimated@3.6.2` (not 3.10.x) which avoids the worklets-core issue entirely.

### Step 3 — Prebuild (generates native Android/iOS folders)
```bash
npx expo prebuild --clean
```
> This is the step that fixes the `RNGestureHandlerModule` error. It bakes gesture-handler into the native binary.

### Step 4 — Run on Android (emulator must be open)
```bash
npx expo run:android
```
> First build: 5–15 minutes. Subsequent runs: 30–60 seconds.

---

## If you still see errors after following the above

### Clear Metro bundler cache
```bash
npx expo start --clear
```
Then press `a` to open on Android.

### Full nuclear reset
```bash
rmdir /s /q node_modules android ios    # Windows
rm -rf node_modules android ios          # Mac/Linux
yarn
npx expo prebuild --clean
npx expo run:android
```

---

## Libraries installed (all compatible with Expo SDK 51)

| Library | Version | Why this version |
|---|---|---|
| `expo` | `~51.0.28` | LTS stable |
| `react-native` | `0.74.5` | Bundled with SDK 51 |
| `react-native-reanimated` | `3.6.2` | Pinned — 3.10.x requires separate `worklets-core` package causing the errors you saw |
| `react-native-gesture-handler` | `~2.16.1` | Required by bottom-sheet |
| `@gorhom/bottom-sheet` | `^4.6.4` | Works with reanimated 3.x |
| `@shopify/flash-list` | `1.6.3` | Pinned stable |
| `expo-image` | `~1.12.15` | SDK 51 compatible |
| `@react-navigation/native` | `^6.1.17` | Stable v6 |
| `babel-plugin-module-resolver` | `^5.0.2` | Enables `@/` imports |

---

## What each screen does

| Flow | How to reach it |
|---|---|
| Splash | App opens → logo shows 2 seconds |
| Welcome | Auto after splash |
| Login | Tap "Let's go" → type any 10 digits → type any 6 OTP digits → tap Continue |
| Home | After login → see question list → tap any card for bottom sheet |
| Session Result | Inside bottom sheet → tap FEEDBACK |
| Settings | Bottom tab bar → Settings |
| Logout | Settings → Log out → returns to Splash |
