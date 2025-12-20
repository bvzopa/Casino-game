import React from 'react';

const BettingArea = ({ bets, onPlaceBet, selectedChip, disabled }) => {
  const areas = [
    { type: 'player', label: 'PLAYER', color: 'bg-blue-700 hover:bg-blue-600', payout: '1:1' },
    { type: 'banker', label: 'BANKER', color: 'bg-red-700 hover:bg-red-600', payout: '0.95:1' },
    { type: 'tie', label: 'TIE', color: 'bg-green-700 hover:bg-green-600', payout: '8:1' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-3xl">
      {areas.map(({ type, label, color, payout }) => (
        <button
          key={type}
          onClick={() => onPlaceBet(type)}
          disabled={disabled || !selectedChip}
          className={`
            ${color} 
            text-white rounded-lg p-6 
            border-4 border-opacity-50 border-white
            shadow-xl transition-all duration-200
            ${disabled || !selectedChip ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105'}
            relative
          `}
        >
          <div className="text-2xl font-bold mb-2">{label}</div>
          <div className="text-sm opacity-80 mb-2">Pays {payout}</div>
          {bets[type] > 0 && (
            <div className="absolute top-2 right-2 bg-yellow-400 text-black rounded-full w-12 h-12 flex items-center justify-center font-bold border-2 border-yellow-600">
              ${bets[type]}
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default BettingArea;
