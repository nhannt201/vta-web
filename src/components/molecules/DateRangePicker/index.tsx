'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CalendarDaysIcon } from '@heroicons/react/24/outline';
import { formStyles } from '@/styles/formStyles';
import useModalStore from '@/store/useModalStore';
import { DateRangePickerProps, ViewMode } from './types';
import { formatDisplayDate, formatBirthday } from './utils';
import DatePickerModal from './DatePickerModal';
import { isSameDay, isBefore, addDays } from 'date-fns';

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  mode = 'range',
  startDate,
  endDate,
  onChange,
  minDate,  // Remove default value to avoid issues with birthday mode
  maxDate,
  placeholder = 'Chọn ngày',
  startPlaceholder = 'Ngày đi',
  endPlaceholder = 'Ngày về',
  className = '',
  showFloatingLabel = true,
  yearRange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [selectionState, setSelectionState] = useState<'start' | 'end' | null>(
    null,
  );
  // Track the first selected date for comparison
  const [firstSelectedDate, setFirstSelectedDate] = useState<Date | null>(null);
  // State to track if component is mounted (for client-side rendering)
  const [isMounted, setIsMounted] = useState(false);
  // Add state for mobile detection
  const [isMobile, setIsMobile] = useState(false);
  // Add view mode state (days, months, years)
  const [viewMode, setViewMode] = useState<ViewMode>('days');

  const ref = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const setModalOpen = useModalStore(state => state.setModalOpen);

  // Check if component is mounted and detect mobile - change to 1024px
  useEffect(() => {
    setIsMounted(true);

    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => {
      window.removeEventListener('resize', checkIfMobile);
      setIsMounted(false);
    };
  }, []);

  // Reset view mode when modal is opened
  useEffect(() => {
    if (isOpen) {
      setViewMode('days');
    }
  }, [isOpen]);

  // Improved close modal function with explicit modal state management
  const closeModal = useCallback(() => {
    setIsOpen(false);
    if (isMobile) {
      document.body.style.overflow = '';
      setModalOpen(false); // Always set to false when closing
    }
  }, [isMobile, setModalOpen]);

  // Close picker when clicking outside & manage body scroll
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        closeModal();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      if (isMobile) {
        document.body.style.overflow = 'hidden';
        setModalOpen(true);
      }
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (isMobile && isOpen) {
        document.body.style.overflow = '';
        setModalOpen(false);
      }
    };
  }, [isOpen, isMobile, setModalOpen, closeModal]);

  // Handle escape key press to close the modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Ensure startDate and endDate are not the same in the initial render
  useEffect(() => {
    if (
      startDate &&
      endDate &&
      isSameDay(startDate, endDate) &&
      mode === 'range'
    ) {
      // Set endDate to next day automatically
      const nextDay = new Date(startDate);
      nextDay.setDate(nextDay.getDate() + 1);
      onChange(startDate, nextDay);
    }
  }, [startDate, endDate, mode, onChange]);

  const handleDateClick = (date: Date) => {
    if (mode === 'single' || mode === 'birthday') {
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
      // Second date selection
      if (isSameDay(date, firstSelectedDate)) {
        // Always select the next day when same day is clicked
        const nextDay = addDays(date, 1);
        onChange(date, nextDay);
      } else if (isBefore(date, firstSelectedDate)) {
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
    if (selectionState === 'end') {
      setHoveredDate(date);
    }
  };

  const handleMouseLeave = () => {
    setHoveredDate(null);
  };

  // Get the display text for the input field
  const getInputDisplayText = () => {
    if (mode === 'single') {
      return formatDisplayDate(startDate);
    }

    if (mode === 'birthday') {
      return formatBirthday(startDate);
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
    if (!showFloatingLabel || !startDate) {
      return null;
    }

    if (mode === 'single' || mode === 'birthday') {
      return (
        <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 flex space-x-1 text-[8px] sm:text-[10px] pointer-events-none">
          <span
            className={`bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm font-medium whitespace-nowrap`}
          >
            {placeholder}
          </span>
        </div>
      );
    }

    return (
      <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 flex space-x-1 text-[8px] sm:text-[10px] pointer-events-none">
        <span
          className={`bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm font-medium whitespace-nowrap`}
        >
          {startPlaceholder}
        </span>
        {endDate && (
          <span
            className={`bg-red-100 text-red-700 px-1.5 py-0.5 rounded-sm font-medium whitespace-nowrap`}
          >
            {endPlaceholder}
          </span>
        )}
      </div>
    );
  };

  // Ensure we clean up modal state properly
  useEffect(() => {
    return () => {
      setModalOpen(false);
    };
  }, [setModalOpen]);

  // Handle the quick select of today-tomorrow option
  const handleQuickSelect = (today: Date, tomorrow: Date) => {
    onChange(today, tomorrow);
    closeModal();
  };

  // Handle view mode change
  const handleViewModeChange = (newMode: ViewMode) => {
    setViewMode(newMode);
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
            placeholder={
              mode === 'single' || mode === 'birthday'
                ? placeholder
                : `${startPlaceholder} - ${endPlaceholder}`
            }
            value={getInputDisplayText()}
            readOnly
          />
        </div>
      </div>

      {/* Date picker modal using our new component */}
      {isMounted && (
        <DatePickerModal
          isOpen={isOpen}
          closeModal={closeModal}
          startDate={startDate}
          endDate={endDate}
          minDate={minDate}
          maxDate={maxDate}
          mode={mode}
          startPlaceholder={startPlaceholder}
          endPlaceholder={endPlaceholder}
          firstSelectedDate={firstSelectedDate}
          selectionState={selectionState}
          hoveredDate={hoveredDate}
          onSelectDay={handleDateClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onQuickSelect={handleQuickSelect}
          isMobile={isMobile}
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
          yearRange={yearRange}
        />
      )}

      {/* Add animation styles */}
      <style jsx global>{`
        @keyframes datePickerFadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default DateRangePicker;
