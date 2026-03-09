import { useState, useCallback } from 'react';
import * as Location from 'expo-location';
import { GPSPoint } from '../types';

const GPS_TIMEOUT_MS = 10_000;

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

      const location = await Promise.race([
        Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Highest,
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('GPS timed out.')), GPS_TIMEOUT_MS)
        ),
      ]);

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        timestamp: location.timestamp,
      };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to capture location.';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { capture, loading, error };
}
