import AsyncStorage from "@react-native-async-storage/async-storage";
import type { GameState, Stats } from "../types";

const GAME_STATE_KEY = "@sudoku_game_state";
const STATS_KEY = "@sudoku_stats";
const DARK_MODE_KEY = "@sudoku_dark_mode";

export async function saveGame(state: GameState): Promise<void> {
  const json = JSON.stringify(state);
  await AsyncStorage.setItem(GAME_STATE_KEY, json);
}

export async function loadGame(): Promise<GameState | null> {
  try {
    const json = await AsyncStorage.getItem(GAME_STATE_KEY);
    if (!json) return null;
    return JSON.parse(json) as GameState;
  } catch (e) {
    console.warn("Failed to parse saved game, clearing:", e);
    await clearGame();
    return null;
  }
}

export async function clearGame(): Promise<void> {
  await AsyncStorage.removeItem(GAME_STATE_KEY);
}

export async function saveStats(stats: Stats): Promise<void> {
  const json = JSON.stringify(stats);
  await AsyncStorage.setItem(STATS_KEY, json);
}

export async function loadStats(): Promise<Stats | null> {
  try {
    const json = await AsyncStorage.getItem(STATS_KEY);
    if (!json) return null;
    return JSON.parse(json) as Stats;
  } catch (e) {
    console.warn("Failed to parse saved stats:", e);
    return null;
  }
}

export async function saveDarkMode(enabled: boolean): Promise<void> {
  await AsyncStorage.setItem(DARK_MODE_KEY, JSON.stringify(enabled));
}

export async function loadDarkMode(): Promise<boolean | null> {
  try {
    const json = await AsyncStorage.getItem(DARK_MODE_KEY);
    if (!json) return null;
    return JSON.parse(json) as boolean;
  } catch (e) {
    console.warn("Failed to parse dark mode setting:", e);
    return null;
  }
}
