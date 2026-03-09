# Requirements: DIST

**Defined:** 2026-03-09
**Core Value:** Measuring the straight-line distance between two GPS positions with zero friction -- tap, walk, read.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### A-to-B Mode

- [ ] **AB-01**: User can tap to capture Point A GPS position with coordinates and accuracy displayed
- [ ] **AB-02**: User can tap to capture Point B GPS position with coordinates and accuracy displayed
- [ ] **AB-03**: User sees straight-line distance calculated via Haversine as soon as both points are set
- [x] **AB-04**: User sees vertical dotted connector line between A and B cards that turns green when both set
- [ ] **AB-05**: User can tap either point again to overwrite with new position
- [ ] **AB-06**: User can reset to clear both points and result
- [x] **AB-07**: User sees loading state while GPS is acquiring position

### Live Mode

- [ ] **LIVE-01**: User can tap Start Tracking to capture origin and begin watchPosition updates
- [ ] **LIVE-02**: User sees origin coordinates and accuracy fixed for the tracking session
- [ ] **LIVE-03**: User sees current position updating in real time
- [ ] **LIVE-04**: User sees live distance from origin updating in real time
- [ ] **LIVE-05**: User sees max distance reached displayed below current distance
- [ ] **LIVE-06**: User can tap Stop Tracking to freeze last known distance (button is red while active)
- [ ] **LIVE-07**: User can reset to clear origin, position, and all distances

### GPS & Calculation

- [x] **GPS-01**: Distance calculated using Haversine formula (Earth radius 6371000m)
- [x] **GPS-02**: GPS uses high accuracy mode (enableHighAccuracy: true)
- [x] **GPS-03**: GPS timeout set to 10000ms, maximumAge 0, distanceFilter 1m for Live mode
- [x] **GPS-04**: Coordinates displayed to 6 decimal places
- [x] **GPS-05**: Accuracy displayed as +/-Xm rounded to nearest metre
- [x] **GPS-06**: Loading state shown during GPS acquisition (especially iOS cold start)

### Display Formatting

- [x] **FMT-01**: Distance < 1000m displayed as whole metres (e.g. "47 m")
- [x] **FMT-02**: Distance 1.00-99.99 km displayed with two decimal places (e.g. "3.47 km")
- [x] **FMT-03**: Distance 100+ km displayed as whole km (e.g. "143 km")

### UI & Visual Design

- [ ] **UI-01**: Single screen app with no navigation stack
- [x] **UI-02**: Tab toggle at top to switch between A-to-B and Live modes
- [x] **UI-03**: Monospace font (DM Mono or similar)
- [x] **UI-04**: Off-white background (#F7F7F2)
- [x] **UI-05**: Dark result panel (#1A1A1A) with white bold 56-64pt distance text
- [x] **UI-06**: Forest green (#2E7D32) for active/success states
- [x] **UI-07**: Distance number is the most visually dominant element on screen
- [x] **UI-08**: No bottom tab bar, no header navigation bar, generous vertical padding

### Error Handling

- [ ] **ERR-01**: Permission denied shows "Location permission denied. Please enable in Settings."
- [ ] **ERR-02**: GPS timeout shows "GPS timed out. Are you indoors?"
- [ ] **ERR-03**: Position unavailable shows "GPS unavailable. Try moving outdoors."
- [ ] **ERR-04**: Watch lost in Live mode shows "GPS signal lost."
- [ ] **ERR-05**: Errors display in red (#C62828) below result panel and auto-clear on retry

### Permissions & Platform

- [x] **PERM-01**: App requests foreground location permission only
- [x] **PERM-02**: iOS NSLocationWhenInUseUsageDescription set with privacy-focused message
- [x] **PERM-03**: No background location, motion, health, camera, or contacts permissions requested
- [x] **PERM-04**: Built with Expo (managed workflow) and TypeScript

## v2 Requirements

None identified -- the app is intentionally minimal.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Step counting / pedometer | Not a fitness app |
| Calorie or health tracking | Not a health app |
| User accounts or sign-in | No need for a local utility |
| Cloud sync or data storage | Privacy and simplicity |
| Social or sharing features | Not a social app |
| Maps display | Distance-only tool |
| Route recording / breadcrumb trails | Straight-line measurement only |
| Ads or in-app purchases | Clean experience |
| Onboarding screens or tutorials | App is self-explanatory |
| Personal data inputs (height, weight, gender) | Irrelevant to distance measurement |
| Background location tracking | Foreground-only by design |
| PWA build | Building native via Expo |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| AB-01 | Phase 1 | Pending |
| AB-02 | Phase 1 | Pending |
| AB-03 | Phase 1 | Pending |
| AB-04 | Phase 1 | Complete |
| AB-05 | Phase 1 | Pending |
| AB-06 | Phase 1 | Pending |
| AB-07 | Phase 1 | Complete |
| LIVE-01 | Phase 2 | Pending |
| LIVE-02 | Phase 2 | Pending |
| LIVE-03 | Phase 2 | Pending |
| LIVE-04 | Phase 2 | Pending |
| LIVE-05 | Phase 2 | Pending |
| LIVE-06 | Phase 2 | Pending |
| LIVE-07 | Phase 2 | Pending |
| GPS-01 | Phase 1 | Complete |
| GPS-02 | Phase 1 | Complete |
| GPS-03 | Phase 1 | Complete |
| GPS-04 | Phase 1 | Complete |
| GPS-05 | Phase 1 | Complete |
| GPS-06 | Phase 1 | Complete |
| FMT-01 | Phase 1 | Complete |
| FMT-02 | Phase 1 | Complete |
| FMT-03 | Phase 1 | Complete |
| UI-01 | Phase 1 | Pending |
| UI-02 | Phase 1 | Complete |
| UI-03 | Phase 1 | Complete |
| UI-04 | Phase 1 | Complete |
| UI-05 | Phase 1 | Complete |
| UI-06 | Phase 1 | Complete |
| UI-07 | Phase 1 | Complete |
| UI-08 | Phase 1 | Complete |
| ERR-01 | Phase 3 | Pending |
| ERR-02 | Phase 3 | Pending |
| ERR-03 | Phase 3 | Pending |
| ERR-04 | Phase 3 | Pending |
| ERR-05 | Phase 3 | Pending |
| PERM-01 | Phase 1 | Complete |
| PERM-02 | Phase 1 | Complete |
| PERM-03 | Phase 1 | Complete |
| PERM-04 | Phase 1 | Complete |

**Coverage:**
- v1 requirements: 40 total
- Mapped to phases: 40
- Unmapped: 0

---
*Requirements defined: 2026-03-09*
*Last updated: 2026-03-09 after roadmap creation*
