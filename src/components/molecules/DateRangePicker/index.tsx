import React, { useState, useEffect, useRef } from 'react';
import { format, addDays, isAfter, isBefore, isSameDay, startOfDay, getYear, getMonth, endOfMonth, startOfMonth, eachDayOfInterval, getDay } from 'date-fns';
import { vi } from 'date-fns/locale';
import { ChevronLeftIcon, ChevronRightIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';
import { formStyles } from '@/styles/formStyles';

type DateSelectionMode = 'single' | 'range';

interface DateRangePickerProps {
  mode?: DateSelectionMode;
  startDate: Date;
  endDate?: Date;
  onChange: (startDate: Date, endDate?: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
  startPlaceholder?: string;
  endPlaceholder?: string;
  className?: string;
}

const getDaysArray = (year: number, month: number) => {
  const monthStart = startOfMonth(new Date(year, month));
  const monthEnd = endOfMonth(monthStart);
  const startDay = getDay(monthStart);
  
  // Get days from previous month to fill the first row
  const prevMonthDays = startDay > 0 
    ? eachDayOfInterval({ 
        start: addDays(monthStart, -startDay), 
        end: addDays(monthStart, -1) 
      }) 
    : [];
  
  // Get days of current month
  const currentMonthDays = eachDayOfInterval({ 
    start: monthStart, 
    end: monthEnd 
  });
  
  // Calculate how many days we need from next month
  const daysFromNextMonth = 42 - (prevMonthDays.length + currentMonthDays.length);
  
  // Get days from next month to complete the grid
  const nextMonthDays = daysFromNextMonth > 0
    ? eachDayOfInterval({ 
        start: addDays(monthEnd, 1), 
        end: addDays(monthEnd, daysFromNextMonth) 
      })
    : [];
  
  return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];
};

const WEEKDAYS = ['Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'CN'];
const MONTHS = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  mode = 'range',
  startDate,
  endDate,
  onChange,
  minDate = new Date(),
  maxDate,
  placeholder = 'Chọn ngày',
  startPlaceholder = 'Ngày đi',
  endPlaceholder = 'Ngày về',
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(getMonth(new Date()));
  const [currentYear, setCurrentYear] = useState(getYear(new Date()));
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [selectionState, setSelectionState] = useState<'start' | 'end' | null>(null);
  // Track the first selected date for comparison
  const [firstSelectedDate, setFirstSelectedDate] = useState<Date | null>(null);
  
  const ref = useRef<HTMLDivElement>(null);
  
  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // Initialize with current month/year of startDate
  useEffect(() => {
    if (startDate) {
      setCurrentMonth(getMonth(startDate));
      setCurrentYear(getYear(startDate));
    }
  }, [startDate]);
  
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };
  
  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };
  
  const isDateDisabled = (date: Date) => {
    if (minDate && isBefore(date, startOfDay(minDate))) {
      return true;
    }
    
    if (maxDate && isAfter(date, startOfDay(maxDate))) {
      return true;
    }
    
    return false;
  };
  
  const isStartDate = (date: Date) => {
    return startDate && isSameDay(date, startDate);
  };
  
  const isEndDate = (date: Date) => {
    return endDate && isSameDay(date, endDate);
  };
  
  const isInRange = (date: Date) => {
    if (!startDate || !endDate) return false;
    
    return (
      isAfter(date, startDate) && 
      isBefore(date, endDate)
    );
  };
  
  const isPreview = (date: Date) => {
    if (mode === 'single' || !startDate || !hoveredDate || selectionState !== 'end') {
      return false;
    }
    
    // Only preview if hoveredDate is after startDate
    return (
      hoveredDate && 
      isAfter(hoveredDate, startDate) && 
      isAfter(date, startDate) && 
      isBefore(date, hoveredDate)
    );
  };
  
  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return;
    
    if (mode === 'single') {
      onChange(date);
      setIsOpen(false);
      return;
    }
    
    // For range selection
    if (!firstSelectedDate) {
      // First date selection
      setFirstSelectedDate(date);
      onChange(date, undefined);
      setSelectionState('end');
    } else {
      // Second date selection - sort dates to ensure earlier date is startDate
      if (isBefore(date, firstSelectedDate)) {
        onChange(date, firstSelectedDate);
      } else {
        onChange(firstSelectedDate, date);
      }
      
      // Reset selection state
      setFirstSelectedDate(null);
      setSelectionState(null);
      setIsOpen(false);
    }
  };
  
  const handleMouseEnter = (date: Date) => {
    if (selectionState === 'end' && !isDateDisabled(date)) {
      setHoveredDate(date);
    }
  };
  
  const handleMouseLeave = () => {
    setHoveredDate(null);
  };
  
  const daysArray = getDaysArray(currentYear, currentMonth);
  
  // Format displayed dates for inputs
  const formatDisplayDate = (date: Date | undefined) => {
    if (!date) return '';
    return format(date, 'dd/MM/yyyy', { locale: vi });
  };
  
  // Get the display text for the input field
  const getInputDisplayText = () => {
    if (mode === 'single') {
      return formatDisplayDate(startDate);
    }
    
    if (!startDate) {
      return '';
    }
    
    if (startDate && !endDate) {
      return `${formatDisplayDate(startDate)} - ${selectionState === 'end' ? 'Chọn ngày về' : ''}`;
    }
    
    return `${formatDisplayDate(startDate)} - ${formatDisplayDate(endDate)}`;
  };
  
  // Add a function to render date badges within the input
  const renderDateLabels = () => {
    if (mode === 'single' || !startDate) {
      return null;
    }
    
    return (
      <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-2.5 z-10 flex space-x-1 text-[8px] sm:text-[10px]">
        <span className={`bg-blue-100 text-blue-700 px-1 py-0.5 rounded-sm font-medium`}>
          {startPlaceholder}
        </span>
        {endDate && (
          <span className={`bg-red-100 text-red-700 px-1 py-0.5 rounded-sm font-medium`}>
            {endPlaceholder}
          </span>
        )}
      </div>
    );
  };
  
  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Custom input field with standardized styling */}
      <div 
        className="relative cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="relative flex items-center">
          {/* Icon with standardized styling */}
          <div className={formStyles.iconContainer}>
            <CalendarDaysIcon className={formStyles.icon} />
          </div>
          
          {/* Add date labels */}
          {renderDateLabels()}
          
          <input
            type="text"
            className={formStyles.input}
            placeholder={mode === 'single' ? placeholder : `${startPlaceholder} - ${endPlaceholder}`}
            value={getInputDisplayText()}
            readOnly
          />
        </div>
      </div>
      
      {/* Calendar dropdown - fix z-index so it's not cut off */}
      {isOpen && (
        <div className="absolute z-50 mt-1 sm:mt-2 bg-white rounded-lg shadow-lg border border-gray-300 p-2 sm:p-4 left-0 w-[300px] sm:w-[320px] date-range-dropdown">
          {/* Selection status with improved styling */}
          {mode === 'range' && (
            <div className="mb-3 sm:mb-4">
              <div className="flex space-x-1 items-center justify-center">
                {!firstSelectedDate ? (
                  <div className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                    Chọn {startPlaceholder.toLowerCase()}
                  </div>
                ) : (
                  <div className="px-2 py-1 bg-red-50 text-red-600 rounded-full text-xs font-medium">
                    Chọn {endPlaceholder.toLowerCase()}
                  </div>
                )}
              </div>
            </div>
          )}
          
          <div>
            {/* Calendar header */}
            <div className="flex justify-between items-center mb-2 sm:mb-4">
              <button 
                onClick={goToPreviousMonth}
                className="p-1 hover:bg-gray-100 rounded-full"
                type="button"
              >
                <ChevronLeftIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
              </button>
              <div className="text-xs sm:text-sm font-semibold">
                {MONTHS[currentMonth]} {currentYear}
              </div>
              <button 
                onClick={goToNextMonth}
                className="p-1 hover:bg-gray-100 rounded-full"
                type="button"
              >
                <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
              </button>
            </div>
            
            {/* Weekday headers */}
            <div className="grid grid-cols-7 mb-1 sm:mb-2">
              {WEEKDAYS.map((day, index) => (
                <div key={index} className="text-center text-xs sm:text-sm font-medium text-gray-500">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {daysArray.map((date, index) => {
                const isCurrentMonth = getMonth(date) === currentMonth;
                const isDisabled = isDateDisabled(date);
                const isStart = isStartDate(date);
                const isEnd = isEndDate(date);
                const isRange = isInRange(date);
                const isPrev = isPreview(date);
                
                // Determine classes based on state
                let cellClass = "relative h-7 sm:h-10 flex items-center justify-center text-xs sm:text-sm rounded-md calendar-day ";
                
                if (!isCurrentMonth) {
                  cellClass += "text-gray-300 ";
                } else if (isDisabled) {
                  cellClass += "text-gray-300 cursor-not-allowed ";
                } else {
                  cellClass += "hover:bg-blue-50 cursor-pointer ";
                }
                
                if (isStart) {
                  cellClass += "bg-blue-500 text-white hover:bg-blue-600 ";
                } else if (isEnd) {
                  cellClass += "bg-red-500 text-white hover:bg-red-600 ";
                } else if (isRange || isPrev) {
                  cellClass += "bg-blue-100 ";
                }
                
                return (
                  <div
                    key={index}
                    className={cellClass}
                    onClick={() => !isDisabled && handleDateClick(date)}
                    onMouseEnter={() => handleMouseEnter(date)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <span className="relative z-10">
                      {format(date, 'd')}
                    </span>
                    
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
          </div>
          
          {/* Footer with helpful buttons - update colors to match */}
          <div className="mt-3 sm:mt-5 flex justify-between">
            <button
              type="button"
              onClick={() => {
                onChange(new Date());
                if (mode === 'single') setIsOpen(false);
              }}
              className="text-xs sm:text-sm text-blue-500 hover:text-blue-700"
            >
              Hôm nay
            </button>
            
            {mode === 'range' && (
              <button
                type="button"
                onClick={() => {
                  const today = new Date();
                  const tomorrow = addDays(today, 1);
                  onChange(today, tomorrow);
                  setIsOpen(false);
                }}
                className="text-xs sm:text-sm text-blue-600 hover:text-blue-800"
              >
                Hôm nay - Ngày mai
              </button>
            )}
            
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-xs sm:text-sm text-gray-600 hover:text-gray-800"
            >
              Đóng
            </button>
          </div>
          
          {/* Legend for start and end dates */}
          {mode === 'range' && (
            <div className="mt-2 pt-2 border-t border-gray-100 flex justify-center space-x-4">
              <div className="flex items-center text-[10px] text-gray-500">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-1"></span>
                <span>{startPlaceholder}</span>
              </div>
              <div className="flex items-center text-[10px] text-gray-500">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                <span>{endPlaceholder}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;
