import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  format,
  addDays,
  isAfter,
  isBefore,
  isSameDay,
  startOfDay,
  getYear,
  getMonth,
  endOfMonth,
  startOfMonth,
  eachDayOfInterval,
  getDay,
} from "date-fns";
import { vi } from "date-fns/locale";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CalendarDaysIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { formStyles } from "@/styles/formStyles";
import { motion } from "framer-motion";
import useModalStore from "@/store/useModalStore";

type DateSelectionMode = "single" | "range";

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
  const prevMonthDays =
    startDay > 0
      ? eachDayOfInterval({
          start: addDays(monthStart, -startDay),
          end: addDays(monthStart, -1),
        })
      : [];

  // Get days of current month
  const currentMonthDays = eachDayOfInterval({
    start: monthStart,
    end: monthEnd,
  });

  // Calculate how many days we need from next month
  const daysFromNextMonth =
    42 - (prevMonthDays.length + currentMonthDays.length);

  // Get days from next month to complete the grid
  const nextMonthDays =
    daysFromNextMonth > 0
      ? eachDayOfInterval({
          start: addDays(monthEnd, 1),
          end: addDays(monthEnd, daysFromNextMonth),
        })
      : [];

  return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];
};

const WEEKDAYS = ["Th2", "Th3", "Th4", "Th5", "Th6", "Th7", "CN"];
const MONTHS = [
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
];

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  mode = "range",
  startDate,
  endDate,
  onChange,
  minDate = new Date(),
  maxDate,
  placeholder = "Chọn ngày",
  startPlaceholder = "Ngày đi",
  endPlaceholder = "Ngày về",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(getMonth(new Date()));
  const [currentYear, setCurrentYear] = useState(getYear(new Date()));
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [selectionState, setSelectionState] = useState<"start" | "end" | null>(
    null
  );
  // Track the first selected date for comparison
  const [firstSelectedDate, setFirstSelectedDate] = useState<Date | null>(null);
  // State to track if component is mounted (for client-side rendering)
  const [isMounted, setIsMounted] = useState(false);
  // Add state for mobile detection
  const [isMobile, setIsMobile] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const setModalOpen = useModalStore((state) => state.setModalOpen);

  // Check if component is mounted and detect mobile - change to 1024px
  useEffect(() => {
    setIsMounted(true);

    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
      setIsMounted(false);
    };
  }, []);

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
      document.addEventListener("mousedown", handleClickOutside);
      if (isMobile) {
        document.body.style.overflow = "hidden";
        setModalOpen(true);
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (isMobile && isOpen) {
        document.body.style.overflow = "";
        setModalOpen(false);
      }
    };
  }, [isOpen, isMobile, setModalOpen]);

  // Handle escape key press to close the modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Initialize with current month/year of startDate
  useEffect(() => {
    if (startDate) {
      setCurrentMonth(getMonth(startDate));
      setCurrentYear(getYear(startDate));
    }
  }, [startDate]);

  // Ensure startDate and endDate are not the same in the initial render
  useEffect(() => {
    if (
      startDate &&
      endDate &&
      isSameDay(startDate, endDate) &&
      mode === "range"
    ) {
      // Set endDate to next day automatically
      const nextDay = new Date(startDate);
      nextDay.setDate(nextDay.getDate() + 1);
      onChange(startDate, nextDay);
    }
  }, []);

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

    return isAfter(date, startDate) && isBefore(date, endDate);
  };

  const isPreview = (date: Date) => {
    if (
      mode === "single" ||
      !startDate ||
      !hoveredDate ||
      selectionState !== "end"
    ) {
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

    if (mode === "single") {
      onChange(date);
      setIsOpen(false);
      return;
    }

    // For range selection
    if (!firstSelectedDate) {
      // First date selection
      setFirstSelectedDate(date);
      onChange(date, undefined);
      setSelectionState("end");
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
    if (selectionState === "end" && !isDateDisabled(date)) {
      setHoveredDate(date);
    }
  };

  const handleMouseLeave = () => {
    setHoveredDate(null);
  };

  const daysArray = getDaysArray(currentYear, currentMonth);

  // Format displayed dates for inputs
  const formatDisplayDate = (date: Date | undefined) => {
    if (!date) return "";
    return format(date, "dd/MM/yyyy", { locale: vi });
  };

  // Get the display text for the input field
  const getInputDisplayText = () => {
    if (mode === "single") {
      return formatDisplayDate(startDate);
    }

    if (!startDate) {
      return "";
    }

    if (startDate && !endDate) {
      return `${formatDisplayDate(startDate)} - ${
        selectionState === "end" ? "Chọn ngày về" : ""
      }`;
    }

    return `${formatDisplayDate(startDate)} - ${formatDisplayDate(endDate)}`;
  };

  // Add a function to render date badges within the input
  const renderDateLabels = () => {
    if (mode === "single" || !startDate) {
      return null;
    }

    return (
      <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-2.5 z-10 flex space-x-1 text-[8px] sm:text-[10px]">
        <span
          className={`bg-blue-100 text-blue-700 px-1 py-0.5 rounded-sm font-medium`}
        >
          {startPlaceholder}
        </span>
        {endDate && (
          <span
            className={`bg-red-100 text-red-700 px-1 py-0.5 rounded-sm font-medium`}
          >
            {endPlaceholder}
          </span>
        )}
      </div>
    );
  };

  // Improved close modal function with explicit modal state management
  const closeModal = () => {
    setIsOpen(false);
    if (isMobile) {
      document.body.style.overflow = "";
      setModalOpen(false); // Always set to false when closing
    }
  };

  // Ensure we clean up modal state properly
  useEffect(() => {
    return () => {
      setModalOpen(false);
    };
  }, [setModalOpen]);

  // Create the modal portal with enhanced mobile support
  const renderModal = () => {
    if (!isOpen || !isMounted) return null;

    const modalContent = (
      <div
        className={`fixed inset-0 ${
          isMobile ? "bg-black/50" : "bg-black/50 backdrop-blur-sm"
        } z-[9999] flex ${
          isMobile ? "items-end" : "items-center"
        } justify-center ${isMobile ? "p-0" : "p-4"}`}
      >
        <motion.div
          ref={modalRef}
          className={`bg-white shadow-2xl ${
            isMobile
              ? "w-full rounded-t-xl max-h-[80vh] overflow-hidden flex flex-col"
              : "rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          }`}
          initial={isMobile ? { y: "100%" } : { scale: 0.95, opacity: 0 }}
          animate={isMobile ? { y: 0 } : { scale: 1, opacity: 1 }}
          exit={isMobile ? { y: "100%" } : { scale: 0.95, opacity: 0 }}
          transition={
            isMobile
              ? { type: "spring", damping: 25, stiffness: 300 }
              : { duration: 0.3 }
          }
        >
          {isMobile ? (
            // Mobile Layout with fixed sections and scrollable calendar grid
            <>
              {/* Fixed Header - Enhanced to be more prominent */}
              <div className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
                {/* Title and close button - larger font and stronger styling */}
                <div className="flex justify-between items-center p-3 bg-gray-50">
                  <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
                    {mode === "range" ? "Chọn thời gian" : "Chọn ngày"}
                  </h3>
                  <button
                    onClick={closeModal}
                    className="p-1.5 hover:bg-gray-200 rounded-full"
                    type="button"
                    aria-label="Đóng"
                  >
                    <XMarkIcon className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                {/* Selection status indicator - enhanced with better contrast */}
                {mode === "range" && (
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
                      onClick={goToPreviousMonth}
                      className="p-2 hover:bg-gray-100 rounded-full"
                      type="button"
                    >
                      <ChevronLeftIcon className="h-5 w-5 text-gray-500" />
                    </button>
                    <div className="text-sm font-semibold">
                      {MONTHS[currentMonth]} {currentYear}
                    </div>
                    <button
                      onClick={goToNextMonth}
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
              <div className="flex-1 overflow-y-auto px-3 py-1">
                <div className="grid grid-cols-7 gap-1">
                  {daysArray.map((date, index) => {
                    const isCurrentMonth = getMonth(date) === currentMonth;
                    const isDisabled = isDateDisabled(date);
                    const isStart = isStartDate(date);
                    const isEnd = isEndDate(date);
                    const isRange = isInRange(date);
                    const isPrev = isPreview(date);

                    // Determine classes based on state
                    let cellClass =
                      "relative h-10 sm:h-12 flex items-center justify-center text-sm rounded-md calendar-day ";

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
                          {format(date, "d")}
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

              {/* Fixed Footer - enhanced styling */}
              <div className="border-t border-gray-200 px-3 pt-3 pb-4 bg-white sticky bottom-0 shadow-inner">
                {/* Footer with helpful buttons - Adjusted sizing for mobile */}
                <div className="flex justify-between mb-3">
                  <button
                    type="button"
                    onClick={() => {
                      onChange(new Date());
                      if (mode === "single") closeModal();
                    }}
                    className="text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
                  >
                    Hôm nay
                  </button>

                  {mode === "range" && (
                    <button
                      type="button"
                      onClick={() => {
                        const today = new Date();
                        const tomorrow = addDays(today, 1);
                        onChange(today, tomorrow);
                        closeModal();
                      }}
                      className="text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-50 rounded-lg text-blue-600 hover:bg-blue-100"
                    >
                      Hôm nay - Ngày mai
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
                  >
                    Đóng
                  </button>
                </div>

                {/* Legend for start and end dates */}
                {mode === "range" && (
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
                  onClick={closeModal}
                  className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm sm:text-base hover:bg-blue-700 transition-colors"
                >
                  Xác nhận
                </button>
              </div>
            </>
          ) : (
            // Desktop Layout - Keep as is
            <>
              {/* Mobile optimized header */}
              <div className="sticky top-0 z-10 flex justify-between items-center p-3 border-b border-gray-100 bg-white">
                <h3 className="font-medium text-gray-800 text-base">
                  {mode === "range" ? "Chọn thời gian" : "Chọn ngày"}
                </h3>
                <button
                  onClick={closeModal}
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
                {mode === "range" && (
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
                    <button
                      onClick={goToPreviousMonth}
                      className="p-2 hover:bg-gray-100 rounded-full"
                      type="button"
                    >
                      <ChevronLeftIcon className="h-5 w-5 text-gray-500" />
                    </button>
                    <div className="text-sm font-semibold">
                      {MONTHS[currentMonth]} {currentYear}
                    </div>
                    <button
                      onClick={goToNextMonth}
                      className="p-2 hover:bg-gray-100 rounded-full"
                      type="button"
                    >
                      <ChevronRightIcon className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>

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
                  <div className="grid grid-cols-7 gap-1">
                    {daysArray.map((date, index) => {
                      const isCurrentMonth = getMonth(date) === currentMonth;
                      const isDisabled = isDateDisabled(date);
                      const isStart = isStartDate(date);
                      const isEnd = isEndDate(date);
                      const isRange = isInRange(date);
                      const isPrev = isPreview(date);

                      // Determine classes based on state
                      let cellClass =
                        "relative h-10 sm:h-12 flex items-center justify-center text-sm rounded-md calendar-day ";

                      if (!isCurrentMonth) {
                        cellClass += "text-gray-300 ";
                      } else if (isDisabled) {
                        cellClass += "text-gray-300 cursor-not-allowed ";
                      } else {
                        cellClass += "hover:bg-blue-50 cursor-pointer ";
                      }

                      if (isStart) {
                        cellClass +=
                          "bg-blue-500 text-white hover:bg-blue-600 ";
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
                            {format(date, "d")}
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
                <div className="mt-5 flex justify-between border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      onChange(new Date());
                      if (mode === "single") closeModal();
                    }}
                    className="text-sm px-3 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
                  >
                    Hôm nay
                  </button>

                  {mode === "range" && (
                    <button
                      type="button"
                      onClick={() => {
                        const today = new Date();
                        const tomorrow = addDays(today, 1);
                        onChange(today, tomorrow);
                        closeModal();
                      }}
                      className="text-sm px-3 py-2 bg-blue-50 rounded-lg text-blue-600 hover:bg-blue-100"
                    >
                      Hôm nay - Ngày mai
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-sm px-3 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200"
                  >
                    Đóng
                  </button>
                </div>

                {/* Legend for start and end dates */}
                {mode === "range" && (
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
              </div>
            </>
          )}
        </motion.div>
      </div>
    );

    // Use createPortal to render the modal directly to document.body
    return createPortal(modalContent, document.body);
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
              mode === "single"
                ? placeholder
                : `${startPlaceholder} - ${endPlaceholder}`
            }
            value={getInputDisplayText()}
            readOnly
          />
        </div>
      </div>

      {/* Render modal via portal */}
      {renderModal()}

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
