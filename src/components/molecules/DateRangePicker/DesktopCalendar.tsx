'use client';
import React, { useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
} from '@heroicons/react/24/outline';
import { addDays } from 'date-fns';
import { DesktopCalendarProps } from './types';
import {
  WEEKDAYS,
  MONTHS,
  goToPreviousMonth,
  goToNextMonth,
  generateYearOptions,
} from './utils';
import Calendar from './Calendar';

const DesktopCalendar: React.FC<DesktopCalendarProps> = ({
  startDate,
  endDate,
  minDate,
  maxDate,
  mode,
  startPlaceholder = 'Ngày bắt đầu',
  endPlaceholder = 'Ngày kết thúc',
  firstSelectedDate,
  selectionState,
  hoveredDate,
  onSelectDay,
  onMouseEnter = () => {},
  onMouseLeave = () => {},
  onQuickSelect,
  onClose,
  viewMode = 'days',
  onViewModeChange,
  yearRange = { start: 1940, end: new Date().getFullYear() + 5 },
}) => {
  const [currentMonth, setCurrentMonth] = useState(
    startDate ? startDate.getMonth() : new Date().getMonth(),
  );
  const [currentYear, setCurrentYear] = useState(
    startDate ? startDate.getFullYear() : new Date().getFullYear(),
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

  const handlePreviousYear = () => {
    setCurrentYear(currentYear - 1);
  };

  const handleNextYear = () => {
    setCurrentYear(currentYear + 1);
  };

  const handleMonthClick = (monthIndex: number) => {
    setCurrentMonth(monthIndex);
    onViewModeChange('days');
  };

  const handleYearClick = (year: number) => {
    setCurrentYear(year);
    onViewModeChange('months');
  };

  // Generate years based on the range
  const yearsToShow = generateYearOptions(yearRange.start, yearRange.end);

  return (
    <>
      {/* Mobile optimized header */}
      <div className="sticky top-0 z-10 flex justify-between items-center p-3 border-b border-gray-100 bg-white">
        <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
          {mode === 'range'
            ? 'Chọn thời gian'
            : mode === 'birthday'
              ? 'Chọn ngày sinh'
              : 'Chọn ngày'}
        </h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-full"
          type="button"
          aria-label="Đóng"
        >
          <XMarkIcon className="h-5 w-5 text-gray-500" />
        </button>
      </div>

      {/* Calendar content */}
      <div className="p-3">
        {/* Selection status with improved styling */}
        {mode === 'range' && viewMode === 'days' && (
          <div className="mb-4 bg-gray-50 p-3 rounded-lg">
            <div className="flex space-x-1 items-center justify-center">
              {!firstSelectedDate ? (
                <div className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
                  Chọn {startPlaceholder.toLowerCase()}
                </div>
              ) : (
                <div className="px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-sm font-medium">
                  Chọn {endPlaceholder.toLowerCase()}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mb-4">
          {/* Calendar header */}
          <div className="flex justify-between items-center mb-4">
            {viewMode === 'days' && (
              <>
                <button
                  onClick={handlePreviousMonth}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  type="button"
                >
                  <ChevronLeftIcon className="h-5 w-5 text-gray-500" />
                </button>
                <div
                  className="text-sm font-semibold cursor-pointer hover:bg-gray-100 px-3 py-1 rounded-md"
                  onClick={() => onViewModeChange('months')}
                >
                  {MONTHS[currentMonth]} {currentYear}
                </div>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  type="button"
                >
                  <ChevronRightIcon className="h-5 w-5 text-gray-500" />
                </button>
              </>
            )}

            {viewMode === 'months' && (
              <>
                <button
                  onClick={handlePreviousYear}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  type="button"
                >
                  <ChevronLeftIcon className="h-5 w-5 text-gray-500" />
                </button>
                <div
                  className="text-sm font-semibold cursor-pointer hover:bg-gray-100 px-3 py-1 rounded-md"
                  onClick={() => onViewModeChange('years')}
                >
                  {currentYear}
                </div>
                <button
                  onClick={handleNextYear}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  type="button"
                >
                  <ChevronRightIcon className="h-5 w-5 text-gray-500" />
                </button>
              </>
            )}

            {viewMode === 'years' && (
              <>
                <button
                  onClick={() => {
                    setCurrentYear(prev =>
                      Math.max(prev - 12, yearRange.start),
                    );
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  type="button"
                >
                  <ChevronDoubleLeftIcon className="h-5 w-5 text-gray-500" />
                </button>
                <div className="text-sm font-semibold">
                  {Math.max(currentYear - 5, yearRange.start)} -{' '}
                  {Math.min(currentYear + 6, yearRange.end)}
                </div>
                <button
                  onClick={() => {
                    setCurrentYear(prev => Math.min(prev + 12, yearRange.end));
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  type="button"
                >
                  <ChevronDoubleRightIcon className="h-5 w-5 text-gray-500" />
                </button>
              </>
            )}
          </div>

          {viewMode === 'days' && (
            <>
              {/* Weekday headers */}
              <div className="grid grid-cols-7 mb-2">
                {WEEKDAYS.map((day, index) => (
                  <div
                    key={index}
                    className="text-center text-sm font-medium text-gray-500 py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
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
            </>
          )}

          {viewMode === 'months' && (
            <div className="grid grid-cols-3 gap-2">
              {MONTHS.map((month, index) => (
                <button
                  key={index}
                  className={`py-3 rounded-md text-center hover:bg-blue-50 
                    ${currentMonth === index ? 'bg-blue-100 font-semibold text-blue-700' : 'text-gray-700'}`}
                  onClick={() => handleMonthClick(index)}
                >
                  {month.replace('Tháng ', 'Th.')}
                </button>
              ))}
            </div>
          )}

          {viewMode === 'years' && (
            <div className="grid grid-cols-4 gap-2 h-[300px] max-h-[300px] overflow-y-auto">
              {yearsToShow
                .filter(
                  year =>
                    year >= Math.max(currentYear - 5, yearRange.start) &&
                    year <= Math.min(currentYear + 6, yearRange.end),
                )
                .map(year => (
                  <button
                    key={year}
                    className={`py-3 rounded-md text-center hover:bg-blue-50 
                      ${currentYear === year ? 'bg-blue-100 font-semibold text-blue-700' : 'text-gray-700'}`}
                    onClick={() => handleYearClick(year)}
                  >
                    {year}
                  </button>
                ))}
            </div>
          )}
        </div>

        {/* Footer with helpful buttons - update colors to match */}
        {viewMode === 'days' && (
          <>
            <div className="mt-5 flex justify-between border-t border-gray-100 pt-4">
              <button
                type="button"
                onClick={() => onSelectDay(new Date())}
                className="text-sm px-3 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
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
                  className="text-sm px-3 py-2 bg-blue-50 rounded-lg text-blue-600 hover:bg-blue-100"
                >
                  Hôm nay - Ngày mai
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="text-sm px-3 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
              >
                Đóng
              </button>
            </div>

            {/* Legend for start and end dates */}
            {mode === 'range' && (
              <div className="mt-2 pt-2 border-t border-gray-100 flex justify-center space-x-4">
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
          </>
        )}

        {/* Back button for month/year views */}
        {(viewMode === 'months' || viewMode === 'years') && (
          <div className="mt-5 flex justify-between border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() =>
                onViewModeChange(viewMode === 'years' ? 'months' : 'days')
              }
              className="text-sm px-3 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
            >
              Quay lại
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default DesktopCalendar;
