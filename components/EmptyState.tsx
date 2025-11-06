import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, FontSizes, FontWeights } from '../constants/theme';

export function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🍪</Text>
      <Text style={styles.title}>No snacks logged yet</Text>
      <Text style={styles.subtitle}>Ready to log your first snack?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emoji: {
    fontSize: 80,
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.semibold,
    color: Colors.graphite,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.regular,
    color: Colors.graphite,
    opacity: 0.6,
  },
});
