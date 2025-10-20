import { X } from 'lucide-react';

interface SettingsModalProps {
  wordLength: number;
  onWordLengthChange: (length: number) => void;
  onClose: () => void;
}

export default function SettingsModal({
  wordLength,
  onWordLengthChange,
  onClose,
}: SettingsModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Settings</h2>
          <button onClick={onClose} className="icon-button">
            <X size={24} />
          </button>
        </div>

        <div className="settings-content">
          <div className="setting-item">
            <div className="setting-label">
              <h3>Word Length</h3>
              <p>Choose the length of the daily word</p>
            </div>
            <div className="word-length-selector">
              {[5, 6, 7].map((length) => (
                <button
                  key={length}
                  onClick={() => onWordLengthChange(length)}
                  className={`word-length-button ${
                    wordLength === length ? 'active' : ''
                  }`}
                >
                  {length}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
