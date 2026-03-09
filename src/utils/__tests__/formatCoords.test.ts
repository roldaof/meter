import { formatCoords, formatAccuracy } from '../formatCoords';

describe('formatCoords', () => {
  it('formats London coordinates to 6 decimal places', () => {
    expect(formatCoords(51.507351, -0.127758)).toBe('51.507351, -0.127758');
  });

  it('pads short decimals to 6 places', () => {
    expect(formatCoords(0.1, 0.1)).toBe('0.100000, 0.100000');
  });

  it('formats zero coordinates', () => {
    expect(formatCoords(0, 0)).toBe('0.000000, 0.000000');
  });

  it('handles negative coordinates', () => {
    expect(formatCoords(-33.868820, 151.209290)).toBe('-33.868820, 151.209290');
  });
});

describe('formatAccuracy', () => {
  it('rounds accuracy to nearest metre', () => {
    expect(formatAccuracy(3.7)).toBe('\u00B14m');
  });

  it('returns "unknown" for null accuracy', () => {
    expect(formatAccuracy(null)).toBe('unknown');
  });

  it('handles zero accuracy', () => {
    expect(formatAccuracy(0)).toBe('\u00B10m');
  });

  it('handles large accuracy values', () => {
    expect(formatAccuracy(150.4)).toBe('\u00B1150m');
  });

  it('rounds down fractional values below .5', () => {
    expect(formatAccuracy(5.2)).toBe('\u00B15m');
  });
});
