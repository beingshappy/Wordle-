import { Letter, LetterStatus } from '../types';

export function evaluateGuess(guess: string, solution: string): Letter[] {
  const result: Letter[] = [];
  const solutionArray = solution.split('');
  const guessArray = guess.split('');

  const solutionCharCount: Record<string, number> = {};
  solutionArray.forEach(char => {
    solutionCharCount[char] = (solutionCharCount[char] || 0) + 1;
  });

  guessArray.forEach((char, i) => {
    if (char === solutionArray[i]) {
      result[i] = { char, status: 'correct' };
      solutionCharCount[char]--;
    } else {
      result[i] = { char, status: 'empty' };
    }
  });

  guessArray.forEach((char, i) => {
    if (result[i].status === 'empty') {
      if (solutionCharCount[char] && solutionCharCount[char] > 0) {
        result[i] = { char, status: 'present' };
        solutionCharCount[char]--;
      } else {
        result[i] = { char, status: 'absent' };
      }
    }
  });

  return result;
}

export function getKeyboardLetterStatus(
  letter: string,
  evaluations: Letter[][]
): LetterStatus {
  let status: LetterStatus = 'empty';

  for (const evaluation of evaluations) {
    for (const letterEval of evaluation) {
      if (letterEval.char === letter) {
        if (letterEval.status === 'correct') {
          return 'correct';
        }
        if (letterEval.status === 'present' && status !== 'correct') {
          status = 'present';
        }
        if (letterEval.status === 'absent' && status === 'empty') {
          status = 'absent';
        }
      }
    }
  }

  return status;
}
