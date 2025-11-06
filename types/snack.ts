export interface Snack {
  id: string;
  name: string;
  calories: number;
  notes?: string;
  timestamp: number; // Unix timestamp
  date: string; // Format: YYYY-MM-DD for easy grouping
}

export interface DailySummary {
  totalSnacks: number;
  totalCalories: number;
}
