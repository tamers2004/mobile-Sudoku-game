import type { Difficulty } from "../types";

export const BOARD_SIZE = 9;
export const BOX_SIZE = 3;

export const MAX_MISTAKES = 3;

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { label: string; cellsToRemove: number; description: string }
> = {
  easy: {
    label: "Easy",
    cellsToRemove: 36,
    description: "More given numbers",
  },
  medium: {
    label: "Medium",
    cellsToRemove: 45,
    description: "Moderate challenge",
  },
  hard: {
    label: "Hard",
    cellsToRemove: 52,
    description: "Few given numbers",
  },
};
