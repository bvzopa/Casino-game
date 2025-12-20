import React from 'react';

const Card = ({ card, hidden = false, dealIndex = 0 }) => {
  if (hidden) {
    return (
      <div className="w-20 h-28 sm:w-24 sm:h-32 md:w-28 md:h-36 card-holographic animate-holographic rounded-xl shadow-2xl border-2 border-stake-accent-blue/30 flex items-center justify-center transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-stake-accent-purple/10 via-transparent to-stake-accent-blue/10"></div>
        <div className="text-stake-accent-blue text-3xl sm:text-4xl z-10 drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">🂠</div>
      </div>
    );
  }

  const isRed = card.suit === '♥' || card.suit === '♦';
  const colorClass = isRed ? 'text-stake-accent-red' : 'text-gray-900';
  const glowClass = isRed ? 'drop-shadow-[0_0_5px_rgba(255,71,87,0.3)]' : 'drop-shadow-sm';

  return (
    <div 
      className="w-20 h-28 sm:w-24 sm:h-32 md:w-28 md:h-36 bg-gradient-to-br from-white via-gray-50 to-white rounded-xl shadow-2xl border-2 border-stake-border-subtle flex flex-col items-center justify-between p-2 sm:p-3 card-3d animate-deal transition-all duration-300 relative overflow-hidden group"
      style={{
        animationDelay: `${dealIndex * 0.2}s`,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
      }}
    >
      {/* Holographic shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      
      {/* Card content */}
      <div className={`text-lg sm:text-xl md:text-2xl font-bold ${colorClass} ${glowClass} z-10`}>
        {card.rank}
      </div>
      <div className={`text-3xl sm:text-4xl md:text-5xl ${colorClass} ${glowClass} z-10`}>
        {card.suit}
      </div>
      <div className={`text-lg sm:text-xl md:text-2xl font-bold ${colorClass} ${glowClass} rotate-180 z-10`}>
        {card.rank}
      </div>
      
      {/* Corner decorations */}
      <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-gray-300 rounded-tl opacity-50"></div>
      <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-gray-300 rounded-tr opacity-50"></div>
      <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-gray-300 rounded-bl opacity-50"></div>
      <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-gray-300 rounded-br opacity-50"></div>
    </div>
  );
};

export default Card;
