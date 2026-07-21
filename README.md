# Iron Log — Stronglifts 5×5 Tracker

A React Native (Expo) app for running the Stronglifts 5×5 program: alternating
Workout A (Squat / Bench / Row) and Workout B (Squat / Overhead Press /
Deadlift), automatic weight progression, automatic deload after 3 failed
attempts, and a plate calculator so you always know what to load per side.

## Run it

Requires [Node.js](https://nodejs.org) and the Expo Go app on your phone
(or an iOS/Android simulator).

```bash
npm install
npm start
```

This opens the Expo dev server. Scan the QR code with Expo Go (Android) or
the Camera app (iOS) to run it on your phone, or press `i` / `a` in the
terminal for a simulator.

## How it works

- **Today tab** — shows your next scheduled workout (A or B) with current
  working weights and a plate-by-plate loading diagram.
- **Start Workout** — log each set by tapping how many reps you actually got
  (0 through the target). A rest timer pops up after each set (1:30 / 3:00 /
  5:00 presets — Stronglifts recommends 3–5 min between working sets).
- **Finish Workout** — once every set is logged, the app applies Stronglifts'
  progression rules automatically:
  - Hit all reps on a lift → **+5 lb / +2.5 kg** next time (squat, bench,
    row, overhead press) or **+10 lb / +5 kg** (deadlift).
  - Miss any rep → weight stays the same next time.
  - Miss **3 sessions in a row** on the same lift → automatic **10% deload**.
- **History tab** — current working weight per lift and a log of every past
  session.
- **Settings tab** — switch units (lb/kg), set your bar weight, manually
  adjust any lift's current weight, export/import a backup of your data, and
  reset all progress.

## Backing up your data

Since everything is stored locally with no account or cloud sync, Settings →
**Export Data** opens the share sheet with your full weights + history as
text — save it to Notes, email it to yourself, whatever's convenient. To
restore it (e.g. after reinstalling), paste that text into the **Restore
from backup** box in Settings and tap Import. Importing replaces your
current data, so it'll ask you to confirm first.

Worth doing before installing an updated build — installing a new build over
an existing one (same package name) normally preserves your data automatically,
but this gives you a copy just in case.

## SDK version

This project targets **Expo SDK 54** (React Native 0.81, React 19.1), which
matches the current Expo Go app. `package.json` is already updated to the
right versions, but once you have the project somewhere with internet access,
run these to make sure everything is fully in sync before building:

```bash
npm install
npx expo install --fix   # aligns any remaining deps to SDK 54's expected versions
npx expo-doctor          # flags any compatibility issues
```

One thing already accounted for: `@react-native-async-storage/async-storage`
is pinned to `2.2.0` — the 3.x releases of that package are currently broken
on SDK 54+, so don't let anything auto-upgrade it past 2.2.0.

Another gotcha: most `expo-*` packages version themselves to match the SDK
number (e.g. `expo-status-bar` is in the `3.x` range for SDK 54), but a few
don't — `expo-splash-screen` is one of them (it's independently versioned,
`31.x` as of this writing). If `npm install` ever throws `ETARGET` on an
`expo-*` package, that's what happened: the pinned version in `package.json`
doesn't exist. Running `npx expo install <package-name>` (no version
specified) always fetches whatever version is actually correct for your
installed SDK, which is the most reliable fix.

If you'd ever jumped multiple SDKs on a more complex app, Expo recommends
upgrading one version at a time (51→52→53→54) rather than skipping straight
there, since it's easier to isolate what broke. For a small project like this
one with no custom native modules, going straight to 54 is low-risk and is
what's reflected here.

## Building a standalone APK (no Expo Go needed)

This project includes `eas.json` with a `preview` profile that produces an
installable `.apk` instead of the Play Store's `.aab` format. Requires a free
[expo.dev](https://expo.dev) account and internet access (the build itself
runs on Expo's servers — you don't need Android Studio or a powerful machine).

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

This can be run from Termux on an Android phone with no computer involved, or
by connecting the project's GitHub repo directly in the expo.dev dashboard and
triggering the build from there (fully browser-based, no terminal needed).
When the build finishes you'll get a `.apk` download link — open it on the
phone and install it directly (enable "install unknown apps" if prompted).

## App icon & splash screen

`assets/icon.png`, `assets/adaptive-icon.png`, and `assets/splash-icon.png` hold
the app's mark: a barbell with a wood log standing in for the bar, gold
plates on each end. `adaptive-icon.png` is the Android adaptive-icon
foreground (transparent background, content kept inside the safe zone so it
isn't clipped by circular/squircle icon masks); `icon.png` is the flat,
opaque icon used everywhere else. `splash-icon.png` pairs the same mark with
the "IRON LOG" wordmark for the launch screen.

**Important:** Expo Go can't preview the splash screen accurately — it shows
your app icon while loading instead, and development builds have their own
splash screen that can conflict with this config. To actually see it, build
with `eas build --profile preview` (the same command used for the shareable
APK) and check the installed app.

## Data storage

Everything is stored locally on-device with AsyncStorage — no account, no
network calls, no backend. If you clear the app's storage or reinstall, your
history resets. Wiring this up to a backend/sync layer later would mean
swapping out `src/storage.js` for API calls; the rest of the app doesn't
need to change.

## Customizing available plates

Available plates (used by the plate calculator) are defined in
`src/storage.js` under `DEFAULT_STATE.availablePlates`. Edit that array to
match the plates you actually have — e.g. if your gym doesn't have 35s, remove
them, and the calculator will fall back to smaller plates.

## Project structure

```
App.js                        Root component, tab switcher, top-level state
src/theme.js                  Colors, type scale (plate-color palette)
src/storage.js                AsyncStorage load/save, default program state
src/logic/program.js          Workout definitions, progression + deload rules
src/logic/plates.js           Plate-per-side calculator
src/components/
  PlateBreakdown.js            Text-only "what to load per side" line
  RepsRow.js                   Compact tap-to-cycle rep logger, one dot per set
  RestTimer.js                 Countdown timer between sets
src/screens/
  HomeScreen.js                Next workout preview
  WorkoutScreen.js             Active session logging
  HistoryScreen.js             Past sessions + current weights
  SettingsScreen.js            Units, bar weight, manual weight edits, reset
```
