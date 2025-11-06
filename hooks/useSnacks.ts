import { useState, useEffect, useCallback } from 'react';
import { Snack, DailySummary } from '../types/snack';
import { storageUtils } from '../utils/storage';
import { formatDateKey } from '../utils/dateUtils';

export function useSnacks(selectedDate: Date) {
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState<DailySummary>({
    totalSnacks: 0,
    totalCalories: 0,
  });

  const dateKey = formatDateKey(selectedDate);

  /**
   * Load snacks for the selected date
   */
  const loadSnacks = useCallback(async () => {
    try {
      setLoading(true);
      const daySnacks = await storageUtils.getSnacksByDate(dateKey);
      setSnacks(daySnacks);

      // Calculate summary
      const totalSnacks = daySnacks.length;
      const totalCalories = daySnacks.reduce((sum, snack) => sum + snack.calories, 0);
      setSummary({ totalSnacks, totalCalories });
    } catch (error) {
      console.error('Error loading snacks:', error);
    } finally {
      setLoading(false);
    }
  }, [dateKey]);

  /**
   * Add a new snack
   */
  const addSnack = useCallback(async (name: string, calories: number, notes?: string) => {
    try {
      const newSnack: Snack = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name,
        calories,
        notes,
        timestamp: Date.now(),
        date: dateKey,
      };

      await storageUtils.saveSnack(newSnack);
      await loadSnacks(); // Reload to get updated list
    } catch (error) {
      console.error('Error adding snack:', error);
      throw error;
    }
  }, [dateKey, loadSnacks]);

  /**
   * Delete a snack
   */
  const deleteSnack = useCallback(async (id: string) => {
    try {
      await storageUtils.deleteSnack(id);
      await loadSnacks(); // Reload to get updated list
    } catch (error) {
      console.error('Error deleting snack:', error);
      throw error;
    }
  }, [loadSnacks]);

  // Load snacks when the selected date changes
  useEffect(() => {
    loadSnacks();
  }, [loadSnacks]);

  return {
    snacks,
    loading,
    summary,
    addSnack,
    deleteSnack,
    refreshSnacks: loadSnacks,
  };
}
