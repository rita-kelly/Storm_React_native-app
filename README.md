# Storm Chaser — Speer Technologies Mobile Assessment

React Native (Expo) app for storm-chasing hobbyists: live weather by GPS, storm photo documentation with metadata, local persistence, and tab navigation.

## Tech stack

| Layer | Choice |
|-------|--------|
| UI | React Native + Expo SDK 56 |
| Navigation | Expo Router (file-based tabs) |
| Weather API | [Open-Meteo](https://open-meteo.com/) (free, no API key) |
| Persistence | `@react-native-async-storage/async-storage` |
| Location / camera | `expo-location`, `expo-image-picker` |
| Maps | `react-native-maps` |
| Android build | **Gradle** via `expo prebuild` → `android/` |

## Architecture

**Feature-oriented layering** (lightweight clean architecture):

```
app/(tabs)/          → screens (presentation)
src/hooks/           → view-model state (useWeather, useStormRecords)
src/services/        → API, storage, location, cloud stub
src/components/      → reusable UI (Card, MetricRow, WeatherCard, Skeleton)
src/types/           → domain models
```

Data flows: **Screen → Hook → Service → External I/O**

## Features implemented

### Required

1. **Weather view** — Fetches Open-Meteo data for device GPS; shows temperature, wind, precipitation, humidity, pressure; **Not found** and error states with retry/demo fallback.
2. **Storm documentation** — Camera/gallery capture; metadata: storm type, notes, auto date/time, coordinates, embedded weather snapshot.
3. **Persistence** — `StormRecord` model stored in AsyncStorage; history list with delete.
4. **Navigation** — 4 tabs: Weather, Document, History, Map.

### Senior / bonus

- 7-day **forecast** strip on Weather tab  
- **Map** markers for saved storms  
- **Offline** — cached records; demo/mock weather when API/location fails  
- **Dark mode** — `userInterfaceStyle: automatic` + themed components  
- **Skeleton** loaders while weather loads  
- **Pull to refresh** on Weather and History  
- **Cloud sync stub** — `src/services/cloudSyncService.ts` (no keys committed)

## Getting started

```bash
cd storm-chaser
npm install
npm test
npx expo start
```

### Android (Gradle)

```bash
npm run prebuild:android
cd android
./gradlew assembleDebug   # Windows: gradlew.bat assembleDebug
```

Or: `npm run android` (runs prebuild + installs on device/emulator).

### Permissions

Grant **location** and **camera** on a physical device for full functionality. Emulator: set a mock location in Android Studio.

## Project structure

```
app/(tabs)/index.tsx      Weather
app/(tabs)/document.tsx   Capture + metadata form
app/(tabs)/history.tsx    Saved storms
app/(tabs)/map.tsx        Map markers
src/services/             weatherService, storageService, locationService, cloudSyncService
src/hooks/                useWeather, useStormRecords
__tests__/                Jest unit tests
```

## Testing

```bash
npm test
```

Includes unit tests for weather code mapping, mock weather, and optional live Open-Meteo integration test.

## Submission checklist

- [ ] Private GitHub repo — invite `developer@speer.io`
- [ ] Screen recording (20–40s) on Google Drive (public link)
- [ ] PDF with: name, assessment type, repo link, video link, time log
- [ ] See `docs/AI_DISCLOSURE.md` and `docs/TIME_LOG.md`

## Implementation decisions

- **Open-Meteo** over weather.gov for simpler JSON and no rate-limit signup.
- **expo-image-picker** instead of raw `expo-camera` for faster camera UX and gallery fallback on simulators.
- **AsyncStorage** over SQLite for assessment scope; records are small JSON blobs.
- **Mock/demo weather** when location or network fails so graders can still demo the UI.

## Candidate notes

Replace placeholders in `docs/SUBMISSION.md` with your full name, GitHub URL, and video link before submitting.
