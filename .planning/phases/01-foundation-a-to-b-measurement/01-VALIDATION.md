---
phase: 1
slug: foundation-a-to-b-measurement
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-09
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Jest via jest-expo ^55.x |
| **Config file** | none — Wave 0 installs |
| **Quick run command** | `npx jest --watchAll=false` |
| **Full suite command** | `npx jest --coverage` |
| **Estimated runtime** | ~5 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx jest --watchAll=false`
- **After every plan wave:** Run `npx jest --coverage`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 10 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 0 | GPS-01 | unit | `npx jest src/utils/__tests__/haversine.test.ts` | Wave 0 | ⬜ pending |
| 01-01-02 | 01 | 0 | FMT-01, FMT-02, FMT-03 | unit | `npx jest src/utils/__tests__/formatDistance.test.ts` | Wave 0 | ⬜ pending |
| 01-01-03 | 01 | 0 | GPS-04, GPS-05 | unit | `npx jest src/utils/__tests__/formatCoords.test.ts` | Wave 0 | ⬜ pending |
| 01-xx-xx | xx | x | AB-03 | unit | `npx jest src/utils/__tests__/haversine.test.ts` | Wave 0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `jest.config.js` or package.json jest config — jest-expo preset setup
- [ ] `src/utils/__tests__/haversine.test.ts` — stubs for GPS-01, AB-03
- [ ] `src/utils/__tests__/formatDistance.test.ts` — stubs for FMT-01, FMT-02, FMT-03
- [ ] `src/utils/__tests__/formatCoords.test.ts` — stubs for GPS-04, GPS-05
- [ ] Framework install: `npx expo install jest-expo jest @types/jest @testing-library/react-native --dev`

*If none: "Existing infrastructure covers all phase requirements."*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Only foreground permission requested | PERM-01 | Code/config review | Verify no background permission imports |
| iOS permission message set | PERM-02 | Config review | Check app.json for NSLocationWhenInUseUsageDescription |
| No extra permissions | PERM-03 | Audit | Review package.json + app.json for unwanted permissions |
| Expo managed + TypeScript | PERM-04 | Project structure | Verify tsconfig.json, managed workflow |
| Visual design (colors, fonts, layout) | UI-01 through UI-08 | Visual inspection | On-device/simulator review |
| GPS capture UX flow | AB-01, AB-02, AB-04 through AB-07 | GPS-dependent | On-device testing with real GPS |
| GPS config + loading states | GPS-02, GPS-03, GPS-06 | Runtime behavior | On-device testing |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 10s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
