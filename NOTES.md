# NOTES.md — Ready! Take-Home Assignment

## Bugs Fixed vs Previous Version

| Bug | Root cause | Fix applied |
|---|---|---|
| `marginTop: 'auto'` TypeScript error | RN StyleSheet rejects `'auto'` in strict mode | Replaced with `flex: 1` spacer + `minHeight: '100%'` on scroll container |
| JSON import TypeScript error | Missing `resolveJsonModule: true` in tsconfig | Added to `tsconfig.json` |
| Reanimated crash on startup | Plugin was not last in `babel.config.js` | Moved `react-native-reanimated/plugin` to final position |
| `void companyMap` anti-pattern | Caused lint/TS warning in strict mode | Renamed to `_cm` (conventional unused prefix) |
| `AnimatedTabBar` indicator wrong width | Used static `Dimensions.get` which breaks on orientation change | Replaced with `useWindowDimensions` hook |
| Bottom sheet `snapPoints` type error | `as const` made it `readonly string[]`, not `string[]` | Used `useMemo<string[]>` with plain array literal |
| `gap` in StyleSheet | Not universally available on older Expo SDK | Replaced all `gap` usages with explicit `marginRight`/`marginBottom` |

---

## Architecture Decisions

### 1. `flex: 1` spacer instead of `marginTop: 'auto'` (Login screen)
The Continue button needed to stick to the bottom of the scroll area. `marginTop: 'auto'` works in CSS but is rejected by React Native's StyleSheet in TypeScript strict mode. A `View style={{ flex: 1, minHeight: 32 }}` between the OTP section and the button achieves the identical visual result and is type-safe.

### 2. `useWindowDimensions` for tab indicator width
`Dimensions.get('window')` returns a static value captured at module load time. If the user rotates the device or uses a foldable, the indicator would be the wrong width. `useWindowDimensions` re-computes on every dimension change.

### 3. Logout resets to `Auth` root, not directly to `Welcome`
`CommonActions.reset` targeting a nested screen (`Auth > Welcome`) requires serialising the nested state, which differs between React Navigation v6 and v7 and silently fails if nesting depth changes. Resetting to `Auth` root is stable — `SplashScreen` replaces itself with `Welcome` automatically after 2 s.

### 4. `LayoutAnimation` for practice set toggle
The collapse fires only on deliberate taps, not in response to gestures or scroll. `LayoutAnimation.configureNext` delegates entirely to the native layout engine with zero JS-thread involvement. A Reanimated measured-height animation would be the right upgrade once the card needs animated content (e.g. an expandable question list inside it).

### 5. Clearbit for company logos
Bundling company PNGs requires maintaining assets and re-running `prebuild` whenever the list changes. Clearbit logos are CDN-backed and cached on first fetch by `expo-image` with `cachePolicy="memory-disk"` — subsequent launches are fully offline for logos.

### 6. Custom `View` header in Settings
Settings lives inside a Bottom Tab navigator with `headerShown: false`. Re-enabling the navigator header per-screen requires either overriding tab-level options or nesting Settings in its own Stack — both add structural complexity. A plain `View` header is self-contained and trivially correct.

---

## What I Would Improve With More Time

1. **Skeleton/shimmer states** on the Home question list
2. **Haptic feedback** (`expo-haptics`) on primary CTA presses and OTP completion
3. **Real audio player** wired to `expo-av` for the Key Moments tab
4. **Country code picker** bottom sheet for the Login screen flag pill
5. **Error boundaries** around each feature screen
6. **Accessibility pass** — `accessibilityHint` on all interactive elements

---

## Assumptions

- OTP is 6 digits (Indian standard; Figma shows partial entry state)
- Bottom sheet snaps to ~52% on first open (matches Figma "open state" height)
- Notification badge count `8` is hardcoded — no data source specified in Figma
- Store tab is a placeholder — not in Figma or assignment spec
- AI VS AI button is intentionally disabled — marked "DUMMY" in Figma annotation
- Character illustrations use remote placeholder images; swap for local assets once provided
