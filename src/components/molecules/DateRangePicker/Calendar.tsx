'use client';
import React from 'react';
import { format, getMonth } from 'date-fns';
import { CalendarProps } from './types';
import {
  getDaysArray,
  isDateDisabled,
  isStartDate,
  isEndDate,
  isInRange,
  isPreview,
} from './utils';

const Calendar: React.FC<CalendarProps> = ({
  currentMonth,
  currentYear,
  startDate,
  endDate,
  hoveredDate,
  selectionState,
  minDate,
  maxDate,
  onDateClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  const daysArray = getDaysArray(currentYear, currentMonth);

  return (
    <div className="grid grid-cols-7 gap-1">
      {daysArray.map((date, index) => {
        const isCurrentMonth = getMonth(date) === currentMonth;
        const disabled = isDateDisabled(date, minDate, maxDate);
        const isStart = isStartDate(date, startDate);
        const isEnd = isEndDate(date, endDate);
        const isRangeDay = isInRange(date, startDate, endDate);
        const isPrev = isPreview(date, hoveredDate, startDate, selectionState);

        // Determine classes based on state
        let cellClass =
          'relative h-10 sm:h-12 flex items-center justify-center text-sm rounded-md calendar-day ';

        if (!isCurrentMonth) {
          cellClass += 'text-gray-300 ';
        } else if (disabled) {
          cellClass += 'text-gray-300 cursor-not-allowed ';
        } else {
          cellClass += 'hover:bg-blue-50 cursor-pointer ';
        }

        if (isStart) {
          cellClass += 'bg-blue-500 text-white hover:bg-blue-600 ';
        } else if (isEnd) {
          cellClass += 'bg-red-500 text-white hover:bg-red-600 ';
        } else if (isRangeDay || isPrev) {
          cellClass += 'bg-blue-100 ';
        }

        return (
          <div
            key={index}
            className={cellClass}
            onClick={() => !disabled && onDateClick(date)}
            onMouseEnter={() => onMouseEnter(date)}
            onMouseLeave={onMouseLeave}
          >
            <span className="relative z-10">{format(date, 'd')}</span>

            {/* Add small label indicators for start/end dates */}
            {isStart && (
              <span className="absolute -top-1 -left-1 z-20 w-2 h-2 bg-blue-200 rounded-full"></span>
            )}
            {isEnd && (
              <span className="absolute -top-1 -right-1 z-20 w-2 h-2 bg-red-200 rounded-full"></span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Calendar;
