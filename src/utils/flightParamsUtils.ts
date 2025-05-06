import { format } from 'date-fns';
import _get from 'lodash/get';
import _isEmpty from 'lodash/isEmpty';
import _defaultTo from 'lodash/defaultTo';
import _parseInt from 'lodash/parseInt';

/**
 * Utility functions for handling compact flight search parameters
 */

// Interface for flight search parameters
export interface FlightSearchParams {
  origin: string;
  destination: string;
  departDate: string; // 'yyyy-MM-dd' format
  returnDate?: string; // 'yyyy-MM-dd' format
  adults: number;
  children: number;
  infants: number;
  tripType: 'oneWay' | 'roundTrip';
}

// Interface for compact flight search parameters
export interface CompactFlightParams {
  q: string; // Format: "HAN.SGN,18042025.21042025,1.0.0" - always using ddMMyyyy format
}

/**
 * Kiểm tra xem chuỗi ngày có đúng định dạng ddMMyyyy không
 */
const isValidDDMMYYYYFormat = (dateStr: string): boolean => {
  if (!dateStr || dateStr.length !== 8) return false;

  // Kiểm tra xem tất cả các ký tự có phải là số không
  if (!/^\d{8}$/.test(dateStr)) return false;

  // Extract day, month, year from the string
  const day = parseInt(dateStr.substring(0, 2));
  const month = parseInt(dateStr.substring(2, 4));

  // Basic validation of day and month
  return day >= 1 && day <= 31 && month >= 1 && month <= 12;
};

/**
 * Nhận biết và chuyển đổi các định dạng ngày tháng khác nhau về ddMMyyyy
 */
const convertToDDMMYYYY = (dateStr: string): string => {
  // Nếu đã là định dạng ddMMyyyy (8 ký tự số liên tiếp), kiểm tra tính hợp lệ
  if (isValidDDMMYYYYFormat(dateStr)) {
    return dateStr;
  }

  // Nếu là định dạng yyyy-MM-dd, chuyển sang ddMMyyyy
  const dateParts = dateStr.split('-');
  if (dateParts.length === 3) {
    // Check if format is yyyy-MM-dd
    if (dateParts[0].length === 4) {
      return `${dateParts[2].padStart(2, '0')}${dateParts[1].padStart(2, '0')}${dateParts[0]}`;
    }
    // Check if format is dd-MM-yyyy
    if (dateParts[2].length === 4) {
      return `${dateParts[0].padStart(2, '0')}${dateParts[1].padStart(2, '0')}${dateParts[2]}`;
    }
  }

  // Nếu là định dạng MM/dd/yyyy hoặc dd/MM/yyyy
  const slashParts = dateStr.split('/');
  if (slashParts.length === 3) {
    // Assume MM/dd/yyyy format
    if (slashParts[2].length === 4) {
      return `${slashParts[1].padStart(2, '0')}${slashParts[0].padStart(2, '0')}${slashParts[2]}`;
    }
  }
  // Nếu là đối tượng Date, chuyển thành ddMMyyyy
  if (!isNaN(new Date(dateStr).getTime())) {
    try {
      const date = new Date(dateStr);
      return format(date, 'ddMMyyyy');
    } catch {
      // Ignore if this fails
    }
  }

  // Trường hợp khác, loại bỏ dấu gạch ngang và khác số
  const cleanedStr = dateStr.replace(/\D/g, '');
  // If the cleaned string has 8 digits, assume it's a date in some format
  if (cleanedStr.length === 8) {
    return cleanedStr;
  }

  // Default fallback: return today in ddMMyyyy format
  return format(new Date(), 'ddMMyyyy');
};

/**
 * Chuyển đổi từ định dạng ddMMyyyy sang yyyy-MM-dd
 */
const convertToYYYYMMDD = (dateStr: string): string => {
  if (!dateStr) return format(new Date(), 'yyyy-MM-dd');

  // Nếu đã là định dạng yyyy-MM-dd, trả về nguyên
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return dateStr;
  }

  // Chuyển đổi từ ddMMyyyy sang yyyy-MM-dd
  if (isValidDDMMYYYYFormat(dateStr)) {
    return `${dateStr.substring(4, 8)}-${dateStr.substring(2, 4)}-${dateStr.substring(0, 2)}`;
  }

  // Cố gắng chuyển đổi các định dạng khác
  try {
    // Đầu tiên chuyển thành ddMMyyyy
    const ddMMyyyy = convertToDDMMYYYY(dateStr);
    // Sau đó chuyển thành yyyy-MM-dd
    return `${ddMMyyyy.substring(4, 8)}-${ddMMyyyy.substring(2, 4)}-${ddMMyyyy.substring(0, 2)}`;
  } catch (e) {
    console.error('Error converting date format:', e);
    // Nếu không thể chuyển đổi, trả về ngày hiện tại
    return format(new Date(), 'yyyy-MM-dd');
  }
};

/**
 * Parse compact flight query string into detailed flight parameters
 * Format: "origin.destination,departDate.returnDate,adults.children.infants"
 * Example: "HAN.SGN,18042025.21042025,1.0.0" - always using ddMMyyyy
 */
