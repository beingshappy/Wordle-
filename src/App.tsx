import { useState, useEffect, useCallback } from 'react';
import { BarChart3, Settings, HelpCircle } from 'lucide-react';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import StatsModal from './components/StatsModal';
import ShareModal from './components/ShareModal';
import SettingsModal from './components/SettingsModal';
import { GameStats, Letter } from './types';
import { evaluateGuess } from './utils/game';
import { getDailyWord, isValidWord } from './utils/words';
import { getStats, updateStats, saveGameState, loadGameState, clearGameState } from './utils/storage';

const MAX_GUESSES = 6;

function App() {
  const [wordLength, setWordLength] = useState(5);
  const [solution, setSolution] = useState('');
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [evaluations, setEvaluations] = useState<Letter[][]>([]);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [stats, setStats] = useState<GameStats>(getStats());
  const [showStats, setShowStats] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [notification, setNotification] = useState('');

  const initializeGame = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    const savedState = loadGameState();

    const dailyWord = getDailyWord(wordLength);

    if (savedState && savedState.date === today && savedState.wordLength === wordLength) {
      setSolution(savedState.solution);
      setGuesses(savedState.guesses);
      setEvaluations(savedState.evaluations);
      setGameStatus(savedState.gameStatus);
    } else {
      clearGameState();
      setSolution(dailyWord);
      setGuesses([]);
      setCurrentGuess('');
      setEvaluations([]);
      setGameStatus('playing');
    }
  }, [wordLength]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Enter') {
        handleKeyPress('ENTER');
      } else if (e.key === 'Backspace') {
        handleKeyPress('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, guesses, gameStatus, solution, wordLength]);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 2000);
  };

  const handleKeyPress = (key: string) => {
    if (gameStatus !== 'playing') return;

    if (key === 'ENTER') {
      if (currentGuess.length !== wordLength) {
        showNotification('Not enough letters');
        return;
      }

      if (!isValidWord(currentGuess, wordLength)) {
        showNotification('Not in word list');
        return;
      }

      const evaluation = evaluateGuess(currentGuess, solution);
      const newGuesses = [...guesses, currentGuess];
      const newEvaluations = [...evaluations, evaluation];

      setGuesses(newGuesses);
      setEvaluations(newEvaluations);
      setCurrentGuess('');

      const won = currentGuess === solution;
      const lost = newGuesses.length >= MAX_GUESSES && !won;

      if (won || lost) {
        const newStatus = won ? 'won' : 'lost';
        setGameStatus(newStatus);
        const newStats = updateStats(won, newGuesses.length, solution);
        setStats(newStats);

        const today = new Date().toISOString().split('T')[0];
        saveGameState({
          date: today,
          wordLength,
          solution,
          guesses: newGuesses,
          evaluations: newEvaluations,
          gameStatus: newStatus,
        });

        setTimeout(() => setShowShare(true), 1500);
      } else {
        const today = new Date().toISOString().split('T')[0];
        saveGameState({
          date: today,
          wordLength,
          solution,
          guesses: newGuesses,
          evaluations: newEvaluations,
          gameStatus: 'playing',
        });
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (currentGuess.length < wordLength && /^[A-Z]$/.test(key)) {
      setCurrentGuess((prev) => prev + key);
    }
  };

  const handleWordLengthChange = (length: number) => {
    if (gameStatus === 'playing' && guesses.length > 0) {
      showNotification('Finish current game first');
      return;
    }
    setWordLength(length);
    setShowSettings(false);
  };

  return (
    <div className="app">
      <header className="header">
        <button onClick={() => setShowHelp(true)} className="icon-button">
          <HelpCircle size={24} />
        </button>
        <h1 className="title">Wordle</h1>
        <div className="header-actions">
          <button onClick={() => setShowStats(true)} className="icon-button">
            <BarChart3 size={24} />
          </button>
          <button onClick={() => setShowSettings(true)} className="icon-button">
            <Settings size={24} />
          </button>
        </div>
      </header>

      {notification && <div className="notification">{notification}</div>}

      <main className="main">
        <GameBoard
          guesses={guesses}
          currentGuess={currentGuess}
          evaluations={evaluations}
          maxGuesses={MAX_GUESSES}
          wordLength={wordLength}
        />

        <Keyboard
          onKeyPress={handleKeyPress}
          evaluations={evaluations}
          disabled={gameStatus !== 'playing'}
        />
      </main>

      {showStats && <StatsModal stats={stats} onClose={() => setShowStats(false)} />}

      {showShare && (
        <ShareModal
          guesses={guesses.length}
          maxGuesses={MAX_GUESSES}
          evaluations={evaluations}
          won={gameStatus === 'won'}
          onClose={() => setShowShare(false)}
        />
      )}

      {showSettings && (
        <SettingsModal
          wordLength={wordLength}
          onWordLengthChange={handleWordLengthChange}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showHelp && (
        <div className="modal-overlay" onClick={() => setShowHelp(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>How to Play</h2>
              <button onClick={() => setShowHelp(false)} className="icon-button">
                <span>×</span>
              </button>
            </div>
            <div className="help-content">
              <p>Guess the word in 6 tries.</p>
              <ul>
                <li>Each guess must be a valid word</li>
                <li>The color of the tiles will change to show how close your guess was</li>
              </ul>
              <div className="help-examples">
                <div className="help-example">
                  <div className="tile tile-correct">W</div>
                  <span>W is in the word and in the correct spot</span>
                </div>
                <div className="help-example">
                  <div className="tile tile-present">O</div>
                  <span>O is in the word but in the wrong spot</span>
                </div>
                <div className="help-example">
                  <div className="tile tile-absent">R</div>
                  <span>R is not in the word</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
