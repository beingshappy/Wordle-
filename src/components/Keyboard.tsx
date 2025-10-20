import { LetterStatus, Letter } from '../types';
import { getKeyboardLetterStatus } from '../utils/game';
import { Delete } from 'lucide-react';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  evaluations: Letter[][];
  disabled: boolean;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
];

export default function Keyboard({ onKeyPress, evaluations, disabled }: KeyboardProps) {
  const getKeyStatus = (key: string): LetterStatus => {
    if (key === 'ENTER' || key === 'BACKSPACE') return 'empty';
    return getKeyboardLetterStatus(key, evaluations);
  };

  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, i) => (
        <div key={`row-${i}`} className="keyboard-row">
          {row.map((key) => (
            <button
              key={key}
              onClick={() => onKeyPress(key)}
              disabled={disabled}
              className={`key key-${getKeyStatus(key)} ${
                key === 'ENTER' || key === 'BACKSPACE' ? 'key-wide' : ''
              }`}
            >
              {key === 'BACKSPACE' ? <Delete size={20} /> : key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
