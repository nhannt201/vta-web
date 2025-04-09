'use client';
import React from 'react';
import {
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { addDays } from 'date-fns';
import { MobileCalendarProps } from './types';
import { WEEKDAYS, MONTHS, goToPreviousMonth, goToNextMonth } from './utils';
import Calendar from './Calendar';

const MobileCalendar: React.FC<MobileCalendarProps> = ({
  startDate,
  endDate,
  minDate,
  maxDate,
  mode,
  startPlaceholder,
  endPlaceholder,
  firstSelectedDate,
  selectionState,
  hoveredDate,
  onSelectDay,
  onMouseEnter,
  onMouseLeave,
  onQuickSelect,
  onClose,
}) => {
  // Get the current month and year from the component props
  const [currentMonth, setCurrentMonth] = React.useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = React.useState(
    new Date().getFullYear(),
  );

  // Tạo các hàm xử lý riêng để sử dụng trong JSX
  const handlePreviousMonth = () => {
    goToPreviousMonth(
      currentMonth,
      currentYear,
      setCurrentMonth,
      setCurrentYear,
    );
  };

  const handleNextMonth = () => {
    goToNextMonth(currentMonth, currentYear, setCurrentMonth, setCurrentYear);
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-8rem)] overflow-hidden">
      {/* Fixed Header - Enhanced to be more prominent */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 shadow-sm">
        {/* Title and close button - larger font and stronger styling */}
        <div className="flex justify-between items-center p-3 bg-gray-50">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
            {mode === 'range' ? 'Chọn thời gian' : 'Chọn ngày'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-200 rounded-full"
            type="button"
            aria-label="Đóng"
          >
            <XMarkIcon className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Selection status indicator - enhanced with better contrast */}
        {mode === 'range' && (
          <div className="px-3 pb-3 pt-2">
            <div className="bg-gray-100 p-3 rounded-lg">
              <div className="flex space-x-1 items-center justify-center">
                {!firstSelectedDate ? (
                  <div className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Chọn {startPlaceholder.toLowerCase()}
                  </div>
                ) : (
                  <div className="px-3 py-1.5 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                    Chọn {endPlaceholder.toLowerCase()}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Calendar header and controls */}
        <div className="px-3 pb-2">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={handlePreviousMonth}
              className="p-2 hover:bg-gray-100 rounded-full"
              type="button"
            >
              <ChevronLeftIcon className="h-5 w-5 text-gray-500" />
            </button>
            <div className="text-sm font-semibold">
              {MONTHS[currentMonth]} {currentYear}
            </div>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-full"
              type="button"
            >
              <ChevronRightIcon className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Weekday headers - stronger styling */}
          <div className="grid grid-cols-7 mb-2">
            {WEEKDAYS.map((day, index) => (
              <div
                key={index}
                className="text-center text-xs sm:text-sm font-semibold text-gray-600 py-2"
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable Calendar Grid */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <Calendar
          currentMonth={currentMonth}
          currentYear={currentYear}
          startDate={startDate}
          endDate={endDate}
          hoveredDate={hoveredDate}
          selectionState={selectionState}
          minDate={minDate}
          maxDate={maxDate}
          onDateClick={onSelectDay}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        />
      </div>

      {/* Fixed Footer - enhanced styling */}
      <div className="flex-shrink-0 border-t border-gray-200 px-3 pt-3 pb-4 bg-white">
        {/* Footer with helpful buttons - Adjusted sizing for mobile */}
        <div className="flex justify-between mb-3">
          <button
            type="button"
            onClick={() => onSelectDay(new Date())}
            className="text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
          >
            Hôm nay
          </button>

          {mode === 'range' && onQuickSelect && (
            <button
              type="button"
              onClick={() => {
                const today = new Date();
                const tomorrow = addDays(today, 1);
                onQuickSelect(today, tomorrow);
              }}
              className="text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-50 rounded-lg text-blue-600 hover:bg-blue-100"
            >
              Hôm nay - Ngày mai
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
          >
            Đóng
          </button>
        </div>

        {/* Legend for start and end dates */}
        {mode === 'range' && (
          <div className="pt-2 pb-2 border-t border-gray-100 flex justify-center space-x-4">
            <div className="flex items-center text-xs text-gray-500">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
              <span>{startPlaceholder}</span>
            </div>
            <div className="flex items-center text-xs text-gray-500">
              <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
              <span>{endPlaceholder}</span>
            </div>
          </div>
        )}

        {/* Confirmation button - enhanced with better size, padding */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm sm:text-base hover:bg-blue-700 transition-colors"
        >
          Xác nhận
        </button>
      </div>
    </div>
  );
};

export default MobileCalendar;
