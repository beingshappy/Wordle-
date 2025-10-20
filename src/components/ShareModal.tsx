import { Letter } from '../types';
import { X, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ShareModalProps {
  guesses: number;
  maxGuesses: number;
  evaluations: Letter[][];
  won: boolean;
  onClose: () => void;
}

export default function ShareModal({
  guesses,
  maxGuesses,
  evaluations,
  won,
  onClose,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const generateShareText = () => {
    const scoreText = won ? `${guesses}/${maxGuesses}` : 'X/6';
    let text = `Wordle Clone ${scoreText}\n\n`;

    evaluations.forEach((evaluation) => {
      evaluation.forEach((letter) => {
        if (letter.status === 'correct') {
          text += '🟩';
        } else if (letter.status === 'present') {
          text += '🟨';
        } else {
          text += '⬜';
        }
      });
      text += '\n';
    });

    return text;
  };

  const handleCopy = async () => {
    const text = generateShareText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-share" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{won ? 'Congratulations!' : 'Better luck next time!'}</h2>
          <button onClick={onClose} className="icon-button">
            <X size={24} />
          </button>
        </div>

        <div className="share-content">
          <div className="share-score">
            {won ? `You won in ${guesses} ${guesses === 1 ? 'guess' : 'guesses'}!` : 'The game is over.'}
          </div>

          <div className="share-preview">
            {evaluations.map((evaluation, i) => (
              <div key={i} className="share-row">
                {evaluation.map((letter, j) => (
                  <div
                    key={j}
                    className={`share-tile share-tile-${letter.status}`}
                  ></div>
                ))}
              </div>
            ))}
          </div>

          <button onClick={handleCopy} className="button-primary share-button">
            {copied ? (
              <>
                <Check size={20} />
                Copied to Clipboard!
              </>
            ) : (
              <>
                <Copy size={20} />
                Share Results
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
