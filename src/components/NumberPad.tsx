import { useCallback } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { BOARD_SIZE } from "../constants";

interface NumberPadProps {
  onNumberPress: (num?: number) => void;
  onErase: () => void;
  usedNumbers: Set<number>;
}

export default function NumberPad({
  onNumberPress,
  onErase,
  usedNumbers,
}: NumberPadProps) {
  return (
    <View className="w-full max-w-[360px] gap-2">
      <View className="flex-row justify-center gap-2">
        {Array.from({ length: Math.ceil(BOARD_SIZE / 2) }, (_, i) => {
          const num = i + 1;
          const isUsed = usedNumbers.has(num);
          return (
            <NumberButton
              key={num}
              num={num}
              isUsed={isUsed}
              onPress={onNumberPress}
            />
          );
        })}
      </View>
      <View className="flex-row justify-center gap-2">
        {Array.from({ length: Math.floor(BOARD_SIZE / 2) }, (_, i) => {
          const num = i + 1 + Math.ceil(BOARD_SIZE / 2);
          const isUsed = usedNumbers.has(num);
          return (
            <NumberButton
              key={num}
              num={num}
              isUsed={isUsed}
              onPress={onNumberPress}
            />
          );
        })}
        <NumberButton key="erase" onPress={onErase} />
      </View>
    </View>
  );
}

interface NumberButtonProps {
  num?: number;
  isUsed?: boolean;
  onPress: (num?: number) => void;
}

function NumberButton({ num, isUsed, onPress }: NumberButtonProps) {
  const handlePress = useCallback(() => {
    onPress(num);
  }, [num, onPress]);

  if (!num) {
    return (
      <TouchableOpacity
        className="flex-1 items-center justify-center py-3 rounded-lg bg-gray-100 dark:bg-gray-700 active:bg-gray-200 dark:active:bg-gray-600"
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <Text className="text-lg text-gray-500 dark:text-gray-400 font-medium">
          ⌫
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      className={`flex-1 items-center justify-center py-3 rounded-lg active:bg-indigo-200 dark:active:bg-indigo-700 ${
        isUsed
          ? "bg-gray-50 dark:bg-gray-800"
          : "bg-indigo-50 dark:bg-indigo-900/50"
      }`}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Text
        className={`text-xl font-semibold ${
          isUsed
            ? "text-gray-400 dark:text-gray-600"
            : "text-indigo-600 dark:text-indigo-400"
        }`}
      >
        {num}
      </Text>
    </TouchableOpacity>
  );
}
