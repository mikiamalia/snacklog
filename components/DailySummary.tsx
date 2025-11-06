import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DailySummary as DailySummaryType } from '../types/snack';
import { Colors, Spacing, BorderRadius, FontSizes, FontWeights } from '../constants/theme';

interface DailySummaryProps {
  summary: DailySummaryType;
}

export function DailySummary({ summary }: DailySummaryProps) {
  return (
    <View style={styles.container}>
      <View style={styles.statCard}>
        <Text style={styles.statValue}>{summary.totalSnacks}</Text>
        <Text style={styles.statLabel}>Snacks Today</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statValue}>{summary.totalCalories}</Text>
        <Text style={styles.statLabel}>Total Calories</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    color: Colors.peachCoral,
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    color: Colors.graphite,
    opacity: 0.7,
  },
});