export const parseCompactFlightParams = (
  compactQuery: string,
): FlightSearchParams => {
  try {
    const parts = compactQuery.split(',');
    
    // Check if we have at least the origin and destination
    if (parts.length === 0) {
      throw new Error('Invalid compact query format');
    }

    // Parse locations
    const [origin, destination] = parts[0].split('.');
    if (!origin || !destination) {
      throw new Error('Invalid origin or destination');
    }

    // Default values - set tomorrow as default for departure date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowFormatted = format(tomorrow, 'yyyy-MM-dd');
    
    // Default values
    let departDate = tomorrowFormatted;
    let returnDate: string | undefined;
    let adults = 1;
    let children = 0;
    let infants = 0;
    
    // Parse dates if provided
    if (parts.length > 1 && parts[1]) {
      const dateParts = parts[1].split('.');
      const departDateStr = dateParts[0];
      const returnDateStr = dateParts.length > 1 ? dateParts[1] : undefined;

      // Convert from ddMMyyyy to yyyy-MM-dd for internal use
      departDate = departDateStr ? convertToYYYYMMDD(departDateStr) : tomorrowFormatted;
      if (returnDateStr) {
        returnDate = convertToYYYYMMDD(returnDateStr);
      }
    }

    // Parse passenger counts if provided
    if (parts.length > 2 && parts[2]) {
      const passengerParts = parts[2].split('.');
      adults = _parseInt(_get(passengerParts, 0, '1'));
      children = _parseInt(_get(passengerParts, 1, '0'));
      infants = _parseInt(_get(passengerParts, 2, '0'));
    }

    // Tự động xác định tripType dựa trên returnDate
    const tripType = returnDate ? 'roundTrip' : 'oneWay';

    return {
      origin,
      destination,
      departDate,
      returnDate,
      adults,
      children,
      infants,
      tripType,
    };
  } catch (error) {
    console.error('Error parsing compact flight params:', error);
    // Return default values on error with tomorrow as default departure date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    return {
      origin: 'HAN',
      destination: 'SGN',
      departDate: format(tomorrow, 'yyyy-MM-dd'),
      adults: 1,
      children: 0,
      infants: 0,
      tripType: 'oneWay',
    };
  }
};

/**
 * Convert detailed flight parameters to compact query string
 * Format: "origin.destination,departDate.returnDate,adults.children.infants"
 * Example: "HAN.SGN,18042025.21042025,1.0.0" - always using ddMMyyyy
 */
export const createCompactFlightParams = (
  params: FlightSearchParams,
): string => {
  try {
    // Format locations
    const locations = `${params.origin}.${params.destination}`;

    // Format dates (converting to DDMMYYYY)
    const departDate = convertToDDMMYYYY(params.departDate);
    let dates = departDate;

    if (!_isEmpty(params.returnDate)) {
      const returnDate = convertToDDMMYYYY(params.returnDate as string);
      dates += `.${returnDate}`;
    }

    // Format passenger counts
    const passengers = `${params.adults}.${params.children}.${params.infants}`;

    // Combine all parts
    return `${locations},${dates},${passengers}`;
  } catch (error) {
    console.error('Error creating compact flight params:', error);
    // Return a default value on error
    const today = format(new Date(), 'ddMMyyyy');
    return `HAN.SGN,${today},1.0.0`;
  }
};

/**
 * Create a URL search params object from detailed flight parameters
 * This maintains compatibility with existing code
 */
export const createDetailedFlightParams = (
  params: FlightSearchParams,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  // Tự động xác định tripType dựa trên returnDate
  const tripType = !_isEmpty(params.returnDate) ? 'roundTrip' : 'oneWay';

  searchParams.set('tripType', tripType);
  searchParams.set('origin', params.origin);
  searchParams.set('destination', params.destination);
  searchParams.set('departDate', params.departDate);

  if (!_isEmpty(params.returnDate)) {
    searchParams.set('returnDate', params.returnDate as string);
  }

  searchParams.set('adults', params.adults.toString());
  searchParams.set('children', params.children.toString());
  searchParams.set('infants', params.infants.toString());

  return searchParams;
};

/**
 * Create compact query string for URL
 */
export const createCompactFlightQuery = (
  params: FlightSearchParams,
): string => {
  const compactParam = createCompactFlightParams(params);
  return `q=${compactParam}`;
};

/**
 * Parse URL search params into detailed flight parameters
 */
export const parseFlightSearchParams = (
  searchParams: URLSearchParams,
): FlightSearchParams => {
  // Check if using compact format
  const compactQuery = searchParams.get('q');
  if (!_isEmpty(compactQuery)) {
    return parseCompactFlightParams(compactQuery as string);
  }

  // Otherwise parse the detailed format
  const origin = _defaultTo(searchParams.get('origin'), 'HAN');
  const destination = _defaultTo(searchParams.get('destination'), 'SGN');
  const departDate = _defaultTo(
    searchParams.get('departDate'),
    format(new Date(), 'yyyy-MM-dd'),
  );
  const returnDate = searchParams.get('returnDate') || undefined;
  const adults = _parseInt(_defaultTo(searchParams.get('adults'), '1'));
  const children = _parseInt(_defaultTo(searchParams.get('children'), '0'));
  const infants = _parseInt(_defaultTo(searchParams.get('infants'), '0'));

  // Tự động xác định tripType dựa trên returnDate
  const tripType = returnDate ? 'roundTrip' : 'oneWay';

  return {
    origin,
    destination,
    departDate,
    returnDate,
    adults,
    children,
    infants,
    tripType,
  };
};
