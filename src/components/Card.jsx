import React from 'react';

const Card = ({ card, hidden = false, dealIndex = 0 }) => {
  if (hidden) {
    return (
      <div className="w-20 h-28 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl shadow-2xl border-4 border-blue-800 flex items-center justify-center transform hover:scale-105 transition-transform duration-200">
        <div className="text-white text-3xl">🂠</div>
      </div>
    );
  }

  const isRed = card.suit === '♥' || card.suit === '♦';
  const colorClass = isRed ? 'text-red-600' : 'text-gray-900';

  return (
    <div 
      className="w-20 h-28 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-2xl border-2 border-gray-200 flex flex-col items-center justify-between p-2 card-3d animate-deal transform hover:scale-105 transition-all duration-200"
      style={{
        animationDelay: `${dealIndex * 0.15}s`,
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3), 0 6px 12px rgba(0, 0, 0, 0.2)'
      }}
    >
      <div className={`text-xl font-bold ${colorClass}`}>
        {card.rank}
      </div>
      <div className={`text-4xl ${colorClass} drop-shadow-sm`}>
        {card.suit}
      </div>
      <div className={`text-xl font-bold ${colorClass} rotate-180`}>
        {card.rank}
      </div>
    </div>
  );
};

export default Card;
