# Phase 1: Foundation + A-to-B Measurement - Research

**Researched:** 2026-03-09
**Domain:** React Native / Expo GPS location app, managed workflow
**Confidence:** HIGH

## Summary

Phase 1 builds a greenfield Expo (managed workflow) React Native app with TypeScript that captures two GPS positions and displays the straight-line Haversine distance between them. The project root currently has no source code -- only a `.planning/` directory and `.git/`. Everything must be scaffolded from scratch.

The stack is well-defined by project decisions: Expo SDK 55 (latest stable, released 2026-02-25, React Native 0.83, React 19.2), `expo-location` for GPS, `@expo-google-fonts/dm-mono` for the monospace font, and plain `useState`/`useRef` for state management. No navigation library is needed -- the app is a single screen with a local-state tab toggle. The Haversine formula is simple enough to hand-roll (7 lines of math) and should not be delegated to an npm package.

**Primary recommendation:** Scaffold with `npx create-expo-app@latest --template blank-typescript`, install `expo-location` + `@expo-google-fonts/dm-mono` + `expo-font` + `expo-splash-screen`, configure the expo-location plugin in app.json with a privacy-focused permission message, then build the UI from the bottom up: theme constants, point capture card components, distance display panel, and the Haversine utility.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| PERM-01 | Foreground location permission only | expo-location `requestForegroundPermissionsAsync()` -- never call background APIs |
| PERM-02 | iOS NSLocationWhenInUseUsageDescription | expo-location config plugin `locationWhenInUsePermission` in app.json |
| PERM-03 | No background/motion/health/camera/contacts permissions | Only install expo-location and expo-font; no other permission-requiring packages |
| PERM-04 | Built with Expo managed workflow and TypeScript | `create-expo-app --template blank-typescript`, SDK 55 |
| UI-01 | Single screen, no navigation stack | No navigation library; single App/index component |
| UI-02 | Tab toggle at top (A-to-B / Live) | Local `useState` toggle; Live tab shows placeholder in Phase 1 |
| UI-03 | Monospace font (DM Mono) | `@expo-google-fonts/dm-mono` with `useFonts` hook |
| UI-04 | Off-white background (#F7F7F2) | Theme constants file |
| UI-05 | Dark result panel (#1A1A1A) with white 56-64pt bold distance | StyleSheet + theme constants |
| UI-06 | Forest green (#2E7D32) for active/success | Theme constants |
| UI-07 | Distance is most visually dominant element | Large bold monospace text (56-64pt), dark panel contrast |
| UI-08 | No bottom tab/header bar, generous padding | No navigation library; vertical padding in StyleSheet |
| GPS-01 | Haversine formula (R = 6371000m) | Hand-rolled utility function, verified formula from movable-type.co.uk |
| GPS-02 | High accuracy mode | `Location.Accuracy.Highest` in getCurrentPositionAsync options |
| GPS-03 | Timeout 10000ms, maximumAge 0, distanceFilter 1m (Live) | Not all options map directly -- see Architecture Patterns for workaround |
| GPS-04 | Coordinates to 6 decimal places | `toFixed(6)` formatting utility |
| GPS-05 | Accuracy as +/-Xm rounded to nearest metre | `Math.round(coords.accuracy)` formatting |
| GPS-06 | Loading state during GPS acquisition | `useState` loading flag set before/after getCurrentPositionAsync |
| FMT-01 | Distance < 1000m as whole metres | `formatDistance()` utility function |
| FMT-02 | Distance 1.00-99.99 km with 2 decimal places | `formatDistance()` utility function |
| FMT-03 | Distance 100+ km as whole km | `formatDistance()` utility function |
| AB-01 | Tap to capture Point A with coords + accuracy | GPS capture function + PointCard component |
| AB-02 | Tap to capture Point B with coords + accuracy | GPS capture function + PointCard component |
| AB-03 | Distance calculated via Haversine when both set | `useMemo` or effect that triggers when both points are non-null |
| AB-04 | Vertical dotted connector, green when both set | Styled View with `borderStyle: 'dotted'`, conditional color |
| AB-05 | Tap either point to overwrite | Same capture handler, re-assignable |
| AB-06 | Reset clears both points and result | Reset handler sets both points to null |
| AB-07 | Loading state while GPS acquiring | ActivityIndicator or custom spinner in PointCard |
</phase_requirements>

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| expo | ^55.0.0 | Framework / runtime | Latest stable SDK, New Architecture only, React Native 0.83 |
| expo-location | ^55.x | GPS position capture | Official Expo module for foreground location; handles iOS/Android permissions |
| @expo-google-fonts/dm-mono | latest | DM Mono monospace font | Official Expo Google Fonts package; works with useFonts hook |
| expo-font | ^55.x | Font loading runtime | Required peer for @expo-google-fonts; provides useFonts hook |
| expo-splash-screen | ^55.x | Splash screen control | Hold splash while fonts load; prevent flash of unstyled text |
| typescript | ~5.x | Type safety | Included in Expo template; project requirement |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| jest-expo | ^55.x | Test preset | Unit testing Haversine, formatDistance, state logic |
| @testing-library/react-native | latest | Component testing | Testing UI components render correctly |
| @types/jest | latest | Jest types | TypeScript test files |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Hand-rolled Haversine | `haversine-distance` npm | Adding a dependency for 7 lines of math is not worth it |
| `useState` | Zustand/Redux | App is trivially simple; external state is unnecessary overhead |
| StyleSheet | NativeWind/Tailwind | PROJECT.md mentions NativeWind as option, but StyleSheet is simpler for this small app with a fixed design |
| `expo-location` | `react-native-geolocation` | expo-location is the blessed Expo module; community package requires bare workflow config |

**Installation:**
```bash
npx create-expo-app@latest dist --template blank-typescript
cd dist
npx expo install expo-location expo-font expo-splash-screen @expo-google-fonts/dm-mono
npx expo install jest-expo jest @types/jest @testing-library/react-native --dev
```

## Architecture Patterns

### Recommended Project Structure

```
app.json                 # Expo config with location plugin
App.tsx                  # Root: font loading, splash screen, renders MainScreen
src/
  screens/
    MainScreen.tsx       # Single screen: tab toggle + point cards + result panel
  components/
    TabToggle.tsx        # A-to-B / Live mode toggle
    PointCard.tsx        # Reusable card for Point A or Point B (coords, accuracy, capture button)
    Connector.tsx        # Vertical dotted line between A and B cards
    ResultPanel.tsx      # Dark panel showing formatted distance
  hooks/
    useGPSCapture.ts     # Encapsulates permission request + getCurrentPositionAsync
  utils/
    haversine.ts         # Pure function: (lat1, lon1, lat2, lon2) => metres
    formatDistance.ts    # Pure function: metres => "47 m" | "3.47 km" | "143 km"
    formatCoords.ts      # Pure function: coords => "51.507351, -0.127758"
  constants/
    theme.ts             # Colors, font sizes, spacing, font family name
  types/
    index.ts             # GPSPoint, CaptureState types
```

### Pattern 1: GPS Capture Hook

**What:** Custom hook that handles permission + position capture + loading state
**When to use:** Every time a "Mark Point" button is pressed

```typescript
// src/hooks/useGPSCapture.ts
import { useState, useCallback } from 'react';
import * as Location from 'expo-location';

export interface GPSPoint {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestamp: number;
}

export function useGPSCapture() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const capture = useCallback(async (): Promise<GPSPoint | null> => {
    setLoading(true);
    setError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied.');
        return null;
      }
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });
      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        timestamp: location.timestamp,
      };
    } catch (err) {
      setError('Failed to get location.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { capture, loading, error };
}
```

### Pattern 2: Haversine Distance Calculation

**What:** Pure function for great-circle distance
**When to use:** Whenever both Point A and Point B are set

```typescript
// src/utils/haversine.ts
// Source: https://www.movable-type.co.uk/scripts/latlong.html
const EARTH_RADIUS = 6_371_000; // metres

export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS * c;
}
```

### Pattern 3: Distance Formatting

**What:** Format raw metres into human-readable display string
**When to use:** Displaying the result in the dark panel

```typescript
// src/utils/formatDistance.ts
export function formatDistance(metres: number): string {
  if (metres < 1000) {
    return `${Math.round(metres)} m`;
  }
  const km = metres / 1000;
  if (km < 100) {
    return `${km.toFixed(2)} km`;
  }
  return `${Math.round(km)} km`;
}
```

### Pattern 4: Font Loading with Splash Screen

**What:** Load DM Mono before rendering UI to avoid flash of unstyled text
**When to use:** App root component

```typescript
// App.tsx
import { useFonts, DMMono_400Regular, DMMono_500Medium } from '@expo-google-fonts/dm-mono';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    DMMono_400Regular,
    DMMono_500Medium,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return <MainScreen />;
}
```

### Pattern 5: Theme Constants

**What:** Centralized design tokens matching the spec
**When to use:** All StyleSheet definitions reference these constants

```typescript
// src/constants/theme.ts
export const COLORS = {
  background: '#F7F7F2',
  resultPanel: '#1A1A1A',
  resultText: '#FFFFFF',
  active: '#2E7D32',     // forest green
  error: '#C62828',
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  connector: '#CCCCCC',
  connectorActive: '#2E7D32',
} as const;

export const FONTS = {
  mono: 'DMMono_400Regular',
  monoMedium: 'DMMono_500Medium',
} as const;

export const SIZES = {
  distanceText: 56,       // 56-64pt range
  distanceTextLarge: 64,
  coordinateText: 14,
  labelText: 12,
  buttonText: 16,
  padding: 24,
  cardPadding: 16,
} as const;
```

### Anti-Patterns to Avoid

- **Requesting background permissions:** This app MUST only use `requestForegroundPermissionsAsync()`. Never import or call background permission methods.
- **Using `enableHighAccuracy` as an option:** `expo-location` uses `accuracy: Location.Accuracy.Highest` instead of the web-style `enableHighAccuracy: true` option. They are different APIs.
- **Storing GPS data persistently:** No AsyncStorage, no SQLite, no cloud. Points live in component state only.
- **Adding a navigation library:** The tab toggle is local `useState<'ab' | 'live'>` state, not React Navigation tabs.
- **Using `Location.Accuracy.BestForNavigation`:** While highest accuracy, it drains battery and is meant for turn-by-turn navigation. Use `Location.Accuracy.Highest` for point captures.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Location permissions | Custom native modules | `expo-location` requestForegroundPermissionsAsync | Handles iOS/Android permission flows, dialogs, Settings deep-linking |
| Font loading | Manual font file management | `@expo-google-fonts/dm-mono` + `useFonts` hook | Handles async loading, caching, platform differences |
| Splash screen timing | setTimeout hacks | `expo-splash-screen` preventAutoHideAsync/hideAsync | Native splash screen control; prevents white flash |
| iOS permission strings | Manual Info.plist editing | expo-location config plugin in app.json | Managed workflow generates Info.plist from config |

**Key insight:** The Haversine formula IS something to hand-roll -- it's 7 lines of pure math with no edge cases worth a dependency. Everything platform-specific should use Expo's official modules.

## Common Pitfalls

### Pitfall 1: iOS GPS Cold Start Delay

**What goes wrong:** `getCurrentPositionAsync` can take 5-10+ seconds on iOS when GPS hardware hasn't been used recently, especially indoors.
**Why it happens:** iOS needs to acquire satellite lock. High accuracy mode waits for GPS (not just WiFi/cell tower) fix.
**How to avoid:** Always show a loading state (AB-07). Do NOT set a short timeout that would cause silent failures. The 10-second timeout in GPS-03 is appropriate but the user must see visual feedback.
**Warning signs:** Position resolves instantly with very low accuracy (>100m) -- this means it returned a cached/cell-tower position.

### Pitfall 2: expo-location Accuracy Enum vs Web Geolocation Options

**What goes wrong:** Developers try to pass `{ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }` to `getCurrentPositionAsync`.
**Why it happens:** Confusion with the Web Geolocation API.
**How to avoid:** Use `{ accuracy: Location.Accuracy.Highest }`. There is no `timeout` or `maximumAge` parameter in expo-location's `getCurrentPositionAsync`. The `timeInterval` and `distanceInterval` options are for `watchPositionAsync` only.
**Warning signs:** TypeScript will flag unknown properties if types are correct.

### Pitfall 3: Permission Request Timing

**What goes wrong:** App requests permission on launch before user understands why, leading to denials.
**Why it happens:** Calling `requestForegroundPermissionsAsync()` in a useEffect on mount.
**How to avoid:** Request permission when the user taps "Mark Point A" for the first time. This is both better UX and follows platform guidelines. After first grant, subsequent calls return immediately.
**Warning signs:** High permission denial rate.

### Pitfall 4: Dotted Border Rendering on Android

**What goes wrong:** `borderStyle: 'dotted'` renders differently (or poorly) on Android vs iOS.
**Why it happens:** React Native's Android implementation of dotted/dashed borders has historically been inconsistent.
**How to avoid:** Use a series of small circular View elements spaced vertically as dots, rather than relying on `borderStyle: 'dotted'`. Alternatively, test on both platforms and fall back to dashed if dotted renders poorly.
**Warning signs:** Connector line looks solid or invisible on Android.

### Pitfall 5: Font Name Mismatch Between Platforms

**What goes wrong:** Font renders on one platform but not the other.
**Why it happens:** The Google Fonts package exports font names like `DMMono_400Regular` (the key used with `useFonts`), which becomes the `fontFamily` name. On iOS vs Android the internal font name can differ if using the config plugin approach.
**How to avoid:** Use the `useFonts` hook approach (not config plugin) and reference fonts by the exact key name passed to `useFonts` (e.g., `fontFamily: 'DMMono_400Regular'`). This is consistent across platforms.
**Warning signs:** Text appears in system font on one platform.

### Pitfall 6: Null Accuracy Values

**What goes wrong:** `coords.accuracy` can be `null` on some devices/conditions.
**Why it happens:** The `LocationObject.coords.accuracy` type is `number | null`.
**How to avoid:** Always handle the null case. Display "unknown" or hide accuracy display when null.
**Warning signs:** App crashes or shows "NaN m" for accuracy.

## Code Examples

### app.json Configuration

```json
{
  "expo": {
    "name": "DIST",
    "slug": "dist",
    "version": "1.0.0",
    "orientation": "portrait",
    "userInterfaceStyle": "light",
    "ios": {
      "supportsTablet": false,
      "bundleIdentifier": "com.dist.app"
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#F7F7F2"
      },
      "package": "com.dist.app"
    },
    "plugins": [
      [
        "expo-location",
        {
          "locationWhenInUsePermission": "DIST needs your location to measure the distance between two points. Your location data never leaves this device.",
          "isIosBackgroundLocationEnabled": false,
          "isAndroidBackgroundLocationEnabled": false
        }
      ]
    ]
  }
}
```

### Coordinate Formatting

```typescript
// src/utils/formatCoords.ts
export function formatCoords(latitude: number, longitude: number): string {
  return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
}

export function formatAccuracy(accuracy: number | null): string {
  if (accuracy === null) return 'unknown';
  return `\u00B1${Math.round(accuracy)}m`;  // +/-Xm
}
```

### Main Screen State Shape

```typescript
// src/types/index.ts
export interface GPSPoint {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestamp: number;
}

export type TabMode = 'ab' | 'live';

// In MainScreen component:
// const [mode, setMode] = useState<TabMode>('ab');
// const [pointA, setPointA] = useState<GPSPoint | null>(null);
// const [pointB, setPointB] = useState<GPSPoint | null>(null);
// const [loadingA, setLoadingA] = useState(false);
// const [loadingB, setLoadingB] = useState(false);
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Expo SDK 54 / Legacy Architecture | Expo SDK 55 / New Architecture only | Feb 2026 | Must use New Architecture; `newArchEnabled` config removed |
| `react-test-renderer` | `@testing-library/react-native` | React 19+ | react-test-renderer doesn't support React 19 |
| Expo Go for development | Development builds recommended | SDK 55 | Expo Go lags behind; dev builds recommended for SDK 55 |
| `expo install` | `npx expo install` | SDK 50+ | CLI is now npx-based |

**Deprecated/outdated:**
- `expo-permissions` package: Removed. Permission methods are now on each module (e.g., `Location.requestForegroundPermissionsAsync()`).
- Legacy Architecture: Dropped in SDK 55. New Architecture is mandatory.
- `react-test-renderer`: Does not support React 19.2 (bundled with SDK 55).

## Open Questions

1. **expo-location timeout behavior**
   - What we know: `getCurrentPositionAsync` does not accept a `timeout` parameter. The requirement GPS-03 specifies 10000ms timeout.
   - What's unclear: Whether expo-location has an internal timeout or if the call can hang indefinitely on iOS cold starts.
   - Recommendation: Wrap `getCurrentPositionAsync` in a `Promise.race` with a 10-second timeout to guarantee bounded wait time. Display "GPS timed out" on timeout (aligns with ERR-02 in Phase 3).

2. **Dotted connector line cross-platform rendering**
   - What we know: `borderStyle: 'dotted'` is inconsistent on Android.
   - What's unclear: Exact behavior on React Native 0.83 (New Architecture).
   - Recommendation: Build connector with small circular View dots initially. Test on device; can simplify to borderStyle if it renders correctly on both platforms.

3. **SDK 55 with Expo Go**
   - What we know: Expo Go on app stores may still be on SDK 54. SDK 55 requires development builds.
   - What's unclear: Whether create-expo-app with `--template blank-typescript` defaults to SDK 54 or 55.
   - Recommendation: Explicitly specify `--template default@sdk-55` if SDK 55 is desired, or omit to get SDK 54 which is also fine for this app's needs. SDK 54 still supports New Architecture and all needed APIs. For development convenience with Expo Go, SDK 54 may be the pragmatic choice.

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | Jest via jest-expo ^55.x (or ^54.x) |
| Config file | none -- see Wave 0 |
| Quick run command | `npx jest --watchAll=false` |
| Full suite command | `npx jest --coverage` |

### Phase Requirements to Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| GPS-01 | Haversine distance is correct | unit | `npx jest src/utils/__tests__/haversine.test.ts -x` | Wave 0 |
| FMT-01 | Distance < 1000m formatted as "X m" | unit | `npx jest src/utils/__tests__/formatDistance.test.ts -x` | Wave 0 |
| FMT-02 | Distance 1-99.99km formatted as "X.XX km" | unit | `npx jest src/utils/__tests__/formatDistance.test.ts -x` | Wave 0 |
| FMT-03 | Distance 100+km formatted as "X km" | unit | `npx jest src/utils/__tests__/formatDistance.test.ts -x` | Wave 0 |
| GPS-04 | Coordinates to 6 decimal places | unit | `npx jest src/utils/__tests__/formatCoords.test.ts -x` | Wave 0 |
| GPS-05 | Accuracy rounded to nearest metre | unit | `npx jest src/utils/__tests__/formatCoords.test.ts -x` | Wave 0 |
| AB-03 | Distance calculated when both points set | unit | `npx jest src/utils/__tests__/haversine.test.ts -x` | Wave 0 |
| PERM-01 | Only foreground permission requested | manual-only | Visual/code review -- no background permission imports | N/A |
| PERM-02 | iOS permission message set | manual-only | Check app.json config | N/A |
| PERM-03 | No extra permissions | manual-only | Audit package.json + app.json | N/A |
| PERM-04 | Expo managed + TypeScript | manual-only | Project structure review | N/A |
| UI-01 through UI-08 | Visual design | manual-only | Visual inspection on device/simulator | N/A |
| AB-01, AB-02, AB-04-07 | GPS capture UX flow | manual-only | On-device testing with GPS | N/A |
| GPS-02, GPS-03, GPS-06 | GPS config + loading | manual-only | On-device testing | N/A |

### Sampling Rate

- **Per task commit:** `npx jest --watchAll=false`
- **Per wave merge:** `npx jest --coverage`
- **Phase gate:** Full suite green before `/gsd:verify-work`

### Wave 0 Gaps

- [ ] `jest.config.js` or package.json jest config -- jest-expo preset setup
- [ ] `src/utils/__tests__/haversine.test.ts` -- covers GPS-01, AB-03
- [ ] `src/utils/__tests__/formatDistance.test.ts` -- covers FMT-01, FMT-02, FMT-03
- [ ] `src/utils/__tests__/formatCoords.test.ts` -- covers GPS-04, GPS-05
- [ ] Framework install: `npx expo install jest-expo jest @types/jest @testing-library/react-native --dev`

## Sources

### Primary (HIGH confidence)
- [Expo Location API docs](https://docs.expo.dev/versions/latest/sdk/location/) -- full API reference, types, config plugin options
- [Expo Fonts guide](https://docs.expo.dev/develop/user-interface/fonts/) -- useFonts hook, splash screen pattern
- [Expo create-expo-app docs](https://docs.expo.dev/more/create-expo/) -- template options, project creation
- [Expo SDK 55 changelog](https://expo.dev/changelog/sdk-55) -- release date, React Native 0.83, breaking changes
- [Movable Type Haversine reference](https://www.movable-type.co.uk/scripts/latlong.html) -- canonical Haversine formula and JS implementation
- [@expo-google-fonts/dm-mono npm](https://www.npmjs.com/package/@expo-google-fonts/dm-mono) -- font package, available weights

### Secondary (MEDIUM confidence)
- [Expo Unit Testing docs](https://docs.expo.dev/develop/unit-testing/) -- jest-expo setup, testing patterns
- [expo-location GitHub issues #10756, #39851](https://github.com/expo/expo/issues/10756) -- iOS cold start delay documentation
- [Expo app.json config docs](https://docs.expo.dev/versions/latest/config/app/) -- full configuration reference

### Tertiary (LOW confidence)
- Dotted border rendering on Android with New Architecture (RN 0.83) -- untested; may have improved

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all libraries are official Expo modules with current docs verified
- Architecture: HIGH -- standard Expo patterns, simple state management, well-documented APIs
- Pitfalls: HIGH -- iOS GPS cold start is well-documented; permission timing is standard UX advice
- Testing: MEDIUM -- jest-expo is standard but mocking expo-location in tests needs validation

**Research date:** 2026-03-09
**Valid until:** 2026-04-09 (stable ecosystem, 30-day validity)
