import React from 'react';

const CHIP_VALUES = [5, 10, 25, 50, 100];

const ChipSelector = ({ selectedChip, onSelectChip, balance }) => {
  const getChipColor = (value) => {
    switch (value) {
      case 5:
        return 'bg-red-500 border-red-700';
      case 10:
        return 'bg-blue-500 border-blue-700';
      case 25:
        return 'bg-green-500 border-green-700';
      case 50:
        return 'bg-purple-500 border-purple-700';
      case 100:
        return 'bg-yellow-500 border-yellow-700';
      default:
        return 'bg-gray-500 border-gray-700';
    }
  };

  return (
    <div className="flex gap-3 justify-center items-center flex-wrap">
      <div className="text-white text-sm font-semibold mr-2">Select Chip:</div>
      {CHIP_VALUES.map((value) => (
        <button
          key={value}
          onClick={() => onSelectChip(value)}
          disabled={value > balance}
          className={`
            w-16 h-16 rounded-full border-4 shadow-lg
            flex flex-col items-center justify-center
            font-bold text-white text-sm
            transition-all duration-200
            ${getChipColor(value)}
            ${selectedChip === value ? 'ring-4 ring-white ring-offset-2 ring-offset-gray-800 scale-110' : ''}
            ${value > balance ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105 cursor-pointer'}
          `}
        >
          <div className="text-xs">$</div>
          <div className="text-lg">{value}</div>
        </button>
      ))}
    </div>
  );
};

export default ChipSelector;
