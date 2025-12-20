import React from 'react';

const GameHistory = ({ history }) => {
  const getResultColor = (result) => {
    switch (result) {
      case 'player':
        return 'bg-blue-500';
      case 'banker':
        return 'bg-red-500';
      case 'tie':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getResultLabel = (result) => {
    return result.charAt(0).toUpperCase();
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-lg">
      <h3 className="text-white text-lg font-bold mb-3">Recent Results</h3>
      <div className="flex gap-2 flex-wrap">
        {history.length === 0 ? (
          <div className="text-gray-400 text-sm">No games played yet</div>
        ) : (
          history.slice(-20).reverse().map((result, index) => (
            <div
              key={index}
              className={`
                ${getResultColor(result)} 
                w-8 h-8 rounded-full 
                flex items-center justify-center 
                text-white font-bold text-sm
                shadow-md
              `}
              title={result.charAt(0).toUpperCase() + result.slice(1)}
            >
              {getResultLabel(result)}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GameHistory;
