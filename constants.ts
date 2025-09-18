
import { Difficulty } from './types';

export const XP_VALUES: Record<Difficulty, number> = {
  [Difficulty.Easy]: 10,
  [Difficulty.Medium]: 25,
  [Difficulty.Hard]: 50,
};

export const LEVEL_UP_BASE = 100;
