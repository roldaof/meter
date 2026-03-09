import { formatDistance } from '../formatDistance';

describe('formatDistance', () => {
  describe('metres (under 1000m)', () => {
    it('returns "47 m" for 47 metres', () => {
      expect(formatDistance(47)).toBe('47 m');
    });

    it('returns "999 m" for 999 metres', () => {
      expect(formatDistance(999)).toBe('999 m');
    });

    it('returns "0 m" for 0 metres', () => {
      expect(formatDistance(0)).toBe('0 m');
    });

    it('rounds to nearest metre', () => {
      expect(formatDistance(47.6)).toBe('48 m');
      expect(formatDistance(47.3)).toBe('47 m');
    });
  });

  describe('kilometres with 2 decimal places (1000-99999m)', () => {
    it('returns "1.00 km" for exactly 1000 metres', () => {
      expect(formatDistance(1000)).toBe('1.00 km');
    });

    it('returns "3.47 km" for 3470 metres', () => {
      expect(formatDistance(3470)).toBe('3.47 km');
    });

    it('returns "99.99 km" for 99990 metres', () => {
      expect(formatDistance(99990)).toBe('99.99 km');
    });
  });

  describe('whole kilometres (100000m+)', () => {
    it('returns "100 km" for 100000 metres', () => {
      expect(formatDistance(100000)).toBe('100 km');
    });

    it('returns "143 km" for 143200 metres', () => {
      expect(formatDistance(143200)).toBe('143 km');
    });

    it('returns "1000 km" for 1000000 metres', () => {
      expect(formatDistance(1000000)).toBe('1000 km');
    });
  });
});
