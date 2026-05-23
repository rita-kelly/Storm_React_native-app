# AI Tools Disclosure

## Tools used

| Tool | Purpose |
|------|---------|
| **Cursor Agent (Claude)** | Project scaffolding, architecture, implementation of services/screens, tests, README, and documentation |

## AI-assisted portions

| Area | AI role | Human review |
|------|---------|--------------|
| `src/services/*` | Generated weather, storage, location, cloud sync modules | Should verify API field names against Open-Meteo docs |
| `src/components/*`, `src/hooks/*` | Generated reusable UI and hooks | — |
| `app/(tabs)/*` | Generated screen layouts and wiring | Test on device |
| `__tests__/weatherService.test.ts` | Generated unit tests | Run `npm test` |
| `README.md`, `docs/*` | Generated documentation | Fill submission PDF fields |

## Not AI-generated

- Expo template boilerplate (`create-expo-app` tabs template)
- Asset images from Expo template
- Your screen recording and GitHub repo setup
- Final submission PDF (candidate completes manually)

## Verification performed

- TypeScript strict mode
- Jest unit tests for weather utilities and mock data
- Manual run recommended: `npx expo start` on Android/iOS
