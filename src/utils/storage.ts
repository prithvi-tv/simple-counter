import { CounterState } from '../types/index';

const STORAGE_KEY = 'counter-state';

export const saveCounterState = (state: CounterState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save counter state:', error);
  }
};

export const loadCounterState = (): CounterState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as CounterState;
    }
  } catch (error) {
    console.error('Failed to load counter state:', error);
  }
  return { count: 0 };
};

export const clearCounterState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear counter state:', error);
  }
};