import React from 'react';

const StatItem = ({ label, value, color = 'text-white', icon = null }) => (
  <div className="flex justify-between items-center py-3 border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors duration-200 rounded px-2">
    <span className="text-gray-300 text-sm font-medium flex items-center gap-2">
      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </span>
    <span className={`font-bold text-base ${color} drop-shadow-lg`}>{value}</span>
  </div>
);

const Statistics = ({ stats }) => {
  const totalGames = stats.playerWins + stats.bankerWins + stats.ties;
  const playerPercentage = totalGames > 0 ? ((stats.playerWins / totalGames) * 100).toFixed(1) : 0;
  const bankerPercentage = totalGames > 0 ? ((stats.bankerWins / totalGames) * 100).toFixed(1) : 0;
  const tiePercentage = totalGames > 0 ? ((stats.ties / totalGames) * 100).toFixed(1) : 0;

  return (
    <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-xl p-5 shadow-2xl border-2 border-gray-700/50">
      {/* Header with decorative element */}
      <div className="relative mb-4 pb-3 border-b-2 border-yellow-600/50">
        <h3 className="text-yellow-400 text-xl font-black tracking-wide text-center drop-shadow-lg">
          📊 STATISTICS
        </h3>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
      </div>
      
      <div className="space-y-1">
        <StatItem 
          label="Total Games" 
          value={totalGames} 
          icon="🎲"
          color="text-white"
        />
        <StatItem 
          label="Player Wins" 
          value={`${stats.playerWins} (${playerPercentage}%)`} 
          color="text-blue-400" 
          icon="👤"
        />
        <StatItem 
          label="Banker Wins" 
          value={`${stats.bankerWins} (${bankerPercentage}%)`} 
          color="text-red-400" 
          icon="🏦"
        />
        <StatItem 
          label="Ties" 
          value={`${stats.ties} (${tiePercentage}%)`} 
          color="text-green-400" 
          icon="🤝"
        />
        <StatItem 
          label="Biggest Win" 
          value={`$${(stats.biggestWin || 0).toFixed(2)}`} 
          color={stats.biggestWin > 0 ? 'text-yellow-400' : 'text-white'} 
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
              ? 'text-green-400' 
              : stats.currentStreak < 0 
              ? 'text-red-400' 
              : 'text-gray-400'
          } 
          icon={stats.currentStreak > 0 ? '🔥' : stats.currentStreak < 0 ? '❄️' : '➖'}
        />
      </div>
    </div>
  );
};

export default Statistics;
