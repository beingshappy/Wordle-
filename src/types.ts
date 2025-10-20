export type LetterStatus = 'correct' | 'present' | 'absent' | 'empty';

export interface Letter {
  char: string;
  status: LetterStatus;
}

export interface GameStats {
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  lastPlayedDate: string;
  guessDistribution: Record<number, number>;
}

export interface GameState {
  guesses: string[];
  currentGuess: string;
  gameStatus: 'playing' | 'won' | 'lost';
  solution: string;
  evaluations: Letter[][];
}
