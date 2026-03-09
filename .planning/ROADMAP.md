# Roadmap: DIST

## Overview

DIST is a focused, three-phase build. Phase 1 delivers the complete A-to-B measurement experience -- from Expo scaffold through GPS capture to distance display -- as the first vertical slice proving core value. Phase 2 layers on Live tracking mode using the same GPS and UI infrastructure. Phase 3 hardens the app with comprehensive error handling for all GPS failure modes, making it release-ready.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Foundation + A-to-B Measurement** - Scaffold Expo project, build visual design system, implement complete A-to-B distance measurement
- [ ] **Phase 2: Live Tracking Mode** - Add real-time distance tracking from a set origin point
- [ ] **Phase 3: Error Handling + Release Hardening** - Wire up all GPS error states and edge cases for release readiness

## Phase Details

### Phase 1: Foundation + A-to-B Measurement
**Goal**: User can open the app, tap to mark two GPS points, and read the straight-line distance between them
**Depends on**: Nothing (first phase)
**Requirements**: PERM-01, PERM-02, PERM-03, PERM-04, UI-01, UI-02, UI-03, UI-04, UI-05, UI-06, UI-07, UI-08, GPS-01, GPS-02, GPS-03, GPS-04, GPS-05, GPS-06, FMT-01, FMT-02, FMT-03, AB-01, AB-02, AB-03, AB-04, AB-05, AB-06, AB-07
**Success Criteria** (what must be TRUE):
  1. App launches on iOS/Android via Expo, requests foreground location permission, and displays a single screen with monospace font and the specified color scheme
  2. User can tap to capture Point A, then Point B, and sees coordinates with accuracy displayed for each
  3. Straight-line distance appears immediately when both points are set, formatted in metres or kilometres based on magnitude
  4. User can overwrite either point with a new capture and see the distance recalculate, or reset to clear everything
  5. Tab toggle is visible at top of screen with A-to-B selected by default and Live mode available (but not yet functional beyond placeholder)
**Plans**: 3 plans

Plans:
- [ ] 01-01-PLAN.md -- Scaffold Expo project, types, theme, utility functions with TDD tests
- [ ] 01-02-PLAN.md -- UI components (TabToggle, PointCard, Connector, ResultPanel) and GPS capture hook
- [ ] 01-03-PLAN.md -- MainScreen + App.tsx integration and on-device verification

### Phase 2: Live Tracking Mode
**Goal**: User can set an origin point and watch distance update in real time as they move
**Depends on**: Phase 1
**Requirements**: LIVE-01, LIVE-02, LIVE-03, LIVE-04, LIVE-05, LIVE-06, LIVE-07
**Success Criteria** (what must be TRUE):
  1. User can tap Start Tracking to capture origin and see their live distance from that origin updating as they move
  2. Origin coordinates and accuracy remain fixed for the session while current position updates in real time
  3. Max distance reached is tracked and displayed below the current distance
  4. User can tap Stop Tracking (red button) to freeze the last known distance, and Reset to clear everything
**Plans**: TBD

Plans:
- [ ] 02-01: TBD

### Phase 3: Error Handling + Release Hardening
**Goal**: App handles all GPS failure modes gracefully and is ready for App Store submission
**Depends on**: Phase 2
**Requirements**: ERR-01, ERR-02, ERR-03, ERR-04, ERR-05
**Success Criteria** (what must be TRUE):
  1. User sees a clear, specific message when location permission is denied, GPS times out, or position is unavailable
  2. In Live mode, user sees "GPS signal lost" if the watch drops, and the app recovers gracefully on signal return
  3. All error messages display in red below the result panel and auto-clear when the user retries
**Plans**: TBD

Plans:
- [ ] 03-01: TBD

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation + A-to-B Measurement | 0/3 | Planning complete | - |
| 2. Live Tracking Mode | 0/? | Not started | - |
| 3. Error Handling + Release Hardening | 0/? | Not started | - |
