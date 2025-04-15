import { format } from 'date-fns';
import _get from 'lodash/get';
import _isEmpty from 'lodash/isEmpty';
import _defaultTo from 'lodash/defaultTo';
import _parseInt from 'lodash/parseInt';
import _replace from 'lodash/replace';
import _toString from 'lodash/toString';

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
  q: string; // Format: "HAN.SGN,18042025.21042025,1.0.0" - changed to ddMMyyyy
}

/**
 * Kiểm tra xem chuỗi ngày có đúng định dạng ddMMyyyy không
 */
const isValidDDMMYYYYFormat = (dateStr: string): boolean => {
  if (!dateStr || dateStr.length !== 8) return false;
  
  // Kiểm tra xem tất cả các ký tự có phải là số không
  return /^\d{8}$/.test(dateStr);
};

/**
 * Parse compact flight query string into detailed flight parameters
 * Format: "origin.destination,departDate.returnDate,adults.children.infants"
 * Example: "HAN.SGN,18042025.21042025,1.0.0" - changed to ddMMyyyy
 */
export const parseCompactFlightParams = (compactQuery: string): FlightSearchParams => {
  try {
    const parts = compactQuery.split(',');
    if (parts.length !== 3) {
      throw new Error('Invalid compact query format');
    }

    // Parse locations
    const [origin, destination] = parts[0].split('.');
    if (!origin || !destination) {
      throw new Error('Invalid origin or destination');
    }

    // Parse dates
    const dateParts = parts[1].split('.');
    const departDateStr = dateParts[0];
    const returnDateStr = dateParts.length > 1 ? dateParts[1] : undefined;
    
    if (!isValidDDMMYYYYFormat(departDateStr)) {
      throw new Error('Invalid departure date format');
    }

    // Convert DDMMYYYY to YYYY-MM-DD
    const departDate = `${departDateStr.substring(4, 8)}-${departDateStr.substring(2, 4)}-${departDateStr.substring(0, 2)}`;
    let returnDate: string | undefined;
    
    if (returnDateStr && isValidDDMMYYYYFormat(returnDateStr)) {
      returnDate = `${returnDateStr.substring(4, 8)}-${returnDateStr.substring(2, 4)}-${returnDateStr.substring(0, 2)}`;
    }

    // Parse passenger counts
    const passengerParts = parts[2].split('.');
    const adults = _parseInt(_get(passengerParts, 0, '1'));
    const children = _parseInt(_get(passengerParts, 1, '0'));
    const infants = _parseInt(_get(passengerParts, 2, '0'));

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
      tripType
    };
  } catch (error) {
    console.error('Error parsing compact flight params:', error);
    // Return default values on error
    return {
      origin: 'HAN',
      destination: 'SGN',
      departDate: format(new Date(), 'yyyy-MM-dd'),
      adults: 1,
      children: 0,
      infants: 0,
      tripType: 'oneWay'
    };
  }
};

/**
 * Chuyển đổi chuỗi ngày từ định dạng yyyy-MM-dd sang ddMMyyyy
 */
const convertToDDMMYYYY = (dateStr: string): string => {
  // Nếu đã là định dạng ddMMyyyy (8 ký tự số liên tiếp), giữ nguyên
  if (isValidDDMMYYYYFormat(dateStr)) {
    return dateStr;
  }
  
  // Nếu là định dạng yyyy-MM-dd, chuyển sang ddMMyyyy
  const dateParts = dateStr.split('-');
  if (dateParts.length === 3) {
    return `${dateParts[2]}${dateParts[1]}${dateParts[0]}`;
  }
  
  // Trường hợp khác, loại bỏ dấu gạch ngang
  return _replace(dateStr, /-/g, '');
};

/**
 * Convert detailed flight parameters to compact query string
 * Format: "origin.destination,departDate.returnDate,adults.children.infants"
 * Example: "HAN.SGN,18042025.21042025,1.0.0" - changed to ddMMyyyy
 */
export const createCompactFlightParams = (params: FlightSearchParams): string => {
  try {
    // Format locations
    const locations = `${params.origin}.${params.destination}`;
    
    // Format dates (converting from YYYY-MM-DD to DDMMYYYY if needed)
    let departDate = convertToDDMMYYYY(params.departDate);
    let dates = departDate;
    
    if (!_isEmpty(params.returnDate)) {
      let returnDate = convertToDDMMYYYY(params.returnDate as string);
      dates += `.${returnDate}`;
    }
    
    // Format passenger counts
    const passengers = `${params.adults}.${params.children}.${params.infants}`;
    
    // Combine all parts
    return `${locations},${dates},${passengers}`;
  } catch (error) {
    console.error('Error creating compact flight params:', error);
    // Return a default value on error
    const today = new Date();
    const formattedDate = format(today, 'ddMMyyyy'); // Định dạng mới
    return `HAN.SGN,${formattedDate},1.0.0`;
  }
};

/**
 * Create a URL search params object from detailed flight parameters
 * This maintains compatibility with existing code
 */
export const createDetailedFlightParams = (params: FlightSearchParams): URLSearchParams => {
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
export const createCompactFlightQuery = (params: FlightSearchParams): string => {
  const compactParam = createCompactFlightParams(params);
  return `q=${compactParam}`;
};

/**
 * Parse URL search params into detailed flight parameters
 */
export const parseFlightSearchParams = (searchParams: URLSearchParams): FlightSearchParams => {
  // Check if using compact format
  const compactQuery = searchParams.get('q');
  if (!_isEmpty(compactQuery)) {
    return parseCompactFlightParams(compactQuery as string);
  }
  
  // Otherwise parse the detailed format
  const origin = _defaultTo(searchParams.get('origin'), 'HAN');
  const destination = _defaultTo(searchParams.get('destination'), 'SGN');
  const departDate = _defaultTo(searchParams.get('departDate'), format(new Date(), 'yyyy-MM-dd'));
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
    tripType
  };
};