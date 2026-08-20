# Wayk onboarding — React Native

High-fidelity recreation of [Wayk](https://www.wayk.com)’s onboarding, built as an Aragon.ai take-home. The source of truth was the product Loom plus App Store screenshots — not a pixel-perfect 3D clone, but the full flow, copy, and the charts/chrome that actually sell the product.

**Stack:** Expo SDK 57 · React Native 0.86 · TypeScript · `react-native-svg`

```
App.tsx           step → screen map; web phone frame (390×844)
src/store.tsx     step machine, answers, branching
src/ui.tsx        Screen, progress, option cards, CTA
src/screens.tsx   quiz + unique steps
src/Intro.tsx     sunrise intro
src/visuals.tsx   graphs, DNA, receipt, flags, laurel
src/pickers.tsx   iOS-style time wheel, signature pad
src/theme.ts      color / type / space
```

## How to run

```bash
npm install
npx expo start
```

Then Expo Go on a device, `a` for Android emulator, or `w` for web (the app is framed in a 390×844 phone shell).

## What I optimized for

Onboarding here is ~35 steps. A route per screen would be the wrong abstraction: most steps share the same chrome, and later copy depends on earlier answers (alarm time, mission, sound).

**One step machine, not 30 routes.** `STEPS` in `src/store.tsx` is the source of order. `next` / `back` are the only navigation API. Physical missions (Push Ups / Squats) insert setup + “why” screens; everything else skips them. Progress is derived from a subset of those steps so splash/intro/home don’t inflate the bar.

**Data-driven quiz, custom screens only where the video is unique.** `Choice` covers age, gender, feelings, etc. Graphs, the time wheel, signature, plan, and intro are the screens that actually had to be drawn.

**SVG over assets.** The groggy curve, compare timelines, gauge, DNA helix, and wake receipt are drawn so they scale and stay editable. Native SVG `width="100%"` is unreliable, so charts size from `onLayout`. Flag emojis blank out on Android emulators, so flags are drawn too.

**Expo, not bare RN.** The interview needs to run on a phone in minutes. No native modules that Expo Go can’t load.

## Intentional non-goals

These are in the product video / store shots and were left out on purpose:

- Real alarm audio and a native ATT prompt
- Camera Object Hunt
- Full Insights graph on home
- Pixel-identical 3D mascots — SVG/gradients are the right fidelity for RN in this timeframe
- Persistence, auth, payments

Signature is a local canvas. Apple/Google buttons are chrome only.

## Tradeoffs worth reading in code

| Decision | Why |
|---|---|
| `answersRef` in `next()` | Avoid a stale closure when the user taps Continue on the same tick as `setAnswer` |
| Custom time wheel, not `DateTimePicker` | Android’s clock dialog doesn’t match the iOS wheel in the video |
| Language sheet at ~58% height | Full-sheet lists don’t scroll; the video’s sheet does |
| Web phone frame | Reviewers on desktop still see a phone layout |

## Known gaps (more time)

- Persist answers and restore mid-flow
- Play CLASSIC/VIRAL sounds instead of a play-state UI
- Tests around `nextStep` / `prevStep` branching
- Reduce motion / Dynamic Type
- Real i18n (the language sheet is visual only)
