/**
 * Format a distance in metres into a human-readable string.
 *
 * Rules:
 * - Under 1000m: whole metres, e.g. "47 m"
 * - 1000m to 99999m: km with 2 decimal places, e.g. "3.47 km"
 * - 100000m+: whole km, e.g. "143 km"
 */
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
