# DIST — GPS Distance Metre

## What This Is

DIST is a no-frills GPS distance app for iOS and Android. Mark Point A, walk to Point B, read the straight-line distance in metres or kilometres. Two modes: A→B snapshot measurement and Live real-time tracking from an origin. No accounts, no ads, no step counting, no health data — just GPS distance.

## Core Value

Measuring the straight-line distance between two GPS positions with zero friction — tap, walk, read.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] A→B mode: tap to capture two GPS positions and display straight-line distance
- [ ] Live mode: set origin, watch distance update in real time, track max distance
- [ ] Single screen with tab toggle between modes
- [ ] Haversine formula for great-circle distance calculation
- [ ] GPS accuracy (±Xm) displayed alongside all coordinates
- [ ] Smart distance formatting (m < 1000, km to 2dp < 100km, whole km above)
- [ ] Coordinates displayed to 6 decimal places
- [ ] High-accuracy GPS with appropriate timeout and loading states
- [ ] Error handling for permission denied, timeout, unavailable, signal lost
- [ ] Minimal monospaced visual design (DM Mono, off-white bg, dark result panel, green accents)
- [ ] Foreground location permission only — no background, no motion, no health

### Out of Scope

- Step counting / pedometer — not a fitness app
- Calorie or health tracking — not a health app
- User accounts or sign-in — no need
- Cloud sync or data storage — privacy, simplicity
- Social or sharing features — not social
- Maps display — distance only, no visual map
- Route recording or breadcrumb trails — straight-line only
- Ads or in-app purchases — clean experience
- Onboarding screens or tutorials — too simple to need them
- Height, weight, gender, personal data inputs — irrelevant
- Background location — foreground only
- PWA build — building native via Expo

## Context

- Building as a React Native app via Expo (managed workflow) with TypeScript
- expo-location for GPS access
- Single screen app — no navigation stack needed
- State managed with useState/useRef — no external state library
- StyleSheet API for styling (or NativeWind)
- EAS Build for native distribution
- GPS accuracy on smartphones is typically 3–5m in open sky
- iOS cold-start GPS warm-up can take 5–10 seconds

## Constraints

- **Platform**: React Native via Expo managed workflow — no bare workflow
- **Permissions**: Foreground location only — must not request background, motion, health, camera, or contacts
- **GPS Config**: enableHighAccuracy: true, timeout: 10000ms, maximumAge: 0, distanceFilter: 1m (Live mode)
- **iOS**: NSLocationWhenInUseUsageDescription must explain distance-only usage
- **UI**: Single screen, no navigation, no bottom tab bar, no header bar
- **Font**: DM Mono or similar monospace
- **Colors**: Background #F7F7F2, active #2E7D32, result panel #1A1A1A, result text white 56–64pt bold, error #C62828

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Expo (React Native) over PWA | App Store distribution, native GPS performance | — Pending |
| Haversine over Vincenty | Accurate to 0.5% under 100km, simpler implementation | — Pending |
| No external state library | App is simple enough for useState/useRef | — Pending |
| No navigation library | Single screen app, tabs are just local state | — Pending |

---
*Last updated: 2026-03-09 after initialization*
