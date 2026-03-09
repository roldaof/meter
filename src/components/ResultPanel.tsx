import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES } from '../constants/theme';

interface ResultPanelProps {
  distance: string | null;
}

export function ResultPanel({ distance }: ResultPanelProps) {
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.distanceText,
          {
            color: distance ? COLORS.resultText : COLORS.textSecondary,
            fontFamily: distance ? FONTS.monoMedium : FONTS.mono,
            fontWeight: distance ? 'bold' : 'normal',
          },
        ]}
      >
        {distance ?? '--'}
      </Text>
      <Text style={styles.label}>DISTANCE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.resultPanel,
    borderRadius: 12,
    padding: SIZES.padding,
    marginHorizontal: SIZES.padding,
    alignItems: 'center',
    minHeight: 120,
    justifyContent: 'center',
  },
  distanceText: {
    fontSize: SIZES.distanceText,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: SIZES.labelText,
    fontFamily: FONTS.mono,
    marginTop: 8,
  },
});
