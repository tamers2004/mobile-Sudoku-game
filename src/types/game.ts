export type CellValue = number | null;

export interface CellData {
  value: CellValue;
  isFixed: boolean;
  notes: number[];
}

export type Board = CellData[][];

export type Difficulty = "easy" | "medium" | "hard";

export interface GameState {
  puzzle: number[][];
  solution: number[][];
  difficulty: Difficulty;
  mistakes: number;
  elapsedSeconds: number;
  board: CellData[][];
  isComplete: boolean;
}

export interface Stats {
  bestTimes: Record<Difficulty, number | null>;
  gamesPlayed: number;
  gamesWon: number;
}
