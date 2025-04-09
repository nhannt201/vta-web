'use client';
import React from 'react';
import { counterButtonStyles } from '@/styles/formStyles';

interface PassengerCounterProps {
  label: string;
  sublabel?: string;
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  isIncrementDisabled?: boolean;
  isDecrementDisabled?: boolean;
}

const PassengerCounter: React.FC<PassengerCounterProps> = ({
  label,
  sublabel,
  count,
  onIncrement,
  onDecrement,
  isIncrementDisabled = false,
  isDecrementDisabled = false,
}) => {
  return (
    <div className="flex items-center justify-between mb-3 sm:mb-4 last:mb-0">
      <div>
        <div className="font-medium text-xs sm:text-sm">{label}</div>
        {sublabel && (
          <div className="text-xxs sm:text-xs text-gray-500">{sublabel}</div>
        )}
      </div>
      <div className="flex items-center">
        <button
          type="button"
          className={
            isDecrementDisabled
              ? counterButtonStyles.disabled
              : counterButtonStyles.enabled
          }
          onClick={onDecrement}
          disabled={isDecrementDisabled}
        >
          <span className="text-xs sm:text-sm">-</span>
        </button>
        <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
          {count}
        </span>
        <button
          type="button"
          className={
            isIncrementDisabled
              ? counterButtonStyles.disabled
              : counterButtonStyles.enabled
          }
          onClick={onIncrement}
          disabled={isIncrementDisabled}
        >
          <span className="text-xs sm:text-sm">+</span>
        </button>
      </div>
    </div>
  );
};

export default PassengerCounter;
