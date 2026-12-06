# Jonaki Kids Android / Play Store release plan

## Current project baseline

Jonaki Kids is an Expo Router / React Native app using Expo SDK 58. The Android identifier currently comes from `app.config.ts`; before the first production build, keep one permanent, globally unique package name and do not change it after publishing. The app must keep `assets/images/icon.png`, `splash-icon.png`, adaptive icon layers, and the Deep Plum native splash branding.

The lesson engine is offline-first: the content pack is bundled in `data/content-packs/core.json`, and progress is stored in AsyncStorage under the versioned key `jonaki.progress.v1`. No network request is needed to open a lesson or resume progress.

## Required configuration before production

1. Choose a permanent Android package name, for example `com.kodolidraw.jonakikids`, after checking that it is not already used in Google Play. Set the same identifier in `app.config.ts` under `android.package`. Keep the iOS identifier separate if iOS is later added.
2. Set a real store-facing `name`, `slug`, `version`, icon, splash icon, and adaptive icon assets. Increase the user-facing `version` for each store release.
3. Keep the Android developer-facing build number unique. `eas.json` uses Expo's remote version source and `production.autoIncrement: true`, so EAS manages `android.versionCode` after the initial value is established.
4. Confirm the Expo SDK and EAS build image support the Google Play target API required on the submission date. As of August 31, 2026, Google Play requires new apps and updates to target Android 16 / API 36 or higher. If this SDK 58 project does not build with API 36, upgrade Expo first; do not force an unsupported target in `app.config.ts`.
5. Review permissions. Jonaki's learning MVP should request only permissions required by shipped features. Microphone, notifications, video, and other permissions should be removed from native configuration until their corresponding parent-approved feature is implemented.
6. Add a public privacy policy URL and complete the Play Console Data safety form. Offline-only lesson content does not remove the need to disclose any account, analytics, crash-reporting, audio, or parental-control data added later.
7. Test Bengali fonts, audio, back navigation, safe areas, small Android screens, and cold-start behavior in a release-like APK. Web Preview and Expo Go do not verify all native behavior.

## One-time accounts and credentials

- Create a Google Play Developer account and a Play Console app.
- Create or let EAS create the Android signing keystore. Keep the keystore and recovery information protected.
- For automated submission, create a Google service account with the minimum Play Console permissions required for the app, then upload its JSON key to Expo's Android service credentials. Never commit that JSON key to GitHub.
- Sign in to Expo with `eas login`, and verify the account with `eas whoami`.

## Build and internal-test sequence

```sh
pnpm install --frozen-lockfile
npx expo install --check
npx expo-doctor@latest
pnpm check
pnpm lint
pnpm exec eas-cli@latest build:configure
pnpm exec eas-cli@latest build --platform android --profile preview
```

Install the resulting APK on physical Android devices. For Play Console testing, use the production profile, which creates an Android App Bundle:

```sh
pnpm exec eas-cli@latest build --platform android --profile production
pnpm exec eas-cli@latest submit --platform android --profile production
```

The repository's submission profile is deliberately set to the `internal` track with `releaseStatus: draft`; it does not roll a build directly to public production. Promote it through Play Console only after completing the store listing, policy declarations, testing, and review requirements.

## Content-pack release rules

- Increment `version` when a content pack changes and keep `schemaVersion` for structural migrations.
- Keep lesson IDs and exercise IDs stable once released. Add new IDs rather than reusing an old ID for different learning content.
- Do not store secrets or remote URLs as required lesson data. Each lesson must remain usable from the bundled JSON.
- Add a migration when the progress schema changes. Never silently reinterpret an existing progress record.
- Test both `paths.bn` and `paths.en` from a fresh install and from a device with existing progress.
- If future content downloads are added, verify signatures, atomic replacement, disk limits, rollback, and a bundled fallback pack before enabling them.

## Release gates

Before submitting to Google Play, confirm: the package name is permanent; the app version and build number are unique; the Android App Bundle builds successfully; the signing credentials are backed up; the target API meets Google's current policy; the privacy policy and Data safety form are complete; child-directed and Families policy requirements have been reviewed; ads and analytics are absent or disclosed; Bengali and English paths work offline; and the internal-test build has been exercised on physical Android devices.
