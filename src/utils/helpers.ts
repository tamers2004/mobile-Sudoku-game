import { BOARD_SIZE, BOX_SIZE } from "../constants";

export function getBoxOrigin(
  row: number,
  col: number,
): { boxRow: number; boxCol: number } {
  return {
    boxRow: Math.floor(row / BOX_SIZE) * BOX_SIZE,
    boxCol: Math.floor(col / BOX_SIZE) * BOX_SIZE,
  };
}

export function getRelatedCells(
  row: number,
  col: number,
): Array<{ row: number; col: number }> {
  const cells: Array<{ row: number; col: number }> = [];
  const { boxRow, boxCol } = getBoxOrigin(row, col);

  for (let i = 0; i < BOARD_SIZE; i++) {
    if (i !== col) cells.push({ row, col: i });
    if (i !== row) cells.push({ row: i, col });
  }

  for (let r = boxRow; r < boxRow + BOX_SIZE; r++) {
    for (let c = boxCol; c < boxCol + BOX_SIZE; c++) {
      if (r !== row && c !== col) {
        cells.push({ row: r, col: c });
      }
    }
  }

  return cells;
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
