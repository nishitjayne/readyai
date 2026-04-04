# Ready! — React Native App

AI-powered interview practice app built with React Native and Expo. It features a rich, dynamic UI with a Duolingo-style learning path and interactive popovers.

---

## Setup (run these in order, once)

```bash
# 1. Install all JS dependencies
npm install

# 2. Generate native android/ and ios/ folders
npx expo prebuild --clean

# 3a. Run on Android (emulator must be open in Android Studio)
npm run android

# 3b. Run on iOS (Mac only, Xcode required)
npx expo run:ios
```

> **First build takes 5–15 minutes.** Subsequent runs after the native app is installed:
> ```bash
> npm run android   # or: npx expo run:ios
> ```

---

## If you hit a build error

```bash
# Full clean rebuild
npm install
npx expo prebuild --clean
npm run android
```

---

## Screens

| Screen | How to reach it |
|---|---|
| Splash | App launch |
| Welcome | Auto after 2 s |
| Login | "Let's go" button |
| Home | Any 10-digit phone + any 6-digit OTP → Continue |
| Session Result | Tap a question node on path, then click FEEDBACK |
| Settings | Settings tab in bottom bar |
| Logout | Settings → Log out |

---

## Project Structure

```
src/
├── components/ui/          # ReadyLogo — shared across screens
├── features/
│   ├── auth/               # Splash · Welcome · Login
│   ├── home/               # Home + Duolingo-style Path Nodes + Inline Popover
│   ├── session-result/     # Segmented Tabs + Overlapping Headers
│   └── settings/           # Profile screen + Promo Card
├── navigation/             # Root · Auth · Main navigators + types
├── theme/                  # colors · spacing · typography
└── mock-data/              # Local JSON (no backend)
```

See `NOTES.md` for all trade-off decisions and assumptions.
