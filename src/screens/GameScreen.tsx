import { useCallback, useEffect, useMemo } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import type { Board, Difficulty } from "../types";
import {
  CompletionModal,
  DarkModeToggle,
  MistakeCounter,
  NumberPad,
  SudokuBoard,
  Timer,
} from "../components";
import { useTimer } from "../hooks/useTimer";

interface GameScreenProps {
  board: Board;
  selectedCell: { row: number; col: number } | null;
  mistakes: number;
  isComplete: boolean;
  difficulty: Difficulty | null;
  elapsedSeconds: number;
  isDark: boolean;
  onCellPress: (row: number, col: number) => void;
  onNumberPress: (num: number) => void;
  onErase: () => void;
  onReset: () => void;
  onNewGame: () => void;
  onPlayAgain: () => void;
  onBack: () => void;
  onToggleDarkMode: () => void;
}

export default function GameScreen({
  board,
  selectedCell,
  mistakes,
  isComplete,
  difficulty,
  elapsedSeconds,
  isDark,
  onCellPress,
  onNumberPress,
  onErase,
  onReset,
  onNewGame,
  onPlayAgain,
  onBack,
  onToggleDarkMode,
}: GameScreenProps) {
  const timer = useTimer(elapsedSeconds);

  useEffect(() => {
    timer.setElapsed(elapsedSeconds);
  }, []);

  useEffect(() => {
    if (isComplete) {
      timer.pause();
    } else if (!timer.isRunning && !isComplete) {
      if (board.length > 0) {
        timer.start();
      }
    }
  }, [isComplete, board.length]);

  const usedNumbers = useMemo(() => {
    const used = new Set<number>();
    for (let row = 0; row < board.length; row++) {
      for (let col = 0; col < (board[row]?.length ?? 0); col++) {
        const cell = board[row]?.[col];
        if (cell?.value !== null && cell?.isFixed) {
          used.add(cell.value);
        }
      }
    }
    return used;
  }, [board]);

  const handleNumberPress = useCallback(
    (num?: number) => {
      if (num !== undefined) onNumberPress(num);
    },
    [onNumberPress],
  );

  const getConflictStatus = useCallback(
    (_row: number, _col: number) => {
      return false;
    },
    [],
  );

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <View className="flex-row items-center justify-between px-4 pt-14 pb-2">
        <TouchableOpacity
          className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center active:bg-gray-200 dark:active:bg-gray-600"
          onPress={onBack}
          activeOpacity={0.7}
        >
          <Text className="text-base text-gray-600 dark:text-gray-400">←</Text>
        </TouchableOpacity>

        <Timer seconds={timer.seconds} />

        <View className="flex-row items-center gap-2">
          <MistakeCounter mistakes={mistakes} />
          <DarkModeToggle isDark={isDark} onToggle={onToggleDarkMode} />
        </View>
      </View>

      <View className="flex-1 items-center justify-center px-4">
        {board.length > 0 ? (
          <>
            <SudokuBoard
              board={board}
              selectedCell={selectedCell}
              getConflictStatus={getConflictStatus}
              onCellPress={onCellPress}
            />

            <NumberPad
              onNumberPress={handleNumberPress}
              onErase={onErase}
              usedNumbers={usedNumbers}
            />
          </>
        ) : (
          <View className="items-center gap-4">
            <Text className="text-2xl text-gray-400 dark:text-gray-600">🧩</Text>
            <Text className="text-base text-gray-400 dark:text-gray-500">
              No game in progress
            </Text>
          </View>
        )}
      </View>

      <View className="flex-row justify-center gap-4 pb-8 px-4">
        <ActionButton label="New Game" onPress={onNewGame} />
        <ActionButton label="Restart" onPress={onReset} />
      </View>

      <CompletionModal
        visible={isComplete}
        difficulty={difficulty}
        time={timer.seconds}
        mistakes={mistakes}
        onNewGame={onNewGame}
        onPlayAgain={onPlayAgain}
      />
    </View>
  );
}

function ActionButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      className="flex-1 py-3 rounded-xl bg-white dark:bg-gray-800 items-center active:bg-gray-50 dark:active:bg-gray-700 border border-gray-200 dark:border-gray-700"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </Text>
    </TouchableOpacity>
  );
}
