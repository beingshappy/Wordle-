import { GameStats } from '../types';
import { X } from 'lucide-react';

interface StatsModalProps {
  stats: GameStats;
  onClose: () => void;
}

export default function StatsModal({ stats, onClose }: StatsModalProps) {
  const winPercentage = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;

  const maxDistribution = Math.max(...Object.values(stats.guessDistribution), 1);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Statistics</h2>
          <button onClick={onClose} className="icon-button">
            <X size={24} />
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat">
            <div className="stat-value">{stats.played}</div>
            <div className="stat-label">Played</div>
          </div>
          <div className="stat">
            <div className="stat-value">{winPercentage}</div>
            <div className="stat-label">Win %</div>
          </div>
          <div className="stat">
            <div className="stat-value">{stats.currentStreak}</div>
            <div className="stat-label">Current Streak</div>
          </div>
          <div className="stat">
            <div className="stat-value">{stats.maxStreak}</div>
            <div className="stat-label">Max Streak</div>
          </div>
        </div>

        <h3 className="distribution-title">Guess Distribution</h3>
        <div className="distribution">
          {[1, 2, 3, 4, 5, 6].map((num) => {
            const count = stats.guessDistribution[num] || 0;
            const percentage = (count / maxDistribution) * 100;
            return (
              <div key={num} className="distribution-row">
                <div className="distribution-label">{num}</div>
                <div className="distribution-bar-container">
                  <div
                    className="distribution-bar"
                    style={{ width: `${Math.max(percentage, count > 0 ? 5 : 0)}%` }}
                  >
                    <span className="distribution-count">{count}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
