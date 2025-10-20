import { Letter } from '../types';

interface GameBoardProps {
  guesses: string[];
  currentGuess: string;
  evaluations: Letter[][];
  maxGuesses: number;
  wordLength: number;
}

export default function GameBoard({
  guesses,
  currentGuess,
  evaluations,
  maxGuesses,
  wordLength,
}: GameBoardProps) {
  const empties = maxGuesses - guesses.length - (currentGuess ? 1 : 0);

  return (
    <div className="game-board">
      {evaluations.map((evaluation, i) => (
        <div key={`guess-${i}`} className="guess-row">
          {evaluation.map((letter, j) => (
            <div
              key={`letter-${i}-${j}`}
              className={`tile tile-${letter.status} tile-flip`}
              style={{ animationDelay: `${j * 0.15}s` }}
            >
              {letter.char}
            </div>
          ))}
        </div>
      ))}

      {currentGuess && (
        <div className="guess-row">
          {currentGuess.split('').map((char, i) => (
            <div key={`current-${i}`} className="tile tile-filled tile-pop">
              {char}
            </div>
          ))}
          {Array.from({ length: wordLength - currentGuess.length }).map((_, i) => (
            <div key={`empty-current-${i}`} className="tile"></div>
          ))}
        </div>
      )}

      {Array.from({ length: empties }).map((_, i) => (
        <div key={`empty-${i}`} className="guess-row">
          {Array.from({ length: wordLength }).map((_, j) => (
            <div key={`empty-tile-${i}-${j}`} className="tile"></div>
          ))}
        </div>
      ))}
    </div>
  );
}
