import React from 'react';

const CHIP_VALUES = [5, 10, 25, 50, 100];

const ChipSelector = ({ selectedChip, onSelectChip, balance }) => {
  const getChipStyle = (value) => {
    switch (value) {
      case 5:
        return {
          gradient: 'bg-gradient-to-br from-red-500 via-red-600 to-red-700',
          border: 'border-red-900',
          shadow: 'shadow-red-500/50',
        };
      case 10:
        return {
          gradient: 'bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700',
          border: 'border-blue-900',
          shadow: 'shadow-blue-500/50',
        };
      case 25:
        return {
          gradient: 'bg-gradient-to-br from-green-500 via-green-600 to-green-700',
          border: 'border-green-900',
          shadow: 'shadow-green-500/50',
        };
      case 50:
        return {
          gradient: 'bg-gradient-to-br from-orange-500 via-orange-600 to-gray-900',
          border: 'border-orange-900',
          shadow: 'shadow-orange-500/50',
        };
      case 100:
        return {
          gradient: 'bg-gradient-to-br from-purple-600 via-purple-700 to-yellow-600',
          border: 'border-purple-900',
          shadow: 'shadow-purple-500/50',
        };
      default:
        return {
          gradient: 'bg-gradient-to-br from-gray-500 to-gray-700',
          border: 'border-gray-900',
          shadow: 'shadow-gray-500/50',
        };
    }
  };

  return (
    <div className="flex gap-4 justify-center items-center flex-wrap">
      <div className="text-white text-base font-bold mr-2 tracking-wide">SELECT CHIP:</div>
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
              relative chip-pattern
              w-20 h-20 rounded-full border-4 shadow-2xl
              flex flex-col items-center justify-center
              font-bold text-white
              transition-all duration-300
              ${style.gradient}
              ${style.border}
              ${isSelected ? 'ring-4 ring-yellow-400 ring-offset-4 ring-offset-gray-900 scale-110 shadow-xl ' + style.shadow : ''}
              ${isDisabled ? 'opacity-30 cursor-not-allowed grayscale' : 'hover:scale-110 hover:shadow-xl hover:' + style.shadow + ' cursor-pointer active:scale-95'}
            `}
            style={{
              boxShadow: isSelected 
                ? '0 0 20px rgba(255, 215, 0, 0.5), 0 10px 30px rgba(0, 0, 0, 0.4)'
                : '0 8px 20px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div className="text-xs font-semibold z-10">$</div>
            <div className="text-2xl font-black z-10">{value}</div>
            {/* Inner white ring */}
            <div className="absolute inset-[6px] border-2 border-white/20 rounded-full pointer-events-none"></div>
            {/* Outer decorative segments */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-3 bg-white/30 top-0 left-1/2 origin-bottom"
                  style={{
                    transform: `rotate(${i * 45}deg) translateX(-50%)`,
                  }}
                />
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default ChipSelector;
