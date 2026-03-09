import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { TabMode } from '../types';
import { COLORS, FONTS, SIZES } from '../constants/theme';

interface TabToggleProps {
  activeTab: TabMode;
  onTabChange: (tab: TabMode) => void;
}

const TABS: { key: TabMode; label: string }[] = [
  { key: 'ab', label: 'A \u2192 B' },
  { key: 'live', label: 'LIVE' },
];

export function TabToggle({ activeTab, onTabChange }: TabToggleProps) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => onTabChange(tab.key)}
          >
            <Text
              style={[
                styles.tabText,
                { color: isActive ? COLORS.active : COLORS.textSecondary },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.active,
  },
  tabText: {
    fontFamily: FONTS.mono,
    fontSize: SIZES.buttonText,
  },
});
