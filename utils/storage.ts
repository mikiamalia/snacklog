import AsyncStorage from '@react-native-async-storage/async-storage';
import { Snack } from '../types/snack';

const SNACKS_STORAGE_KEY = '@snacklog_snacks';

export const storageUtils = {
  /**
   * Get all snacks from storage
   */
  async getAllSnacks(): Promise<Snack[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(SNACKS_STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading snacks:', error);
      return [];
    }
  },

  /**
   * Save a new snack
   */
  async saveSnack(snack: Snack): Promise<void> {
    try {
      const snacks = await this.getAllSnacks();
      snacks.push(snack);
      // Sort by timestamp, most recent first
      snacks.sort((a, b) => b.timestamp - a.timestamp);
      const jsonValue = JSON.stringify(snacks);
      await AsyncStorage.setItem(SNACKS_STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving snack:', error);
      throw error;
    }
  },

  /**
   * Delete a snack by ID
   */
  async deleteSnack(id: string): Promise<void> {
    try {
      const snacks = await this.getAllSnacks();
      const filtered = snacks.filter(snack => snack.id !== id);
      const jsonValue = JSON.stringify(filtered);
      await AsyncStorage.setItem(SNACKS_STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Error deleting snack:', error);
      throw error;
    }
  },

  /**
   * Get snacks for a specific date
   */
  async getSnacksByDate(date: string): Promise<Snack[]> {
    try {
      const allSnacks = await this.getAllSnacks();
      return allSnacks.filter(snack => snack.date === date);
    } catch (error) {
      console.error('Error getting snacks by date:', error);
      return [];
    }
  },
};
