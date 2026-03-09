import { haversineDistance } from '../haversine';

describe('haversineDistance', () => {
  it('returns approximately 343,556 metres for London to Paris', () => {
    const distance = haversineDistance(51.5074, -0.1278, 48.8566, 2.3522);
    // Allow 1km tolerance for different reference values
    expect(distance).toBeGreaterThan(342_000);
    expect(distance).toBeLessThan(345_000);
  });

  it('returns 0 for origin to origin', () => {
    expect(haversineDistance(0, 0, 0, 0)).toBe(0);
  });

  it('returns 0 for same point', () => {
    expect(haversineDistance(51.5074, -0.1278, 51.5074, -0.1278)).toBe(0);
  });

  it('uses Earth radius of 6371000 metres', () => {
    // Quarter circumference: from equator/prime meridian to north pole
    // Expected: pi * R / 2 = pi * 6371000 / 2 ~= 10007543
    const distance = haversineDistance(0, 0, 90, 0);
    const expected = (Math.PI * 6_371_000) / 2;
    expect(distance).toBeCloseTo(expected, 0);
  });

  it('handles antipodal points (half circumference)', () => {
    // North pole to south pole = pi * R
    const distance = haversineDistance(90, 0, -90, 0);
    const expected = Math.PI * 6_371_000;
    expect(distance).toBeCloseTo(expected, 0);
  });

  it('handles negative coordinates', () => {
    // Sydney to Rio de Janeiro (approximate known distance ~13,500 km)
    const distance = haversineDistance(-33.8688, 151.2093, -22.9068, -43.1729);
    expect(distance).toBeGreaterThan(13_000_000);
    expect(distance).toBeLessThan(14_000_000);
  });

  it('is symmetric (A to B equals B to A)', () => {
    const ab = haversineDistance(51.5074, -0.1278, 48.8566, 2.3522);
    const ba = haversineDistance(48.8566, 2.3522, 51.5074, -0.1278);
    expect(ab).toBeCloseTo(ba, 6);
  });
});
