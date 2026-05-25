import { useCallback, useEffect, useRef, useState } from "react";
import { BOARD_SIZE, MAX_MISTAKES } from "../constants";
import {
  clearGame,
  loadGame,
  saveGame,
} from "../storage/gameStorage";
import type { Board, CellData, Difficulty, GameState } from "../types";
import { generatePuzzle } from "../utils/sudoku";
import { isBoardComplete, isBoardCorrect, isMoveCorrect } from "../utils/validation";

function createBoardFromPuzzle(puzzle: number[][]): Board {
  return puzzle.map((row) =>
    row.map((value): CellData => ({
      value: value !== 0 ? value : null,
      isFixed: value !== 0,
      notes: [],
    })),
  );
}

function boardToNumbers(board: Board): number[][] {
  return board.map((row) =>
    row.map((cell) => cell.value ?? 0),
  );
}

const defaultStats = { bestTimes: { easy: null, medium: null, hard: null }, gamesPlayed: 0, gamesWon: 0 };

export function useGame() {
  const [board, setBoard] = useState<Board>([]);
  const [solution, setSolution] = useState<number[][]>([]);
  const [puzzle, setPuzzle] = useState<number[][]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [hasSavedGame, setHasSavedGame] = useState(false);
  const [savedGameDifficulty, setSavedGameDifficulty] =
    useState<Difficulty | null>(null);
  const [savedGameTime, setSavedGameTime] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const saved = await loadGame();
        if (saved) {
          setBoard(saved.board);
          setSolution(saved.solution);
          setPuzzle(saved.puzzle);
          setDifficulty(saved.difficulty);
          setMistakes(saved.mistakes);
          setIsComplete(saved.isComplete);
          setElapsedSeconds(saved.elapsedSeconds);
          setHasSavedGame(true);
          setSavedGameDifficulty(saved.difficulty);
          setSavedGameTime(saved.elapsedSeconds);
        }
      } catch (e) {
        console.warn("Failed to load saved game:", e);
      }
      setIsLoading(false);
    })();
  }, []);

  const autoSave = useCallback(
    (currentBoard: Board, currentSolution: number[][], currentPuzzle: number[][], currentDifficulty: Difficulty | null, currentMistakes: number, currentComplete: boolean, currentSeconds: number) => {
      if (!currentDifficulty) return;

      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(() => {
        const state: GameState = {
          board: currentBoard,
          solution: currentSolution,
          puzzle: currentPuzzle,
          difficulty: currentDifficulty,
          mistakes: currentMistakes,
          isComplete: currentComplete,
          elapsedSeconds: currentSeconds,
        };
        saveGame(state);
      }, 500);
    },
    [],
  );

  const startNewGame = useCallback(
    (diff: Difficulty) => {
      const { puzzle: newPuzzle, solution: newSolution } =
        generatePuzzle(diff);
      const newBoard = createBoardFromPuzzle(newPuzzle);

      setBoard(newBoard);
      setSolution(newSolution);
      setPuzzle(newPuzzle);
      setDifficulty(diff);
      setSelectedCell(null);
      setMistakes(0);
      setIsComplete(false);
      setElapsedSeconds(0);
      setHasSavedGame(false);
      setSavedGameDifficulty(null);
      setSavedGameTime(0);

      clearGame();

      const state: GameState = {
        board: newBoard,
        solution: newSolution,
        puzzle: newPuzzle,
        difficulty: diff,
        mistakes: 0,
        isComplete: false,
        elapsedSeconds: 0,
      };
      saveGame(state);
    },
    [],
  );

  const selectCell = useCallback(
    (row: number, col: number) => {
      if (isComplete) return;
      setSelectedCell({ row, col });
    },
    [isComplete],
  );

  const enterNumber = useCallback(
    (num: number) => {
      if (!selectedCell || isComplete) return;
      const { row, col } = selectedCell;
      const cell = board[row]?.[col];
      if (!cell || cell.isFixed) return;

      const correct = isMoveCorrect(row, col, num, solution);

      if (correct) {
        const newBoard = board.map((r) => r.map((c) => ({ ...c })));
        newBoard[row][col].value = num;
        newBoard[row][col].isFixed = true;

        const solved = isBoardComplete(newBoard);
        const correctSolution = solved
          ? isBoardCorrect(newBoard, solution)
          : false;

        setBoard(newBoard);
        setIsComplete(correctSolution);
        autoSave(newBoard, solution, puzzle, difficulty, mistakes, correctSolution, elapsedSeconds);
      } else {
        const newMistakes = mistakes + 1;
        if (newMistakes >= MAX_MISTAKES) {
          setMistakes(newMistakes);
          setIsComplete(true);
          autoSave(board, solution, puzzle, difficulty, newMistakes, true, elapsedSeconds);
        } else {
          setMistakes(newMistakes);
          autoSave(board, solution, puzzle, difficulty, newMistakes, false, elapsedSeconds);
        }
      }
    },
    [
      selectedCell,
      isComplete,
      board,
      solution,
      puzzle,
      difficulty,
      mistakes,
      elapsedSeconds,
      autoSave,
    ],
  );

  const eraseCell = useCallback(() => {
    if (!selectedCell || isComplete) return;
    const { row, col } = selectedCell;
    const cell = board[row]?.[col];
    if (!cell || cell.isFixed) return;

    const newBoard = board.map((r) => r.map((c) => ({ ...c })));
    newBoard[row][col].value = null;
    newBoard[row][col].notes = [];

    setBoard(newBoard);
    autoSave(newBoard, solution, puzzle, difficulty, mistakes, false, elapsedSeconds);
  }, [
    selectedCell,
    isComplete,
    board,
    solution,
    puzzle,
    difficulty,
    mistakes,
    elapsedSeconds,
    autoSave,
  ]);

  const resetPuzzle = useCallback(() => {
    if (!puzzle.length) return;
    const newBoard = createBoardFromPuzzle(puzzle);
    setBoard(newBoard);
    setSelectedCell(null);
    setMistakes(0);
    setIsComplete(false);
    setElapsedSeconds(0);

    const state: GameState = {
      board: newBoard,
      solution,
      puzzle,
      difficulty: difficulty!,
      mistakes: 0,
      isComplete: false,
      elapsedSeconds: 0,
    };
    saveGame(state);
  }, [puzzle, solution, difficulty]);

  const continueGame = useCallback(() => {
    setHasSavedGame(false);
  }, []);

  return {
    board,
    solution,
    puzzle,
    difficulty,
    selectedCell,
    mistakes,
    isComplete,
    hasSavedGame,
    savedGameDifficulty,
    savedGameTime,
    isLoading,
    startNewGame,
    selectCell,
    enterNumber,
    eraseCell,
    resetPuzzle,
    continueGame,
    elapsedSeconds,
    setElapsedSeconds,
  };
}
