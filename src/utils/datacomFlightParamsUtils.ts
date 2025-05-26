import { format } from 'date-fns';

/**
 * Utility functions for handling Datacom flight search parameters
 * Based on Datacom API documentation
 */

// Interface for Datacom flight search parameters
export interface DatacomFlightSearchParams {
  origin: string; // IATA airport code
  destination: string; // IATA airport code
  departDate: string; // ddMMyyyy format
  returnDate?: string; // ddMMyyyy format (optional for one-way)
  adults: number;
  children: number;
  infants: number;
  tripType: 'oneWay' | 'roundTrip';
}

// Interface for Datacom URL parameters
export interface DatacomFlightParams {
  dtcr: string; // Route: HANSGN12032025 or HANSGN12032025-SGNHAN15032025
  dtcp: string; // Passengers: 211 (2 adults, 1 child, 1 infant)
}

/**
 * Validate passenger counts according to Datacom rules
 */
export const validatePassengers = (adults: number, children: number, infants: number): boolean => {
  const totalPassengers = adults + children + infants;
  
  // Total passengers cannot exceed 9
  if (totalPassengers > 9) {
    return false;
  }
  
  // Must have at least 1 adult
  if (adults < 1) {
    return false;
  }
  
  // Infants must be less than or equal to adults
  if (infants > adults) {
    return false;
  }
  
  return true;
};

/**
 * Convert date to ddMMyyyy format
 */
export const formatDateForDatacom = (date: Date): string => {
  return format(date, 'ddMMyyyy');
};

/**
 * Create passenger count string according to Datacom format
 * Format: [Adults][Children][Infants]
 * Examples:
 * - 1 adult only: "100"
 * - 2 adults, 1 child: "210"
 * - 2 adults, 2 children, 1 infant: "221"
 */
export const createPassengerString = (adults: number, children: number, infants: number): string => {
  if (!validatePassengers(adults, children, infants)) {
    throw new Error('Invalid passenger configuration');
  }
  
  return `${adults}${children}${infants}`;
};

/**
 * Create route string according to Datacom format
 * Format for one-way: [Origin][Destination][DepartDate]
 * Format for round-trip: [Origin][Destination][DepartDate]-[Destination][Origin][ReturnDate]
 * Format for multi-city: [Origin1][Destination1][Date1]-[Origin2][Destination2][Date2]-...
 */
export const createRouteString = (params: DatacomFlightSearchParams): string => {
  const { origin, destination, departDate, returnDate, tripType } = params;
  
  // One-way route
  const outboundRoute = `${origin}${destination}${departDate}`;
  
  if (tripType === 'oneWay') {
    return outboundRoute;
  }
  
  // Round-trip route
  if (tripType === 'roundTrip' && returnDate) {
    const returnRoute = `${destination}${origin}${returnDate}`;
    return `${outboundRoute}-${returnRoute}`;
  }
  
  throw new Error('Return date is required for round-trip flights');
};

/**
 * Create Datacom flight search parameters
 */
export const createDatacomFlightParams = (params: DatacomFlightSearchParams): DatacomFlightParams => {
  const { adults, children, infants } = params;
  
  // Validate passengers
  if (!validatePassengers(adults, children, infants)) {
    throw new Error('Invalid passenger configuration. Check passenger limits and rules.');
  }
  
  // Create route string
  const dtcr = createRouteString(params);
  
  // Create passenger string
  const dtcp = createPassengerString(adults, children, infants);
  
  return {
    dtcr,
    dtcp,
  };
};

/**
 * Create complete query string for Datacom flight search
 */
export const createDatacomFlightQuery = (params: DatacomFlightSearchParams): string => {
  const { dtcr, dtcp } = createDatacomFlightParams(params);
  
  return `dtcr=${dtcr}&dtcp=${dtcp}`;
};

/**
 * Parse Datacom flight parameters from URL params
 */
export const parseDatacomFlightParams = (dtcr: string, dtcp: string): DatacomFlightSearchParams => {
  // Parse route string
  const routes = dtcr.split('-');
  const firstRoute = routes[0];
  
  if (firstRoute.length < 11) { // Minimum: 3 + 3 + 8 (origin + destination + date)
    throw new Error('Invalid route format');
  }
  
  // Extract origin (first 3 characters)
  const origin = firstRoute.substring(0, 3);
  
  // Extract destination (next 3 characters)
  const destination = firstRoute.substring(3, 6);
  
  // Extract depart date (last 8 characters)
  const departDate = firstRoute.substring(6, 14);
  
  // Check if it's round-trip
  let returnDate: string | undefined;
  let tripType: 'oneWay' | 'roundTrip' = 'oneWay';
  
  if (routes.length > 1) {
    const returnRoute = routes[1];
    if (returnRoute.length >= 11) {
      returnDate = returnRoute.substring(6, 14);
      tripType = 'roundTrip';
    }
  }
  
  // Parse passenger counts
  if (dtcp.length !== 3) {
    throw new Error('Invalid passenger format');
  }
  
  const adults = parseInt(dtcp.charAt(0));
  const children = parseInt(dtcp.charAt(1));
  const infants = parseInt(dtcp.charAt(2));
  
  // Validate passengers
  if (!validatePassengers(adults, children, infants)) {
    throw new Error('Invalid passenger configuration');
  }
  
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

/**
 * Convert date from ddMMyyyy to Date object
 */
export const parseDateFromDatacom = (dateStr: string): Date => {
  if (dateStr.length !== 8) {
    throw new Error('Invalid date format. Expected ddMMyyyy');
  }
  
  const day = parseInt(dateStr.substring(0, 2));
  const month = parseInt(dateStr.substring(2, 4)) - 1; // Month is 0-indexed in Date
  const year = parseInt(dateStr.substring(4, 8));
  
  return new Date(year, month, day);
};

/**
 * Validate IATA airport code format
 */
export const isValidIATACode = (code: string): boolean => {
  return /^[A-Z]{3}$/.test(code);
};

/**
 * Get passenger summary text in Vietnamese
 */
export const getPassengerSummaryText = (adults: number, children: number, infants: number): string => {
  const parts: string[] = [];
  
  if (adults > 0) {
    parts.push(`${adults} người lớn`);
  }
  
  if (children > 0) {
    parts.push(`${children} trẻ em`);
  }
  
  if (infants > 0) {
    parts.push(`${infants} trẻ sơ sinh`);
  }
  
  return parts.join(', ');
};
