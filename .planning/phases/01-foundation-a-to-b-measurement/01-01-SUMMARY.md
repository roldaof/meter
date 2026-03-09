---
phase: 01-foundation-a-to-b-measurement
plan: 01
subsystem: foundation
tags: [expo, typescript, haversine, gps, tdd, jest]

# Dependency graph
requires: []
provides:
  - Expo SDK 55 project scaffold with DIST branding
  - GPSPoint and TabMode type definitions
  - COLORS, FONTS, SIZES theme constants
  - haversineDistance pure utility function
  - formatDistance three-tier formatting utility
  - formatCoords and formatAccuracy formatting utilities
  - Jest test infrastructure with jest-expo preset
affects: [01-02, 01-03, 02-01]

# Tech tracking
tech-stack:
  added: [expo@55, expo-location, expo-font, expo-splash-screen, "@expo-google-fonts/dm-mono", jest-expo, "@testing-library/react-native"]
  patterns: [haversine-distance-calculation, three-tier-distance-formatting, tdd-red-green]

key-files:
  created:
    - app.json
    - jest.config.js
    - src/types/index.ts
    - src/constants/theme.ts
    - src/utils/haversine.ts
    - src/utils/formatDistance.ts
    - src/utils/formatCoords.ts
    - src/utils/__tests__/haversine.test.ts
    - src/utils/__tests__/formatDistance.test.ts
    - src/utils/__tests__/formatCoords.test.ts
  modified:
    - package.json
    - tsconfig.json

key-decisions:
  - "Used --legacy-peer-deps for @testing-library/react-native due to react-test-renderer peer dep conflict with React 19.2"
  - "Scaffolded into temp directory and moved files since create-expo-app requires empty directory"

patterns-established:
  - "TDD red-green cycle: write failing tests first, then implement"
  - "Pure utility functions with comprehensive test coverage"
  - "Theme constants as frozen objects (as const)"

requirements-completed: [PERM-02, PERM-03, PERM-04, UI-03, UI-04, UI-06, GPS-01, GPS-04, GPS-05, FMT-01, FMT-02, FMT-03]

# Metrics
duration: 5min
completed: 2026-03-09
---

# Phase 1 Plan 01: Scaffold & Foundation Summary

**Expo SDK 55 project with haversine distance, three-tier distance formatting, and coordinate formatting utilities -- all TDD-tested with 26 passing tests**

## Performance

- **Duration:** 5 min
- **Started:** 2026-03-09T01:29:08Z
- **Completed:** 2026-03-09T01:34:29Z
- **Tasks:** 2
- **Files modified:** 14

## Accomplishments
- Expo blank-typescript project scaffolded with SDK 55, DIST branding, and expo-location plugin configured with privacy-focused permission message
- Three pure utility modules (haversine, formatDistance, formatCoords) implemented via TDD with 26 comprehensive test cases all passing
- Type definitions (GPSPoint, TabMode) and theme constants (COLORS, FONTS, SIZES) established as foundation for all downstream UI work

## Task Commits

Each task was committed atomically:

1. **Task 1: Scaffold Expo project and install dependencies** - `39829d0` (feat)
2. **Task 2: Create types, theme constants, and utility functions with tests** - TDD commits:
   - `ab0102e` (test: RED - haversine tests + types + theme)
   - `a42f7c5` (feat: GREEN - haversine implementation)
   - `2bbe4de` (test: RED - formatDistance tests)
   - `d5a18b8` (feat: GREEN - formatDistance implementation)
   - `1005618` (test: RED - formatCoords tests)
   - `2fc6baf` (feat: GREEN - formatCoords implementation)

## Files Created/Modified
- `app.json` - Expo config with DIST name, expo-location plugin, privacy permission message
- `package.json` - Project dependencies and test script
- `jest.config.js` - Jest with jest-expo preset and transformIgnorePatterns
- `tsconfig.json` - TypeScript config extending expo/tsconfig.base
- `src/types/index.ts` - GPSPoint interface and TabMode type
- `src/constants/theme.ts` - COLORS, FONTS, SIZES design tokens
- `src/utils/haversine.ts` - Haversine great-circle distance (R=6,371,000m)
- `src/utils/formatDistance.ts` - Three-tier formatting (m, km 2dp, whole km)
- `src/utils/formatCoords.ts` - Coordinate formatting (6dp) and accuracy formatting
- `src/utils/__tests__/haversine.test.ts` - 7 test cases (London-Paris, origin, symmetry, etc.)
- `src/utils/__tests__/formatDistance.test.ts` - 10 test cases (all three tiers + rounding)
- `src/utils/__tests__/formatCoords.test.ts` - 9 test cases (coords formatting + accuracy)

## Decisions Made
- Used `--legacy-peer-deps` for `@testing-library/react-native` installation due to `react-test-renderer` requiring React 19.2.4 while project has React 19.2.0
- Scaffolded into temp directory and moved files since `create-expo-app` refuses non-empty directories
- Used `as const` for theme objects to get readonly literal types

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] @testing-library/react-native peer dependency conflict**
- **Found during:** Task 1 (dependency installation)
- **Issue:** `@testing-library/react-native` depends on `react-test-renderer` which requires `react@^19.2.4`, but Expo SDK 55 ships `react@19.2.0`
- **Fix:** Installed with `npm install --save-dev --legacy-peer-deps`
- **Files modified:** package.json, package-lock.json
- **Verification:** Package installed successfully, tests run correctly
- **Committed in:** 39829d0 (Task 1 commit)

---

**Total deviations:** 1 auto-fixed (1 blocking)
**Impact on plan:** Necessary workaround for npm peer dependency resolution. No functional impact.

## Issues Encountered
None beyond the peer dependency conflict documented above.

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- All types, theme constants, and utility functions ready for import by UI components (Plan 01-02)
- Jest test infrastructure working for adding component tests
- app.json fully configured for expo-location usage in GPS capture hook (Plan 01-02)
- Directory structure (hooks/, components/, screens/) ready for Plan 01-02 and 01-03

## Self-Check: PASSED

All 12 files verified present. All 7 commits verified in git history.

---
*Phase: 01-foundation-a-to-b-measurement*
*Completed: 2026-03-09*
