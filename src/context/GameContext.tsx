import { createContext, useContext } from "react";
import type { Board, Difficulty } from "../types";

interface GameContextType {
  board: Board;
  solution: number[][];
  puzzle: number[][];
  difficulty: Difficulty | null;
  selectedCell: { row: number; col: number } | null;
  mistakes: number;
  isComplete: boolean;
  hasSavedGame: boolean;
  savedGameDifficulty: Difficulty | null;
  savedGameTime: number;
  isLoading: boolean;
  elapsedSeconds: number;
  isDark: boolean;

  startNewGame: (difficulty: Difficulty) => void;
  selectCell: (row: number, col: number) => void;
  enterNumber: (num: number) => void;
  eraseCell: () => void;
  resetPuzzle: () => void;
  continueGame: () => void;
  setElapsedSeconds: (seconds: number) => void;
  toggleDarkMode: () => void;
}

export const GameContext = createContext<GameContextType>(null!);

export function useGameContext() {
  return useContext(GameContext);
}
