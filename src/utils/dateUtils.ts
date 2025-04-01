import { differenceInDays, format } from "date-fns";
import { vi } from "date-fns/locale";

/**
 * Tính số đêm dựa trên hai ngày
 * @param checkInDate Ngày nhận phòng
 * @param checkOutDate Ngày trả phòng
 * @returns Số đêm (Tối thiểu 1)
 */
export const calculateNights = (
  checkInDate: string | Date,
  checkOutDate: string | Date
): number => {
  if (!checkInDate || !checkOutDate) return 1;

  const startDate =
    typeof checkInDate === "string" ? new Date(checkInDate) : checkInDate;
  const endDate =
    typeof checkOutDate === "string" ? new Date(checkOutDate) : checkOutDate;

  const days = differenceInDays(endDate, startDate);
  return days > 0 ? days : 1;
};

/**
 * Format ngày theo định dạng dd/MM/yyyy
 * @param date Ngày cần định dạng (string hoặc Date)
 * @returns Chuỗi ngày đã được định dạng
 */
export const formatDate = (date: string | Date): string => {
  if (!date) return "";

  try {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return format(dateObj, "dd/MM/yyyy", { locale: vi });
  } catch (error) {
    console.error("Error formatting date:", error);
    return "";
  }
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
