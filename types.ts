
export enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard',
}

export interface Task {
  id: number;
  text: string;
  difficulty: Difficulty;
  completed: boolean;
}

export interface UserProfileData {
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
}
