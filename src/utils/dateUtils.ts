import {
  addDays,
  differenceInDays,
  format,
  parseISO,
  isValid,
  formatDistance,
} from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * Tính số đêm dựa trên hai ngày
 * @param checkInDate Ngày nhận phòng
 * @param checkOutDate Ngày trả phòng
 * @returns Số đêm (Tối thiểu 1)
 */
export const calculateNights = (
  checkInDate: string,
  checkOutDate: string,
): number => {
  try {
    const startDate = parseISO(checkInDate);
    const endDate = parseISO(checkOutDate);

    if (isValid(startDate) && isValid(endDate)) {
      const nights = differenceInDays(endDate, startDate);
      return nights > 0 ? nights : 0;
    }

    return 0;
  } catch (e) {
    console.error('Error calculating nights:', e);
    return 0;
  }
};

/**
 * Format a date string to a user-friendly format
 * @param dateString ISO date string
 * @returns Formatted date string (e.g., "01/01/2023")
 */
export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
}

/**
 * Format a date with time
 * @param dateString ISO date string
 * @returns Formatted date and time string (e.g., "01/01/2023 14:30")
 */
export function formatDateTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (error) {
    console.error('Error formatting date time:', error);
    return dateString;
  }
}

/**
 * Kiểm tra xem một ngày có hợp lệ không
 * @param date Ngày cần kiểm tra
 * @returns true nếu ngày hợp lệ
 */
export const isValidDate = (date: string | Date): boolean => {
  if (!date) return false;

  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return !isNaN(dateObj.getTime());
  } catch {
    return false;
  }
};

// Hàm chuyển đổi format ngày từ ISO string sang Date object
export const parseDate = (dateString: string): Date => {
  try {
    // First attempt direct parsing with parseISO (works for YYYY-MM-DD)
    const parsedDate = parseISO(dateString);

    if (isValid(parsedDate)) {
      return parsedDate;
    }

    // If that fails, try other formats or a direct Date constructor
    const fallbackDate = new Date(dateString);

    if (isValid(fallbackDate)) {
      return fallbackDate;
    }

    // If all else fails, return current date
    console.warn(
      `Invalid date string: ${dateString}, defaulting to current date`,
    );
    return new Date();
  } catch (e) {
    console.error('Error parsing date:', e, dateString);
    return new Date();
  }
};

// Get a future date with specified number of days from now
export const getFutureDate = (days: number): Date => {
  return addDays(new Date(), days);
};

/**
 * Format a time from a date string
 */
export const formatTime = (
  date: string | Date,
  formatStr: string = 'HH:mm',
): string => {
  if (!date) return '';

  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (!isValid(dateObj)) return '';

  return format(dateObj, formatStr, { locale: vi });
};

/**
 * Calculate and format duration from minutes
 */
export const formatDurationFromNumber = (minutes: number): string => {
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
    locale: vi,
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
export const getDateRangeString = (
  startDate: string | Date,
  endDate: string | Date,
): string => {
  if (!startDate || !endDate) return '';

  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;

  if (!isValid(start) || !isValid(end)) return '';

  // If same month and year
  if (
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear()
  ) {
    return `${format(start, 'dd')} - ${format(end, 'dd')} ${format(
      end,
      'MMM, yyyy',
      { locale: vi },
    )}`;
  }

  // If same year
  if (start.getFullYear() === end.getFullYear()) {
    return `${format(start, 'dd MMM')} - ${format(end, 'dd MMM, yyyy', {
      locale: vi,
    })}`;
  }

  // Different years
  return `${format(start, 'dd MMM, yyyy')} - ${format(end, 'dd MMM, yyyy', {
    locale: vi,
  })}`;
};

/**
 * Format a date to ISO format YYYY-MM-DD
 * @param date Date object to format
 * @returns Formatted date string in YYYY-MM-DD format
 */
export const formatToISODate = (date: Date): string => {
  if (!isValid(date)) return '';
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};


export const formatDateForApi = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();
  return `${day}${month}${year}`;
};


/**
 * Parse date from DDMMYYYY format to Date object
 */
export const parseDateFromApi = (dateString: string): Date => {
  if (!dateString) return new Date(); // Handle null or empty strings

  const day = parseInt(dateString.substring(0, 2));
  const month = parseInt(dateString.substring(2, 4)) - 1; // JS months are 0-based
  const year = parseInt(dateString.substring(4, 8));
  return new Date(year, month, day);
};



    // Convert DDMMYYYY format to ISO format (yyyy-MM-dd)
    export const convertToISODate = (dateStr: string): string => {
        if (!dateStr || dateStr.length !== 8) return '';

        const day = dateStr.substring(0, 2);
        const month = dateStr.substring(2, 4);
        const year = dateStr.substring(4, 8);

        return `${year}-${month}-${day}`;
    };

    // Convert ISO format (yyyy-MM-dd) to DDMMYYYY format
    export const convertToDDMMYYYY = (isoDate: string): string => {
        if (!isoDate || !isoDate.includes('-')) return '';

        const [year, month, day] = isoDate.split('-');
        return `${day}${month}${year}`;
    };