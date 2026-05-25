import { BOARD_SIZE } from "../constants";
import type { Board } from "../types";
import { isValid as isValidPlacement } from "./sudoku";

export function canPlaceValue(board: Board, value: number): boolean {
  return value >= 1 && value <= BOARD_SIZE;
}

export function isBoardComplete(board: Board): boolean {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col].value === null) return false;
    }
  }
  return true;
}

export function isBoardCorrect(
  board: Board,
  solution: number[][],
): boolean {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col].value !== solution[row][col]) return false;
    }
  }
  return true;
}

export function getConflicts(
  board: Board,
  solution: number[][],
): boolean[][] {
  const conflicts: boolean[][] = Array.from({ length: BOARD_SIZE }, () =>
    Array(BOARD_SIZE).fill(false),
  );

  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const cell = board[row][col];
      if (!cell.isFixed && cell.value !== null) {
        conflicts[row][col] = cell.value !== solution[row][col];
      }
    }
  }

  return conflicts;
}

export function isMoveCorrect(
  row: number,
  col: number,
  value: number,
  solution: number[][],
): boolean {
  return value === solution[row][col];
}
