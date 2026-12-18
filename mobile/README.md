# Fitpal mobile app

The mobile app uses Expo, Expo Router, HeroUI Native, and Uniwind for Tailwind CSS v4. It loads Onest weights 400, 500, 600, and 700 for UI text and Fraunces 600 for display. The Deep End color tokens and fonts live in `src/global.css` as the HeroUI Native theme, with light and dark variants.

## Start the app

Install dependencies with `npm install`, then start Metro with `npm start`.
Because this project uses native modules, install a development build on your device or simulator first.

## Build a development client

1. Install the EAS CLI with `npm install --global eas-cli`.
2. Sign in with `eas login`.
3. Build Android with `npm run build:development:android` or iOS with `npm run build:development:ios`.
4. Install the build, then run `npm start` to connect Metro.

This app is linked to the Expo project [@adnatecodes/fitpal](https://expo.dev/accounts/adnatecodes/projects/fitpal). Use `npm run build:development:simulator` for an iOS simulator build.
Rebuild the development client after adding native packages or changing their Expo config plugins.

The app identifiers use `com.adexcodez.fitpal`. Change them in `app.json` before publishing if you need a different Android package name or iOS bundle identifier.

## Project structure

- `src/app/` contains Expo Router screens.
- `src/global.css` loads Tailwind, Uniwind, and HeroUI Native styles.
- `app.json` contains Expo app metadata and native identifiers.
- `eas.json` contains development, preview, and production build profiles.
