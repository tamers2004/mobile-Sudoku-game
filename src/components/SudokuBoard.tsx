import { useCallback, useMemo } from "react";
import { View } from "react-native";
import { BOARD_SIZE, BOX_SIZE } from "../constants";
import type { Board } from "../types";
import Cell from "./Cell";

interface SudokuBoardProps {
  board: Board;
  selectedCell: { row: number; col: number } | null;
  getConflictStatus: (row: number, col: number) => boolean;
  onCellPress: (row: number, col: number) => void;
}

export default function SudokuBoard({
  board,
  selectedCell,
  getConflictStatus,
  onCellPress,
}: SudokuBoardProps) {
  const selectedValue =
    selectedCell !== null
      ? board[selectedCell.row]?.[selectedCell.col]?.value
      : null;

  const isRelatedCell = useCallback(
    (row: number, col: number) => {
      if (!selectedCell) return false;
      if (row === selectedCell.row || col === selectedCell.col) return true;
      const sRow = Math.floor(selectedCell.row / BOX_SIZE) * BOX_SIZE;
      const sCol = Math.floor(selectedCell.col / BOX_SIZE) * BOX_SIZE;
      const cRow = Math.floor(row / BOX_SIZE) * BOX_SIZE;
      const cCol = Math.floor(col / BOX_SIZE) * BOX_SIZE;
      return sRow === cRow && sCol === cCol;
    },
    [selectedCell],
  );

  const isSameValue = useCallback(
    (row: number, col: number) => {
      if (!selectedCell || selectedValue === null) return false;
      if (row === selectedCell.row && col === selectedCell.col) return false;
      return board[row]?.[col]?.value === selectedValue;
    },
    [selectedCell, selectedValue, board],
  );

  const showBorderThick = useCallback(
    (index: number, isRow: boolean) => {
      const boxIdx = isRow
        ? Math.floor(index / BOX_SIZE)
        : Math.floor(index / BOX_SIZE);
      return index > 0 && index % BOX_SIZE === 0;
    },
    [],
  );

  return (
    <View className="w-full max-w-[360px] aspect-square bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg dark:shadow-gray-900">
      {board.map((row, rowIdx) => (
        <View key={rowIdx} className="flex-row">
          {row.map((cell, colIdx) => (
            <Cell
              key={colIdx}
              cell={cell}
              row={rowIdx}
              col={colIdx}
              isSelected={
                selectedCell?.row === rowIdx && selectedCell?.col === colIdx
              }
              isRelated={isRelatedCell(rowIdx, colIdx)}
              isSameValue={isSameValue(rowIdx, colIdx)}
              isConflict={getConflictStatus(rowIdx, colIdx)}
              isTopBorder={rowIdx % BOX_SIZE === 0}
              isBottomBorder={rowIdx === BOARD_SIZE - 1 || (rowIdx + 1) % BOX_SIZE === 0}
              isLeftBorder={colIdx % BOX_SIZE === 0}
              isRightBorder={colIdx === BOARD_SIZE - 1 || (colIdx + 1) % BOX_SIZE === 0}
              onPress={onCellPress}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
