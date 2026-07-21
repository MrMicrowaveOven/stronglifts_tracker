import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'ironlog:v1';

const DEFAULT_STATE = {
  units: 'lb', // 'lb' | 'kg'
  barWeight: { lb: 45, kg: 20 },
  availablePlates: {
    lb: [45, 35, 25, 10, 5, 2.5],
    kg: [25, 20, 15, 10, 5, 2.5, 1.25],
  },
  lifts: {
    squat: { name: 'Squat', weight: { lb: 45, kg: 20 }, increment: { lb: 5, kg: 2.5 }, consecutiveFails: 0, history: [] },
    bench: { name: 'Bench Press', weight: { lb: 45, kg: 20 }, increment: { lb: 5, kg: 2.5 }, consecutiveFails: 0, history: [] },
    row: { name: 'Barbell Row', weight: { lb: 65, kg: 30 }, increment: { lb: 5, kg: 2.5 }, consecutiveFails: 0, history: [] },
    ohp: { name: 'Overhead Press', weight: { lb: 45, kg: 20 }, increment: { lb: 5, kg: 2.5 }, consecutiveFails: 0, history: [] },
    deadlift: { name: 'Deadlift', weight: { lb: 95, kg: 40 }, increment: { lb: 10, kg: 5 }, consecutiveFails: 0, history: [] },
  },
  nextWorkout: 'A', // 'A' | 'B'
  sessions: [], // completed workout logs
};

export async function loadState() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    // shallow-merge with defaults so new fields survive app updates
    return { ...DEFAULT_STATE, ...parsed, lifts: { ...DEFAULT_STATE.lifts, ...parsed.lifts } };
  } catch (e) {
    console.warn('Failed to load state, using defaults', e);
    return DEFAULT_STATE;
  }
}

export async function saveState(state) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    console.warn('Failed to save state', e);
    return false;
  }
}

export async function resetState() {
  await AsyncStorage.removeItem(KEY);
  return DEFAULT_STATE;
}

export { DEFAULT_STATE };
