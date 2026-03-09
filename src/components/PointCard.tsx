import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { GPSPoint } from '../types';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { formatCoords, formatAccuracy } from '../utils/formatCoords';

interface PointCardProps {
  label: string;
  point: GPSPoint | null;
  loading: boolean;
  onCapture: () => void;
}

export function PointCard({ label, point, loading, onCapture }: PointCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={COLORS.active} />
        </View>
      ) : point ? (
        <View>
          <Text style={styles.coordinates}>
            {formatCoords(point.latitude, point.longitude)}
          </Text>
          <Text style={styles.accuracy}>{formatAccuracy(point.accuracy)}</Text>
          <TouchableOpacity style={styles.button} onPress={onCapture}>
            <Text style={styles.buttonText}>Retake</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.button} onPress={onCapture}>
          <Text style={styles.buttonText}>Mark</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: SIZES.cardPadding,
    marginHorizontal: SIZES.padding,
  },
  label: {
    fontFamily: FONTS.mono,
    fontSize: SIZES.labelText,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  coordinates: {
    fontFamily: FONTS.mono,
    fontSize: SIZES.coordinateText,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  accuracy: {
    fontFamily: FONTS.mono,
    fontSize: SIZES.coordinateText,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  loadingContainer: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  button: {
    backgroundColor: COLORS.active,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  buttonText: {
    fontFamily: FONTS.monoMedium,
    fontSize: SIZES.buttonText,
    color: '#FFFFFF',
  },
});
