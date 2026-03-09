export interface GPSPoint {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestamp: number;
}

export type TabMode = 'ab' | 'live';
