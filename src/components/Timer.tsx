import { Text, View } from "react-native";
import { formatTime } from "../utils/helpers";

interface TimerProps {
  seconds: number;
}

export default function Timer({ seconds }: TimerProps) {
  return (
    <View className="flex-row items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700">
      <Text className="text-sm text-gray-500 dark:text-gray-400">⏱</Text>
      <Text className="text-sm font-mono text-gray-700 dark:text-gray-300 font-medium">
        {formatTime(seconds)}
      </Text>
    </View>
  );
}
