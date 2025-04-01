import { addDays, differenceInDays, format } from "date-fns";
import { vi } from "date-fns/locale";

/**
 * Tính số đêm dựa trên hai ngày
 * @param checkInDate Ngày nhận phòng
 * @param checkOutDate Ngày trả phòng
 * @returns Số đêm (Tối thiểu 1)
 */
export const calculateNights = (
  checkInDate: string,
  checkOutDate: string
): number => {
  if (!checkInDate || !checkOutDate) return 0;

  const startDate = new Date(checkInDate);
  const endDate = new Date(checkOutDate);

  return differenceInDays(endDate, startDate);
};

/**
 * Format ngày theo định dạng dd/MM/yyyy
 * @param date Ngày cần định dạng (string hoặc Date)
 * @returns Chuỗi ngày đã được định dạng
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return "";

  const date = new Date(dateString);
  return format(date, "dd/MM/yyyy", { locale: vi });
};

/**
 * Format ngày với định dạng tùy chỉnh
 * @param date Ngày cần định dạng
 * @param formatStr Chuỗi định dạng
 * @returns Chuỗi ngày đã được định dạng
 */
export const formatDateCustom = (
  date: string | Date,
  formatStr: string
): string => {
  if (!date) return "";

  try {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return format(dateObj, formatStr, { locale: vi });
  } catch (error) {
    console.error("Error formatting date:", error);
    return "";
  }
};

/**
 * Kiểm tra xem một ngày có hợp lệ không
 * @param date Ngày cần kiểm tra
 * @returns true nếu ngày hợp lệ
 */
export const isValidDate = (date: string | Date): boolean => {
  if (!date) return false;

  try {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return !isNaN(dateObj.getTime());
  } catch {
    return false;
  }
};

// Hàm chuyển đổi format ngày từ ISO string sang Date object
export const parseDate = (dateString: string): Date => {
  if (!dateString) return new Date();

  const parsedDate = new Date(dateString);

  // Check if the parsed date is valid
  if (isNaN(parsedDate.getTime())) {
    return new Date();
  }

  return parsedDate;
};

// Get a future date with specified number of days from now
export const getFutureDate = (days: number): Date => {
  return addDays(new Date(), days);
};
