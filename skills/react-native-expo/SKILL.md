---
name: react-native-expo
description: React Native (Expo, TypeScript) conventions, structure and commands for Android and iOS apps. Use when the project stack is React Native.
---

# React Native (Expo + TypeScript)

## Structure
```
app/              # Expo Router screens (file-based routing)
src/
  components/ features/<name>/ hooks/ services/ store/ theme/ utils/
assets/
__tests__/
```

## Conventions
- TypeScript strict mode. Functional components and hooks only.
- Server state: TanStack Query. Client state: Zustand (or Redux Toolkit if CLAUDE.md says so).
- One API client module; typed responses. Validate external data (zod).
- Styling through a theme object / StyleSheet; no inline magic numbers. Support dark mode and dynamic font sizes.
- Use FlatList/FlashList for long lists; memoize list items.
- Secrets: never in the bundle. Tokens in expo-secure-store, not AsyncStorage.
- i18n via i18next or expo-localization.

## Commands
- Install: `npm install` (or the lockfile's package manager)
- Run: `npx --no-install expo start`; Android `npx --no-install expo run:android`; iOS `npx --no-install expo run:ios` (macOS only)
- Type check: `npx --no-install tsc --noEmit`; lint: `npx --no-install eslint .`
- Test: `npx --no-install jest` (React Native Testing Library); e2e: Maestro or Detox
- Build/release: `eas build --platform android|ios`; updates: `eas update`

## Pitfalls
- Native modules outside Expo's set need a dev build, not Expo Go.
- iOS builds need macOS or EAS cloud builds.
- Avoid heavy work on the JS thread; watch re-renders.
- Handle permissions at runtime and explain why they're requested.
