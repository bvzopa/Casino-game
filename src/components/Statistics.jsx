import React from 'react';

const StatItem = ({ label, value, color = 'text-stake-text-primary', icon = null, percentage = null }) => (
  <div className="py-3 border-b border-stake-border-subtle last:border-b-0 hover:bg-white/5 transition-colors duration-200 rounded-lg px-3 group">
    <div className="flex justify-between items-center mb-1">
      <span className="text-stake-text-secondary text-xs sm:text-sm font-medium flex items-center gap-2">
        {icon && <span className="text-base sm:text-lg">{icon}</span>}
        {label}
      </span>
      <span className={`font-bold text-sm sm:text-base ${color} drop-shadow-lg font-mono`}>{value}</span>
    </div>
    {percentage !== null && (
      <div className="w-full bg-stake-bg-primary/50 h-1.5 rounded-full overflow-hidden mt-2">
        <div 
          className={`h-full rounded-full transition-all duration-500 ${
            color === 'text-stake-accent-blue' ? 'bg-gradient-to-r from-stake-accent-blue to-blue-500' :
            color === 'text-stake-accent-red' ? 'bg-gradient-to-r from-stake-accent-red to-red-500' :
            color === 'text-stake-accent-green' ? 'bg-gradient-to-r from-stake-accent-green to-green-500' :
            'bg-gradient-to-r from-gray-400 to-gray-500'
          }`}
          style={{ 
            width: `${percentage}%`,
            boxShadow: percentage > 0 ? '0 0 10px currentColor' : 'none'
          }}
        ></div>
      </div>
    )}
  </div>
);

const Statistics = ({ stats }) => {
  const totalGames = stats.playerWins + stats.bankerWins + stats.ties;
  const playerPercentage = totalGames > 0 ? ((stats.playerWins / totalGames) * 100).toFixed(1) : 0;
  const bankerPercentage = totalGames > 0 ? ((stats.bankerWins / totalGames) * 100).toFixed(1) : 0;
  const tiePercentage = totalGames > 0 ? ((stats.ties / totalGames) * 100).toFixed(1) : 0;

  return (
    <div className="glass-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl border border-stake-border-glass">
      {/* Header */}
      <div className="relative mb-4 pb-3 border-b border-stake-border-subtle">
        <h3 className="text-stake-accent-gold text-lg sm:text-xl font-black tracking-wide text-center drop-shadow-lg">
          📈 STATS
        </h3>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-stake-accent-gold to-transparent"></div>
      </div>
      
      <div className="space-y-1">
        <StatItem 
          label="Total Games" 
          value={totalGames} 
          icon="🎲"
          color="text-stake-text-primary"
        />
        <StatItem 
          label="Player Wins" 
          value={`${stats.playerWins} (${playerPercentage}%)`} 
          color="text-stake-accent-blue" 
          icon="👤"
          percentage={parseFloat(playerPercentage)}
        />
        <StatItem 
          label="Banker Wins" 
          value={`${stats.bankerWins} (${bankerPercentage}%)`} 
          color="text-stake-accent-red" 
          icon="🏦"
          percentage={parseFloat(bankerPercentage)}
        />
        <StatItem 
          label="Ties" 
          value={`${stats.ties} (${tiePercentage}%)`} 
          color="text-stake-accent-green" 
          icon="🤝"
          percentage={parseFloat(tiePercentage)}
        />
        <StatItem 
          label="Biggest Win" 
          value={`$${(stats.biggestWin || 0).toFixed(2)}`} 
          color={stats.biggestWin > 0 ? 'text-stake-accent-gold' : 'text-stake-text-primary'} 
          icon="💰"
        />
        <StatItem 
          label="Current Streak" 
          value={
            stats.currentStreak > 0 
              ? `+${stats.currentStreak} wins` 
              : stats.currentStreak < 0 
              ? `${stats.currentStreak} losses` 
              : 'None'
          } 
          color={
            stats.currentStreak > 0 
              ? 'text-stake-accent-green' 
              : stats.currentStreak < 0 
              ? 'text-stake-accent-red' 
              : 'text-stake-text-muted'
          } 
          icon={stats.currentStreak > 0 ? '🔥' : stats.currentStreak < 0 ? '❄️' : '➖'}
        />
      </div>
    </div>
  );
};

export default Statistics;
