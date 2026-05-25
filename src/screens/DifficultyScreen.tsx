import { useCallback } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import type { Difficulty } from "../types";
import { DIFFICULTY_CONFIG } from "../constants";

interface DifficultyScreenProps {
  onSelectDifficulty: (difficulty: Difficulty) => void;
  hasSavedGame: boolean;
  savedGameDifficulty: Difficulty | null;
  savedGameTime: number;
  onContinueGame: () => void;
}

export default function DifficultyScreen({
  onSelectDifficulty,
  hasSavedGame,
  savedGameDifficulty,
  savedGameTime,
  onContinueGame,
}: DifficultyScreenProps) {
  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950 items-center justify-center px-6">
      <Text className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-1">
        Sudoku
      </Text>
      <Text className="text-base text-gray-500 dark:text-gray-400 mb-10">
        Choose a difficulty
      </Text>

      {hasSavedGame && (
        <View className="w-full max-w-xs mb-6">
          <TouchableOpacity
            className="w-full py-3 rounded-xl bg-indigo-500 dark:bg-indigo-600 items-center flex-row justify-center gap-2 active:bg-indigo-600 dark:active:bg-indigo-700"
            onPress={onContinueGame}
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold">▶ Continue Game</Text>
            {savedGameDifficulty && (
              <Text className="text-indigo-200 text-sm">
                ({savedGameDifficulty.charAt(0).toUpperCase() + savedGameDifficulty.slice(1)})
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      <View className="w-full max-w-xs gap-3">
        {(Object.entries(DIFFICULTY_CONFIG) as [Difficulty, typeof DIFFICULTY_CONFIG['easy']][]).map(
          ([key, config], index) => (
            <TouchableOpacity
              key={key}
              className="w-full py-4 px-5 rounded-xl bg-white dark:bg-gray-800 shadow-sm dark:shadow-gray-900 active:bg-indigo-50 dark:active:bg-indigo-900/30 border border-gray-200 dark:border-gray-700"
              onPress={() => onSelectDifficulty(key)}
              activeOpacity={0.7}
            >
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {config.label}
              </Text>
              <Text className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {config.description}
              </Text>
            </TouchableOpacity>
          ),
        )}
      </View>
    </View>
  );
}
