import { BOARD_SIZE, BOX_SIZE, DIFFICULTY_CONFIG } from "../constants";
import type { Difficulty } from "../types";

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function isValid(
  grid: number[][],
  row: number,
  col: number,
  num: number,
): boolean {
  for (let i = 0; i < BOARD_SIZE; i++) {
    if (grid[row][i] === num) return false;
    if (grid[i][col] === num) return false;
  }

  const boxRow = Math.floor(row / BOX_SIZE) * BOX_SIZE;
  const boxCol = Math.floor(col / BOX_SIZE) * BOX_SIZE;
  for (let r = boxRow; r < boxRow + BOX_SIZE; r++) {
    for (let c = boxCol; c < boxCol + BOX_SIZE; c++) {
      if (grid[r][c] === num) return false;
    }
  }

  return true;
}

export function solve(grid: number[][]): boolean {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (grid[row][col] === 0) {
        for (let num = 1; num <= BOARD_SIZE; num++) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            if (solve(grid)) return true;
            grid[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function countSolutions(grid: number[][], maxCount: number = 2): number {
  let count = 0;

  function solveAndCount(board: number[][]): boolean {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        if (board[row][col] === 0) {
          for (let num = 1; num <= BOARD_SIZE; num++) {
            if (isValid(board, row, col, num)) {
              board[row][col] = num;
              if (solveAndCount(board)) return true;
              board[row][col] = 0;
            }
          }
          return false;
        }
      }
    }

    count++;
    return count >= maxCount;
  }

  const copy = grid.map((row) => [...row]);
  solveAndCount(copy);
  return count;
}

function generateCompleteBoard(): number[][] {
  const grid: number[][] = Array.from({ length: BOARD_SIZE }, () =>
    Array(BOARD_SIZE).fill(0),
  );

  function fill(grid: number[][]): boolean {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        if (grid[row][col] === 0) {
          const candidates = shuffle(
            Array.from({ length: BOARD_SIZE }, (_, i) => i + 1),
          );
          for (const num of candidates) {
            if (isValid(grid, row, col, num)) {
              grid[row][col] = num;
              if (fill(grid)) return true;
              grid[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  fill(grid);
  return grid;
}

export function generatePuzzle(
  difficulty: Difficulty,
): { puzzle: number[][]; solution: number[][] } {
  const solution = generateCompleteBoard();
  const puzzle = solution.map((row) => [...row]);
  const cellsToRemove = DIFFICULTY_CONFIG[difficulty].cellsToRemove;

  const positions = shuffle(
    Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, i) => ({
      row: Math.floor(i / BOARD_SIZE),
      col: i % BOARD_SIZE,
    })),
  );

  let removed = 0;
  for (const { row, col } of positions) {
    if (removed >= cellsToRemove) break;

    const backup = puzzle[row][col];
    puzzle[row][col] = 0;

    const solutions = countSolutions(puzzle, 2);
    if (solutions === 1) {
      removed++;
    } else {
      puzzle[row][col] = backup;
    }
  }

  return { puzzle, solution };
}
