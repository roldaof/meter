/**
 * Format GPS coordinates to 6 decimal places.
 */
export function formatCoords(latitude: number, longitude: number): string {
  return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
}

/**
 * Format GPS accuracy as +/-Xm rounded to nearest metre.
 * Returns "unknown" for null accuracy.
 */
export function formatAccuracy(accuracy: number | null): string {
  if (accuracy === null) {
    return 'unknown';
  }
  return `\u00B1${Math.round(accuracy)}m`;
}
