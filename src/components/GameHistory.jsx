import React from 'react';

const GameHistory = ({ history }) => {
  const getResultStyle = (result) => {
    switch (result) {
      case 'player':
        return {
          gradient: 'from-stake-accent-blue to-blue-600',
          label: 'P',
          glow: '0 0 15px rgba(0, 212, 255, 0.5)',
          borderColor: 'border-stake-accent-blue/50',
        };
      case 'banker':
        return {
          gradient: 'from-stake-accent-red to-red-600',
          label: 'B',
          glow: '0 0 15px rgba(255, 71, 87, 0.5)',
          borderColor: 'border-stake-accent-red/50',
        };
      case 'tie':
        return {
          gradient: 'from-stake-accent-green to-green-600',
          label: 'T',
          glow: '0 0 15px rgba(0, 231, 1, 0.5)',
          borderColor: 'border-stake-accent-green/50',
        };
      default:
        return {
          gradient: 'from-gray-500 to-gray-600',
          label: '?',
          glow: '0 0 10px rgba(107, 114, 128, 0.3)',
          borderColor: 'border-gray-400/50',
        };
    }
  };

  return (
    <div className="glass-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl border border-stake-border-glass">
      {/* Header */}
      <div className="relative mb-4 pb-3 border-b border-stake-border-subtle">
        <h3 className="text-stake-accent-gold text-lg sm:text-xl font-black tracking-wide text-center drop-shadow-lg">
          📊 HISTORY
        </h3>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-stake-accent-gold to-transparent"></div>
      </div>
      
      {/* Results - Horizontal scrolling timeline */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 min-h-[60px] items-center pb-2">
          {history.length === 0 ? (
            <div className="text-stake-text-muted text-xs sm:text-sm text-center w-full py-4">
              No games played yet
            </div>
          ) : (
            history.slice(-30).reverse().map((result, index) => {
              const style = getResultStyle(result);
              return (
                <div
                  key={index}
                  className={`
                    bg-gradient-to-br ${style.gradient}
                    min-w-[36px] w-9 h-9 sm:min-w-[40px] sm:w-10 sm:h-10 rounded-full 
                    flex items-center justify-center flex-shrink-0
                    text-white font-black text-xs sm:text-sm
                    shadow-lg
                    border-2 ${style.borderColor}
                    transform hover:scale-125 transition-all duration-200
                    cursor-pointer relative group
                    animate-fade-in
                  `}
                  title={result.charAt(0).toUpperCase() + result.slice(1) + ' win'}
                  style={{
                    boxShadow: style.glow,
                    animationDelay: `${index * 0.05}s`,
                  }}
                >
                  {style.label}
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full mb-2 hidden group-hover:block bg-stake-bg-elevated text-stake-text-primary text-xs py-1 px-2 rounded whitespace-nowrap z-10 shadow-xl">
                    {result.charAt(0).toUpperCase() + result.slice(1)}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      
      {history.length > 0 && (
        <div className="mt-3 pt-3 border-t border-stake-border-subtle text-center text-xs text-stake-text-muted">
          Last {Math.min(history.length, 30)} rounds
        </div>
      )}
    </div>
  );
};

export default GameHistory;
