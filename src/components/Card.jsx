import React from 'react';

const Card = ({ card, hidden = false }) => {
  if (hidden) {
    return (
      <div className="w-16 h-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-lg border-2 border-blue-900 flex items-center justify-center">
        <div className="text-white text-2xl">🂠</div>
      </div>
    );
  }

  const isRed = card.suit === '♥' || card.suit === '♦';
  const colorClass = isRed ? 'text-red-600' : 'text-black';

  return (
    <div className="w-16 h-24 bg-white rounded-lg shadow-lg border-2 border-gray-300 flex flex-col items-center justify-between p-2">
      <div className={`text-lg font-bold ${colorClass}`}>
        {card.rank}
      </div>
      <div className={`text-3xl ${colorClass}`}>
        {card.suit}
      </div>
      <div className={`text-lg font-bold ${colorClass} rotate-180`}>
        {card.rank}
      </div>
    </div>
  );
};

export default Card;
