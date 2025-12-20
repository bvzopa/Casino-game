import React from 'react';

const GameHistory = ({ history }) => {
  const getResultStyle = (result) => {
    switch (result) {
      case 'player':
        return {
          gradient: 'bg-gradient-to-br from-blue-500 to-blue-700',
          label: 'P',
          shadow: 'shadow-blue-500/50',
        };
      case 'banker':
        return {
          gradient: 'bg-gradient-to-br from-red-500 to-red-700',
          label: 'B',
          shadow: 'shadow-red-500/50',
        };
      case 'tie':
        return {
          gradient: 'bg-gradient-to-br from-green-500 to-green-700',
          label: 'T',
          shadow: 'shadow-green-500/50',
        };
      default:
        return {
          gradient: 'bg-gradient-to-br from-gray-500 to-gray-700',
          label: '?',
          shadow: 'shadow-gray-500/50',
        };
    }
  };

  const getResultLabel = (result) => {
    return result.charAt(0).toUpperCase();
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-xl p-5 shadow-2xl border-2 border-gray-700/50">
      {/* Header with decorative element */}
      <div className="relative mb-4 pb-3 border-b-2 border-yellow-600/50">
        <h3 className="text-yellow-400 text-xl font-black tracking-wide text-center drop-shadow-lg">
          📜 HISTORY
        </h3>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
      </div>
      
      <div className="flex gap-2 flex-wrap justify-center min-h-[60px]">
        {history.length === 0 ? (
          <div className="text-gray-400 text-sm text-center w-full py-4">
            No games played yet
          </div>
        ) : (
          history.slice(-20).reverse().map((result, index) => {
            const style = getResultStyle(result);
            return (
              <div
                key={index}
                className={`
                  ${style.gradient} 
                  w-10 h-10 rounded-full 
                  flex items-center justify-center 
                  text-white font-black text-base
                  shadow-xl ${style.shadow}
                  border-2 border-white/30
                  transform hover:scale-110 transition-transform duration-200
                  cursor-pointer
                `}
                title={result.charAt(0).toUpperCase() + result.slice(1) + ' win'}
                style={{
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 255, 255, 0.1)',
                }}
              >
                {style.label}
              </div>
            );
          })
        )}
      </div>
      
      {history.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-700/50 text-center text-xs text-gray-400">
          Last {Math.min(history.length, 20)} rounds
        </div>
      )}
    </div>
  );
};

export default GameHistory;
