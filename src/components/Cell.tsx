import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import type { CellData } from "../types";

interface CellProps {
  cell: CellData;
  row: number;
  col: number;
  isSelected: boolean;
  isRelated: boolean;
  isSameValue: boolean;
  isConflict: boolean;
  isTopBorder: boolean;
  isBottomBorder: boolean;
  isLeftBorder: boolean;
  isRightBorder: boolean;
  onPress: (row: number, col: number) => void;
}

function Cell({
  cell,
  row,
  col,
  isSelected,
  isRelated,
  isSameValue,
  isConflict,
  isTopBorder,
  isBottomBorder,
  isLeftBorder,
  isRightBorder,
  onPress,
}: CellProps) {
  const bgColor = isSelected
    ? "bg-indigo-200 dark:bg-indigo-800"
    : isRelated || isSameValue
      ? "bg-indigo-100 dark:bg-indigo-900/60"
      : "bg-white dark:bg-gray-800";

  const textColor = cell.isFixed
    ? "text-gray-900 dark:text-gray-100"
    : isConflict
      ? "text-red-500 dark:text-red-400"
      : "text-indigo-600 dark:text-indigo-400";

  const textWeight = cell.isFixed ? "font-bold" : "font-medium";

  const borderClasses = [
    isTopBorder ? "border-t-2 border-t-gray-400 dark:border-t-gray-500" : "border-t-[0.5px] border-t-gray-300 dark:border-t-gray-600",
    isBottomBorder ? "border-b-2 border-b-gray-400 dark:border-b-gray-500" : "border-b-[0.5px] border-b-gray-300 dark:border-b-gray-600",
    isLeftBorder ? "border-l-2 border-l-gray-400 dark:border-l-gray-500" : "border-l-[0.5px] border-l-gray-300 dark:border-l-gray-600",
    isRightBorder ? "border-r-2 border-r-gray-400 dark:border-r-gray-500" : "border-r-[0.5px] border-r-gray-300 dark:border-r-gray-600",
  ].join(" ");

  return (
    <View
      className={`aspect-square items-center justify-center ${bgColor} ${borderClasses}`}
      style={{ width: "11.111%" }}
    >
      <Pressable
        onPress={() => onPress(row, col)}
        className="w-full h-full items-center justify-center"
      >
        {cell.value !== null && (
          <Text
            className={`text-lg ${textColor} ${textWeight}`}
            style={{ fontSize: 20 }}
          >
            {cell.value}
          </Text>
        )}
      </Pressable>
    </View>
  );
}

export default memo(Cell);
