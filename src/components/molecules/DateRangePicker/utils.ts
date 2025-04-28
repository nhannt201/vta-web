import {
  format,
  addDays,
  isAfter,
  isBefore,
  isSameDay,
  startOfDay,
  endOfMonth,
  startOfMonth,
  eachDayOfInterval,
  getDay,
} from 'date-fns';
import { vi } from 'date-fns/locale';

export const WEEKDAYS = ['Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'CN'];
export const MONTHS = [
  'Tháng 1',
  'Tháng 2',
  'Tháng 3',
  'Tháng 4',
  'Tháng 5',
  'Tháng 6',
  'Tháng 7',
  'Tháng 8',
  'Tháng 9',
  'Tháng 10',
  'Tháng 11',
  'Tháng 12',
];

// New utility function to generate years for dropdown
export const generateYearOptions = (
  startYear = 1940,
  endYear = new Date().getFullYear() + 5,
) => {
  const years = [];
  for (let year = endYear; year >= startYear; year--) {
    years.push(year);
  }
  return years;
};

export const getDaysArray = (year: number, month: number) => {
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

export const isDateDisabled = (date: Date, minDate?: Date, maxDate?: Date) => {
  if (minDate && isBefore(date, startOfDay(minDate))) {
    return true;
  }

  if (maxDate && isAfter(date, startOfDay(maxDate))) {
    return true;
  }

  return false;
};

export const isStartDate = (date: Date, startDate?: Date) => {
  return startDate && isSameDay(date, startDate);
};

export const isEndDate = (date: Date, endDate?: Date) => {
  return endDate && isSameDay(date, endDate);
};

export const isInRange = (date: Date, startDate?: Date, endDate?: Date) => {
  if (!startDate || !endDate) return false;

  return isAfter(date, startDate) && isBefore(date, endDate);
};

export const isPreview = (
  date: Date,
  hoveredDate: Date | null,
  startDate?: Date,
  selectionState: string | null = null,
) => {
  if (!startDate || !hoveredDate || selectionState !== 'end') {
    return false;
  }

  // Only preview if hoveredDate is after startDate
  return (
    isAfter(hoveredDate, startDate) &&
    isAfter(date, startDate) &&
    isBefore(date, hoveredDate)
  );
};

export const formatDisplayDate = (date: Date | undefined) => {
  if (!date) return '';
  return format(date, 'dd/MM/yyyy', { locale: vi });
};

export const formatDisplayMonth = (month: number) => {
  return MONTHS[month];
};

export const goToPreviousMonth = (
  currentMonth: number,
  currentYear: number,
  setCurrentMonth: (month: number) => void,
  setCurrentYear: (year: number) => void,
) => {
  if (currentMonth === 0) {
    setCurrentMonth(11);
    setCurrentYear(currentYear - 1);
  } else {
    setCurrentMonth(currentMonth - 1);
  }
};

export const goToNextMonth = (
  currentMonth: number,
  currentYear: number,
  setCurrentMonth: (month: number) => void,
  setCurrentYear: (year: number) => void,
) => {
  if (currentMonth === 11) {
    setCurrentMonth(0);
    setCurrentYear(currentYear + 1);
  } else {
    setCurrentMonth(currentMonth + 1);
  }
};

// Format date for birthday display
export const formatBirthday = (date: Date | undefined) => {
  if (!date) return '';
  return format(date, 'dd/MM/yyyy', { locale: vi });
};
