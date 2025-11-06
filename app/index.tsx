import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Pressable,
  Platform,
  StatusBar,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DateHeader } from '../components/DateHeader';
import { DailySummary } from '../components/DailySummary';
import { SnackCard } from '../components/SnackCard';
import { EmptyState } from '../components/EmptyState';
import { AddSnackModal } from '../components/AddSnackModal';
import { useSnacks } from '../hooks/useSnacks';
import { Colors, Spacing } from '../constants/theme';

export default function Index() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [modalVisible, setModalVisible] = useState(false);

  const { snacks, summary, addSnack } = useSnacks(selectedDate);

  const fabScale = useSharedValue(1);

  const handlePreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const handleNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setSelectedDate(newDate);
  };

  const handleAddSnack = async (name: string, calories: number, notes?: string) => {
    await addSnack(name, calories, notes);
    setModalVisible(false);
  };

  const handleFabPress = () => {
    fabScale.value = withSpring(0.9, {}, () => {
      fabScale.value = withSpring(1);
    });
    setModalVisible(true);
  };

  const fabAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fabScale.value }],
  }));

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.oatMilk} />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <DateHeader
            date={selectedDate}
            onPreviousDay={handlePreviousDay}
            onNextDay={handleNextDay}
          />
        </View>

        {/* Daily Summary */}
        <View style={styles.summaryContainer}>
          <DailySummary summary={summary} />
        </View>

        {/* Snack List */}
        <FlatList
          data={snacks}
          renderItem={({ item, index }) => (
            <SnackCard snack={item} index={index} />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            snacks.length === 0 && styles.listContentEmpty,
          ]}
          ListEmptyComponent={<EmptyState />}
          showsVerticalScrollIndicator={false}
        />

        {/* Floating Action Button */}
        <Animated.View style={[styles.fabContainer, fabAnimatedStyle]}>
          <Pressable
            style={({ pressed }) => [
              styles.fab,
              pressed && styles.fabPressed,
            ]}
            onPress={handleFabPress}
          >
            <View style={styles.fabIcon}>
              <View style={styles.fabIconHorizontal} />
              <View style={styles.fabIconVertical} />
            </View>
          </Pressable>
        </Animated.View>

        {/* Add Snack Modal */}
        <AddSnackModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSubmit={handleAddSnack}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.oatMilk,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.oatMilk,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  summaryContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100, // Space for FAB
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  fabContainer: {
    position: 'absolute',
    right: Spacing.lg,
    bottom: Spacing.xl,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.peachCoral,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  fabPressed: {
    opacity: 0.9,
  },
  fabIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabIconHorizontal: {
    position: 'absolute',
    width: 24,
    height: 3,
    backgroundColor: Colors.white,
    borderRadius: 2,
  },
  fabIconVertical: {
    position: 'absolute',
    width: 3,
    height: 24,
    backgroundColor: Colors.white,
    borderRadius: 2,
  },
});
