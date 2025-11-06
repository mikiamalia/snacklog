import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Snack } from '../types/snack';
import { formatTime } from '../utils/dateUtils';
import { Colors, Spacing, BorderRadius, FontSizes, FontWeights } from '../constants/theme';

interface SnackCardProps {
  snack: Snack;
  index: number;
  onDelete?: (id: string) => void;
}

export function SnackCard({ snack, index, onDelete }: SnackCardProps) {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: 400,
      easing: Easing.out(Easing.ease),
    });

    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 150,
      mass: 0.5,
    });
  }, [index, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  const handlePress = () => {
    if (onDelete) {
      scale.value = withSpring(0.95, {}, () => {
        scale.value = withSpring(1);
      });
    }
  };

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.pressable,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.content}>
          <View style={styles.mainInfo}>
            <Text style={styles.name}>{snack.name}</Text>
            <Text style={styles.time}>{formatTime(snack.timestamp)}</Text>
          </View>
          <View style={styles.caloriesBadge}>
            <Text style={styles.calories}>{snack.calories}</Text>
            <Text style={styles.caloriesLabel}>kcal</Text>
          </View>
        </View>
        {snack.notes && (
          <Text style={styles.notes} numberOfLines={2}>
            {snack.notes}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  pressable: {
    padding: Spacing.lg,
  },
  pressed: {
    opacity: 0.7,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  mainInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  name: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.graphite,
    marginBottom: Spacing.xs,
  },
  time: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.regular,
    color: Colors.graphite,
    opacity: 0.6,
  },
  caloriesBadge: {
    backgroundColor: Colors.peachCoral,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    minWidth: 70,
  },
  calories: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.white,
  },
  caloriesLabel: {
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
    color: Colors.white,
    opacity: 0.9,
  },
  notes: {
    marginTop: Spacing.md,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.regular,
    color: Colors.graphite,
    opacity: 0.7,
    lineHeight: 20,
  },
});
