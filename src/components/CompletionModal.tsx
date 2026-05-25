import { Text, TouchableOpacity, View } from "react-native";
import type { Difficulty } from "../types";
import { MAX_MISTAKES } from "../constants";
import { formatTime } from "../utils/helpers";

interface CompletionModalProps {
  visible: boolean;
  difficulty: Difficulty | null;
  time: number;
  mistakes: number;
  onNewGame: () => void;
  onPlayAgain: () => void;
}

export default function CompletionModal({
  visible,
  difficulty,
  time,
  mistakes,
  onNewGame,
  onPlayAgain,
}: CompletionModalProps) {
  if (!visible) return null;

  const lost = mistakes >= MAX_MISTAKES;

  return (
    <View className="absolute inset-0 bg-black/50 dark:bg-black/70 items-center justify-center z-50">
      <View className="bg-white dark:bg-gray-800 rounded-2xl p-8 mx-8 w-72 items-center shadow-2xl">
        <Text className="text-4xl mb-3">{lost ? "😵" : "🎉"}</Text>
        <Text className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {lost ? "Game Over" : "Puzzle Solved!"}
        </Text>
        <Text className="text-base text-gray-500 dark:text-gray-400 mb-6">
          {lost ? "Too many mistakes" : "Great work!"}
        </Text>

        <View className="w-full gap-3 mb-6">
          <StatRow
            label="Difficulty"
            value={difficulty ? difficulty.charAt(0).toUpperCase() + difficulty.slice(1) : "-"}
          />
          <StatRow label="Time" value={formatTime(time)} />
          <StatRow label="Mistakes" value={`${mistakes}`} />
        </View>

        <TouchableOpacity
          className="w-full py-3 rounded-xl bg-indigo-500 dark:bg-indigo-600 items-center mb-3 active:bg-indigo-600 dark:active:bg-indigo-700"
          onPress={onPlayAgain}
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">
            Play Again
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="w-full py-3 rounded-xl bg-gray-100 dark:bg-gray-700 items-center active:bg-gray-200 dark:active:bg-gray-600"
          onPress={onNewGame}
          activeOpacity={0.8}
        >
          <Text className="text-gray-700 dark:text-gray-300 font-semibold text-base">
            New Game
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function StatRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View className="flex-row justify-between items-center">
      <Text className="text-gray-500 dark:text-gray-400 text-sm">
        {label}
      </Text>
      <Text className="text-gray-900 dark:text-gray-100 font-semibold text-sm">
        {value}
      </Text>
    </View>
  );
}
