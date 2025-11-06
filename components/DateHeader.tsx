import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { formatDisplayDate } from '../utils/dateUtils';
import { Colors, Spacing, FontSizes, FontWeights } from '../constants/theme';

interface DateHeaderProps {
  date: Date;
  onPreviousDay: () => void;
  onNextDay: () => void;
}

export function DateHeader({ date, onPreviousDay, onNextDay }: DateHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPreviousDay}
        style={({ pressed }) => [
          styles.arrowButton,
          pressed && styles.arrowButtonPressed,
        ]}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={styles.arrow}>←</Text>
      </Pressable>

      <Text style={styles.dateText}>{formatDisplayDate(date)}</Text>

      <Pressable
        onPress={onNextDay}
        style={({ pressed }) => [
          styles.arrowButton,
          pressed && styles.arrowButtonPressed,
        ]}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={styles.arrow}>→</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    marginBottom: Spacing.lg,
  },
  dateText: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.semibold,
    color: Colors.graphite,
    flex: 1,
    textAlign: 'center',
  },
  arrowButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  arrowButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  arrow: {
    fontSize: FontSizes.xl,
    color: Colors.peachCoral,
    fontWeight: FontWeights.bold,
  },
});
