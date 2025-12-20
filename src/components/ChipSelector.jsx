import React from 'react';

const CHIP_VALUES = [5, 10, 25, 50, 100];

const ChipSelector = ({ selectedChip, onSelectChip, balance }) => {
  const getChipStyle = (value) => {
    switch (value) {
      case 5:
        return {
          gradient: 'from-red-500 via-red-600 to-red-700',
          glow: 'rgba(239, 68, 68, 0.5)',
          border: 'border-red-400/50',
        };
      case 10:
        return {
          gradient: 'from-stake-accent-blue via-blue-500 to-blue-700',
          glow: 'rgba(0, 212, 255, 0.5)',
          border: 'border-stake-accent-blue/50',
        };
      case 25:
        return {
          gradient: 'from-stake-accent-green via-green-500 to-green-700',
          glow: 'rgba(0, 231, 1, 0.5)',
          border: 'border-stake-accent-green/50',
        };
      case 50:
        return {
          gradient: 'from-orange-500 via-orange-600 to-amber-700',
          glow: 'rgba(249, 115, 22, 0.5)',
          border: 'border-orange-400/50',
        };
      case 100:
        return {
          gradient: 'from-stake-accent-purple via-purple-600 to-stake-accent-pink',
          glow: 'rgba(179, 102, 255, 0.5)',
          border: 'border-stake-accent-purple/50',
        };
      default:
        return {
          gradient: 'from-gray-500 to-gray-700',
          glow: 'rgba(107, 114, 128, 0.5)',
          border: 'border-gray-400/50',
        };
    }
  };

  return (
    <div className="flex gap-3 sm:gap-4 justify-center items-center flex-wrap">
      <div className="text-stake-text-secondary text-xs sm:text-sm font-bold tracking-wide uppercase hidden sm:block">
        Select Chip:
      </div>
      {CHIP_VALUES.map((value) => {
        const style = getChipStyle(value);
        const isSelected = selectedChip === value;
        const isDisabled = value > balance;
        
        return (
          <button
            key={value}
            onClick={() => onSelectChip(value)}
            disabled={isDisabled}
            className={`
              relative chip-modern
              w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 shadow-2xl
              flex flex-col items-center justify-center
              font-bold text-white
              transition-all duration-300
              bg-gradient-to-br ${style.gradient}
              ${style.border}
              ${isSelected ? 'ring-4 ring-stake-accent-gold ring-offset-2 ring-offset-stake-bg-primary scale-110 shadow-glow-gold' : ''}
              ${isDisabled ? 'opacity-30 cursor-not-allowed grayscale' : 'hover:scale-110 hover:shadow-2xl cursor-pointer active:scale-95 hover-scale'}
            `}
            style={{
              boxShadow: isSelected 
                ? `0 0 30px ${style.glow}, 0 0 50px rgba(255, 215, 0, 0.4), 0 10px 30px rgba(0, 0, 0, 0.5)`
                : `0 0 15px ${style.glow}, 0 10px 25px rgba(0, 0, 0, 0.5)`,
            }}
          >
            <div className="text-xs font-semibold z-10 opacity-90">$</div>
            <div className="text-xl sm:text-2xl font-black z-10">{value}</div>
            
            {/* Inner decorative ring */}
            <div className="absolute inset-[6px] border-2 border-white/20 rounded-full pointer-events-none"></div>
            
            {/* Outer decorative segments */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-0.5 h-2 sm:h-3 bg-white/25 top-0 left-1/2 origin-bottom"
                  style={{
                    transform: `rotate(${i * 30}deg) translateX(-50%)`,
                  }}
                />
              ))}
            </div>
            
            {/* Center dot */}
            <div className="absolute w-1 h-1 bg-white/30 rounded-full pointer-events-none"></div>
          </button>
        );
      })}
    </div>
  );
};

export default ChipSelector;
