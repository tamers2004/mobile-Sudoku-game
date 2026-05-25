import { Text, View } from "react-native";
import { MAX_MISTAKES } from "../constants";

interface MistakeCounterProps {
  mistakes: number;
}

export default function MistakeCounter({ mistakes }: MistakeCounterProps) {
  const remaining = MAX_MISTAKES - mistakes;

  return (
    <View className="flex-row items-center gap-1">
      {Array.from({ length: MAX_MISTAKES }, (_, i) => (
        <View
          key={i}
          className={`w-5 h-5 rounded-full items-center justify-center ${
            i < mistakes
              ? "bg-red-100 dark:bg-red-900/50"
              : "bg-gray-100 dark:bg-gray-700"
          }`}
        >
          <Text
            className={`text-xs font-bold ${
              i < mistakes
                ? "text-red-500 dark:text-red-400"
                : "text-gray-400 dark:text-gray-500"
            }`}
          >
            ✕
          </Text>
        </View>
      ))}
    </View>
  );
}
