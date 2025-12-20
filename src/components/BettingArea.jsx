import React from 'react';

const BettingArea = ({ bets, onPlaceBet, selectedChip, disabled }) => {
  const areas = [
    { 
      type: 'player', 
      label: 'PLAYER', 
      gradient: 'bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800',
      hoverGradient: 'hover:from-blue-500 hover:via-blue-600 hover:to-blue-700',
      borderColor: 'border-blue-400',
      payout: '1:1' 
    },
    { 
      type: 'banker', 
      label: 'BANKER', 
      gradient: 'bg-gradient-to-br from-red-600 via-red-700 to-red-900',
      hoverGradient: 'hover:from-red-500 hover:via-red-600 hover:to-red-800',
      borderColor: 'border-red-400',
      payout: '0.95:1' 
    },
    { 
      type: 'tie', 
      label: 'TIE', 
      gradient: 'bg-gradient-to-br from-green-600 via-green-700 to-green-800',
      hoverGradient: 'hover:from-green-500 hover:via-green-600 hover:to-green-700',
      borderColor: 'border-green-400',
      payout: '8:1' 
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-3xl mx-auto">
      {areas.map(({ type, label, gradient, hoverGradient, borderColor, payout }) => (
        <button
          key={type}
          onClick={() => onPlaceBet(type)}
          disabled={disabled || !selectedChip}
          className={`
            ${gradient} ${hoverGradient}
            text-white rounded-xl p-8 
            border-4 ${borderColor}
            shadow-2xl transition-all duration-300
            felt-texture
            ${disabled || !selectedChip 
              ? 'opacity-50 cursor-not-allowed' 
              : 'cursor-pointer hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] active:scale-95'
            }
            relative overflow-hidden
          `}
          style={{
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Decorative corner elements */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-white/30 rounded-tl"></div>
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-white/30 rounded-tr"></div>
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-white/30 rounded-bl"></div>
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-white/30 rounded-br"></div>
          
          <div className="text-3xl font-black mb-2 tracking-wider drop-shadow-lg">{label}</div>
          <div className="text-sm font-semibold opacity-90 bg-black/20 rounded px-2 py-1 inline-block">
            PAYS {payout}
          </div>
          
          {bets[type] > 0 && (
            <div className="absolute top-3 right-3 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 text-gray-900 rounded-full w-16 h-16 flex items-center justify-center font-black border-4 border-yellow-300 shadow-2xl animate-chip-drop">
              <div className="text-center">
                <div className="text-xs">$</div>
                <div className="text-lg leading-none">{bets[type]}</div>
              </div>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default BettingArea;
