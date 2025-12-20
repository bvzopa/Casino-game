import React from 'react';

const Statistics = ({ stats }) => {
  const totalGames = stats.playerWins + stats.bankerWins + stats.ties;
  const playerPercentage = totalGames > 0 ? ((stats.playerWins / totalGames) * 100).toFixed(1) : 0;
  const bankerPercentage = totalGames > 0 ? ((stats.bankerWins / totalGames) * 100).toFixed(1) : 0;
  const tiePercentage = totalGames > 0 ? ((stats.ties / totalGames) * 100).toFixed(1) : 0;

  const StatItem = ({ label, value, color = 'text-white' }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-700">
      <span className="text-gray-300 text-sm">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  );

  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-lg">
      <h3 className="text-white text-lg font-bold mb-3">Statistics</h3>
      <div className="space-y-1">
        <StatItem label="Total Games" value={totalGames} />
        <StatItem label="Player Wins" value={`${stats.playerWins} (${playerPercentage}%)`} color="text-blue-400" />
        <StatItem label="Banker Wins" value={`${stats.bankerWins} (${bankerPercentage}%)`} color="text-red-400" />
        <StatItem label="Ties" value={`${stats.ties} (${tiePercentage}%)`} color="text-green-400" />
        <StatItem 
          label="Biggest Win" 
          value={`$${stats.biggestWin}`} 
          color={stats.biggestWin > 0 ? 'text-yellow-400' : 'text-white'} 
        />
        <StatItem 
          label="Current Streak" 
          value={stats.currentStreak > 0 ? `+${stats.currentStreak} wins` : stats.currentStreak < 0 ? `${stats.currentStreak} losses` : 'None'} 
          color={stats.currentStreak > 0 ? 'text-green-400' : stats.currentStreak < 0 ? 'text-red-400' : 'text-gray-400'} 
        />
      </div>
    </div>
  );
};

export default Statistics;
