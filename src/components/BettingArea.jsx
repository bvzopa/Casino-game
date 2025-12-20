import React from 'react';

const BettingArea = ({ bets, onPlaceBet, selectedChip, disabled }) => {
  const areas = [
    { 
      type: 'player', 
      label: 'PLAYER', 
      gradient: 'from-stake-accent-blue/80 via-blue-600/80 to-blue-700/80',
      hoverGlow: 'hover:shadow-glow-blue',
      borderColor: 'border-stake-accent-blue/40',
      neonColor: 'rgba(0, 212, 255, 0.4)',
      payout: '1:1' 
    },
    { 
      type: 'tie', 
      label: 'TIE', 
      gradient: 'from-stake-accent-green/80 via-green-600/80 to-green-700/80',
      hoverGlow: 'hover:shadow-glow-green',
      borderColor: 'border-stake-accent-green/40',
      neonColor: 'rgba(0, 231, 1, 0.4)',
      payout: '8:1' 
    },
    { 
      type: 'banker', 
      label: 'BANKER', 
      gradient: 'from-stake-accent-red/80 via-red-600/80 to-red-700/80',
      hoverGlow: 'hover:shadow-glow-purple',
      borderColor: 'border-stake-accent-red/40',
      neonColor: 'rgba(255, 71, 87, 0.4)',
      payout: '0.95:1' 
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-4xl mx-auto">
      {areas.map(({ type, label, gradient, hoverGlow, borderColor, neonColor, payout }) => (
        <button
          key={type}
          onClick={() => onPlaceBet(type)}
          disabled={disabled || !selectedChip}
          className={`
            glass-dark
            bg-gradient-to-br ${gradient}
            text-white rounded-xl sm:rounded-2xl p-6 sm:p-8 
            border-2 ${borderColor}
            shadow-xl transition-all duration-300
            relative overflow-hidden group
            ${disabled || !selectedChip 
              ? 'opacity-40 cursor-not-allowed' 
              : `cursor-pointer ${hoverGlow} hover:scale-105 hover:border-opacity-100 active:scale-95 hover-scale btn-ripple`
            }
          `}
          style={{
            boxShadow: disabled || !selectedChip 
              ? '0 4px 20px rgba(0, 0, 0, 0.3)' 
              : `0 4px 20px rgba(0, 0, 0, 0.4), 0 0 30px ${neonColor}`,
          }}
        >
          {/* Neon glow border effect on hover */}
          <div className={`absolute inset-0 rounded-xl sm:rounded-2xl border-2 ${borderColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
               style={{ boxShadow: `inset 0 0 20px ${neonColor}` }}></div>
          
          {/* Corner accent lines */}
          <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-white/20 rounded-tl-lg"></div>
          <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-white/20 rounded-tr-lg"></div>
          <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-white/20 rounded-bl-lg"></div>
          <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-white/20 rounded-br-lg"></div>
          
          <div className="relative z-10">
            <div className="text-2xl sm:text-3xl font-black mb-2 tracking-wider drop-shadow-lg">{label}</div>
            <div className="text-xs sm:text-sm font-semibold opacity-80 glass px-3 py-1 rounded-full inline-block">
              PAYS {payout}
            </div>
          </div>
          
          {bets[type] > 0 && (
            <div className="absolute top-3 right-3 bg-gradient-to-br from-stake-accent-gold via-yellow-500 to-amber-600 text-gray-900 rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center font-black border-3 border-stake-accent-gold/50 shadow-glow-gold animate-chip-drop z-20">
              <div className="text-center">
                <div className="text-xs">$</div>
                <div className="text-base sm:text-lg leading-none font-mono">{bets[type]}</div>
              </div>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default BettingArea;
