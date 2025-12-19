import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

interface ProgressBarProps {
  value: number;
  style?: ViewStyle;
  showLabel?: boolean;
}

export default function ProgressBar({ value, style, showLabel = false }: ProgressBarProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.bar}>
        <View style={[styles.fill, { width: `${Math.min(100, Math.max(0, value))}%` }]} />
      </View>
      {showLabel && (
        <Text style={styles.label}>{value}%</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  bar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: 3,
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'right',
  },
});

