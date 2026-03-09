import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { TabMode, GPSPoint } from '../types';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { useGPSCapture } from '../hooks/useGPSCapture';
import { haversineDistance } from '../utils/haversine';
import { formatDistance } from '../utils/formatDistance';
import { TabToggle } from '../components/TabToggle';
import { PointCard } from '../components/PointCard';
import { Connector } from '../components/Connector';
import { ResultPanel } from '../components/ResultPanel';

export function MainScreen() {
  const [mode, setMode] = useState<TabMode>('ab');
  const [pointA, setPointA] = useState<GPSPoint | null>(null);
  const [pointB, setPointB] = useState<GPSPoint | null>(null);

  const gpsA = useGPSCapture();
  const gpsB = useGPSCapture();

  const distance = useMemo<string | null>(() => {
    if (pointA && pointB) {
      return formatDistance(
        haversineDistance(
          pointA.latitude,
          pointA.longitude,
          pointB.latitude,
          pointB.longitude
        )
      );
    }
    return null;
  }, [pointA, pointB]);

  const handleCaptureA = async () => {
    const result = await gpsA.capture();
    if (result) {
      setPointA(result);
    }
  };

  const handleCaptureB = async () => {
    const result = await gpsB.capture();
    if (result) {
      setPointB(result);
    }
  };

  const handleReset = () => {
    setPointA(null);
    setPointB(null);
  };

  const errorMessage = gpsA.error || gpsB.error;
  const hasAnyPoint = pointA !== null || pointB !== null;

  if (mode === 'live') {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TabToggle activeTab={mode} onTabChange={setMode} />
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Live tracking coming soon
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TabToggle activeTab={mode} onTabChange={setMode} />

        <PointCard
          label="POINT A"
          point={pointA}
          loading={gpsA.loading}
          onCapture={handleCaptureA}
        />

        <Connector bothSet={pointA !== null && pointB !== null} />

        <PointCard
          label="POINT B"
          point={pointB}
          loading={gpsB.loading}
          onCapture={handleCaptureB}
        />

        <View style={styles.spacer} />

        <ResultPanel distance={distance} />

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        {hasAnyPoint ? (
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetText}>RESET</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingVertical: SIZES.padding,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  placeholderText: {
    fontFamily: FONTS.mono,
    fontSize: SIZES.buttonText,
    color: COLORS.textSecondary,
  },
  spacer: {
    marginTop: SIZES.padding,
  },
  errorText: {
    fontFamily: FONTS.mono,
    fontSize: SIZES.coordinateText,
    color: COLORS.error,
    textAlign: 'center',
    marginTop: 12,
    marginHorizontal: SIZES.padding,
  },
  resetButton: {
    alignSelf: 'center',
    marginTop: SIZES.padding,
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  resetText: {
    fontFamily: FONTS.monoMedium,
    fontSize: SIZES.buttonText,
    color: COLORS.textSecondary,
  },
});
