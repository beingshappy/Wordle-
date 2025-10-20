import { GameStats } from '../types';

const STATS_KEY = 'wordle-stats';
const GAME_STATE_KEY = 'wordle-game-state';

export function getStats(): GameStats {
  const stored = localStorage.getItem(STATS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    played: 0,
    won: 0,
    currentStreak: 0,
    maxStreak: 0,
    lastPlayedDate: '',
    guessDistribution: {},
  };
}

export function saveStats(stats: GameStats): void {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export function updateStats(won: boolean, guesses: number, solution: string): GameStats {
  const stats = getStats();
  const today = getTodayString();

  stats.played++;

  if (won) {
    stats.won++;
    stats.guessDistribution[guesses] = (stats.guessDistribution[guesses] || 0) + 1;

    if (isConsecutiveDay(stats.lastPlayedDate, today)) {
      stats.currentStreak++;
    } else if (stats.lastPlayedDate !== today) {
      stats.currentStreak = 1;
    }

    stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
  } else {
    if (stats.lastPlayedDate !== today) {
      stats.currentStreak = 0;
    }
  }

  stats.lastPlayedDate = today;
  saveStats(stats);
  return stats;
}

export function saveGameState(state: any): void {
  localStorage.setItem(GAME_STATE_KEY, JSON.stringify(state));
}

export function loadGameState(): any {
  const stored = localStorage.getItem(GAME_STATE_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function clearGameState(): void {
  localStorage.removeItem(GAME_STATE_KEY);
}

function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

function isConsecutiveDay(lastDate: string, currentDate: string): boolean {
  if (!lastDate) return false;
  const last = new Date(lastDate);
  const current = new Date(currentDate);
  const diffTime = current.getTime() - last.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
}
