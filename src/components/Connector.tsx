import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

interface ConnectorProps {
  bothSet: boolean;
}

const DOT_COUNT = 6;

export function Connector({ bothSet }: ConnectorProps) {
  const dotColor = bothSet ? COLORS.connectorActive : COLORS.connector;

  return (
    <View style={styles.container}>
      {Array.from({ length: DOT_COUNT }, (_, i) => (
        <View
          key={i}
          style={[styles.dot, { backgroundColor: dotColor }]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'center',
    paddingVertical: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginVertical: 3,
  },
});
