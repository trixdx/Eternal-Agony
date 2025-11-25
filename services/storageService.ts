
import { GameState } from '../types';

const STORAGE_KEY = 'eternal_agony_save_v1';

export const saveGame = (state: GameState): boolean => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch (e) {
    console.error("Failed to save echo:", e);
    return false;
  }
};

export const loadGame = (): GameState | null => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    return JSON.parse(serialized) as GameState;
  } catch (e) {
    console.error("Failed to load echo:", e);
    return null;
  }
};

export const hasSaveGame = (): boolean => {
  return !!localStorage.getItem(STORAGE_KEY);
};
