import { format, formatDistance, parseISO, isValid, addDays } from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * Format a date to a human-readable string in Vietnamese
 */
export const formatDate = (date: string | Date, formatStr: string = 'dd/MM/yyyy'): string => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (!isValid(dateObj)) return '';
  
  return format(dateObj, formatStr, { locale: vi });
};

/**
 * Format a time from a date string
 */
export const formatTime = (date: string | Date, formatStr: string = 'HH:mm'): string => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (!isValid(dateObj)) return '';
  
  return format(dateObj, formatStr, { locale: vi });
};

/**
 * Calculate and format duration from minutes
 */
export const formatDuration = (minutes: number): string => {
  if (!minutes || minutes < 0) return '';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins}m`;
  }
  
  if (mins === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h ${mins}m`;
};

/**
 * Get relative time (e.g., "3 days ago", "in 5 hours")
 */
export const getRelativeTime = (date: string | Date): string => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (!isValid(dateObj)) return '';
  
  return formatDistance(dateObj, new Date(), { 
    addSuffix: true,
    locale: vi
  });
};

/**
 * Get tomorrow's date
 */
export const getTomorrow = (): Date => {
  return addDays(new Date(), 1);
};

/**
 * Check if a date is in the past
 */
export const isPastDate = (date: string | Date): boolean => {
  if (!date) return false;
  
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (!isValid(dateObj)) return false;
  
  return dateObj < new Date();
};

/**
 * Get date range string (e.g., "15 - 20 Th09, 2023")
 */
export const getDateRangeString = (startDate: string | Date, endDate: string | Date): string => {
  if (!startDate || !endDate) return '';
  
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  
  if (!isValid(start) || !isValid(end)) return '';
  
  // If same month and year
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${format(start, 'dd')} - ${format(end, 'dd')} ${format(end, 'MMM, yyyy', { locale: vi })}`;
  }
  
  // If same year
  if (start.getFullYear() === end.getFullYear()) {
    return `${format(start, 'dd MMM')} - ${format(end, 'dd MMM, yyyy', { locale: vi })}`;
  }
  
  // Different years
  return `${format(start, 'dd MMM, yyyy')} - ${format(end, 'dd MMM, yyyy', { locale: vi })}`;
};
