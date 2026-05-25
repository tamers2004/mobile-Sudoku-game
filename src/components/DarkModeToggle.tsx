import { Text, TouchableOpacity } from "react-native";

interface DarkModeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export default function DarkModeToggle({
  isDark,
  onToggle,
}: DarkModeToggleProps) {
  return (
    <TouchableOpacity
      className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center active:bg-gray-200 dark:active:bg-gray-600"
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <Text className="text-base">{isDark ? "☀️" : "🌙"}</Text>
    </TouchableOpacity>
  );
}
