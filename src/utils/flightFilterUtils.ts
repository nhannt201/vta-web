/**
 * Utility functions for flight filtering
 */

import {
  FlightContent,
  InternationalFlightContent,
  DomesticFlightContent,
} from '@/types/flight';

/**
 * Check if flight is international type
 */
export const isInternationalFlight = (flight: FlightContent): boolean => {
  return 'ListFlight' in flight && !!flight.ListFlight;
};

/**
 * Get flight airline code
 */
export const getFlightAirline = (flight: FlightContent): string => {
  if (isInternationalFlight(flight)) {
    // For international flights, use PlatingCarrier or the first flight's airline
    const interFlight = flight as InternationalFlightContent;
    return (
      interFlight.PlatingCarrier || interFlight.ListFlight?.[0]?.Airline || ''
    );
  }
  // For domestic flights
  return (flight as DomesticFlightContent).Airline || '';
};

/**
 * Get flight price in number format
 */
export const getFlightPrice = (flight: FlightContent): number => {
  return flight.TotalPrice || 0;
};

/**
 * Get flight duration in minutes
 */
export const getFlightDuration = (flight: FlightContent): number => {
  if (isInternationalFlight(flight)) {
    // For international flights, use TotalDuration
    return (flight as InternationalFlightContent).TotalDuration || 0;
  }
  // For domestic flights, use Duration
  return (flight as DomesticFlightContent).Duration || 0;
};

/**
 * Get number of stops for a flight
 */
export const getFlightStops = (flight: FlightContent): number => {
  if (isInternationalFlight(flight)) {
    // For international flights, either use the first flight's stop number
    // or count the number of segments minus 1
    const interFlight = flight as InternationalFlightContent;
    if (interFlight.ListFlight?.[0]?.StopNum !== undefined) {
      return interFlight.ListFlight[0].StopNum;
    }
    // Alternatively count segments if available
    return interFlight.ListFlight?.[0]?.ListSegment?.length
      ? interFlight.ListFlight[0].ListSegment.length - 1
      : 0;
  }
  // For domestic flights, use ListSegment length minus 1 (0 if no segments)
  const domFlight = flight as DomesticFlightContent;
  return domFlight.ListSegment?.length ? domFlight.ListSegment.length - 1 : 0;
};

/**
 * Parse time from different formats used in flight data
 * @param timeString Time string which could be in format "HH:MM" or "YYYYMMDDHHMM"
 * @returns An object with hours and minutes
 */
const parseTimeString = (
  timeString: string,
): { hours: number; minutes: number } | null => {
  if (!timeString) return null;

  // Handle format "HH:MM"
  if (timeString.includes(':')) {
    const [hours, minutes] = timeString.split(':').map(Number);
    return { hours, minutes };
  }

  // Handle format "YYYYMMDDHHMM"
  if (timeString.length === 12) {
    const hours = parseInt(timeString.substring(8, 10), 10);
    const minutes = parseInt(timeString.substring(10, 12), 10);
    return { hours, minutes };
  }

  return null;
};

/**
 * Check if a time (in hours) falls within a specific time range
 */
const isInTimeRange = (hourNumber: number, range: string): boolean => {
  switch (range) {
    case 'morning': // 5:00 - 11:59
      return hourNumber >= 5 && hourNumber < 12;
    case 'afternoon': // 12:00 - 17:59
      return hourNumber >= 12 && hourNumber < 18;
    case 'evening': // 18:00 - 21:59
      return hourNumber >= 18 && hourNumber < 22;
    case 'night': // 22:00 - 4:59
      return hourNumber >= 22 || hourNumber < 5;
    default:
      return false;
  }
};

/**
 * Check if flight departure time matches the selected time ranges
 */
export const matchesDepartureTime = (
  flight: FlightContent,
  timeRanges: string[],
): boolean => {
  let departureTime = '';

  if (isInternationalFlight(flight)) {
    // For international flights - use the first flight's StartTime
    const interFlight = flight as InternationalFlightContent;
    if (interFlight.ListFlight && interFlight.ListFlight.length > 0) {
      departureTime = interFlight.ListFlight[0].StartTime;
    }
  } else {
    // For domestic flights
    departureTime = (flight as DomesticFlightContent).StartTime || '';
  }

  const parsedTime = parseTimeString(departureTime);
  if (!parsedTime) return false;

  // Calculate hour number for comparison
  const hourNumber = parsedTime.hours + parsedTime.minutes / 60;

  // Check if the hour falls within any of the selected time ranges
  return timeRanges.some(range => isInTimeRange(hourNumber, range));
};

/**
 * Check if flight arrival time matches the selected time ranges
 */
export const matchesArrivalTime = (
  flight: FlightContent,
  timeRanges: string[],
): boolean => {
  let arrivalTime = '';

  if (isInternationalFlight(flight)) {
    // For international flights - use the first flight's EndTime
    const interFlight = flight as InternationalFlightContent;
    if (interFlight.ListFlight && interFlight.ListFlight.length > 0) {
      arrivalTime = interFlight.ListFlight[0].EndTime;
    }
  } else {
    // For domestic flights
    arrivalTime = (flight as DomesticFlightContent).EndTime || '';
  }

  const parsedTime = parseTimeString(arrivalTime);
  if (!parsedTime) return false;

  // Calculate hour number for comparison
  const hourNumber = parsedTime.hours + parsedTime.minutes / 60;

  // Check if the hour falls within any of the selected time ranges
  return timeRanges.some(range => isInTimeRange(hourNumber, range));
};

/**
 * Interface for filter values
 */
export interface FlightFilterValues {
  airlines: string[];
  priceRange: [number, number];
  departureTime: string[];
  arrivalTime: string[];
  duration: number | null; // max duration in minutes
  stops: number[]; // 0, 1, 2+
  searchTerm?: string;
}

/**
 * Apply all filters to a list of flights
 * @param flights Array of flight data objects
 * @param filters Flight filter values
 * @returns Filtered array of flights
 */
export const applyFilters = (
  flights: FlightContent[],
  filters: FlightFilterValues,
): FlightContent[] => {
  return flights.filter(flight => {
    // Airline filter
    if (filters.airlines.length > 0) {
      const flightAirline = getFlightAirline(flight);
      if (!filters.airlines.includes(flightAirline)) {
        return false;
      }
    }

    // Price range filter
    const flightPrice = getFlightPrice(flight);
    if (
      flightPrice < filters.priceRange[0] ||
      flightPrice > filters.priceRange[1]
    ) {
      return false;
    }

    // Departure time filter
    if (
      filters.departureTime.length > 0 &&
      !matchesDepartureTime(flight, filters.departureTime)
    ) {
      return false;
    }

    // Arrival time filter
    if (
      filters.arrivalTime.length > 0 &&
      !matchesArrivalTime(flight, filters.arrivalTime)
    ) {
      return false;
    }

    // Duration filter
    if (filters.duration !== null) {
      const durationMinutes = getFlightDuration(flight);
      if (durationMinutes > filters.duration) {
        return false;
      }
    }

    // Stops filter
    if (filters.stops.length > 0) {
      const flightStops = getFlightStops(flight);

      // Convert possible "2+" stop filter to check for flights with 2 or more stops
      const matchesStopFilter = filters.stops.some(stopCount => {
        if (stopCount === 2) {
          return flightStops >= 2;
        }
        return flightStops === stopCount;
      });

      if (!matchesStopFilter) {
        return false;
      }
    }

    // Search term filter (optional)
    if (filters.searchTerm && filters.searchTerm.trim() !== '') {
      const searchTermLower = filters.searchTerm.toLowerCase();
      const airlineName = getFlightAirline(flight).toLowerCase();
      const flightNumber = getFlightNumber(flight).toLowerCase();

      // Search in relevant fields
      const matchesSearch =
        airlineName.includes(searchTermLower) ||
        flightNumber.includes(searchTermLower);

      if (!matchesSearch) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Get flight number for searching
 */
export const getFlightNumber = (flight: FlightContent): string => {
  if (isInternationalFlight(flight)) {
    // For international flights, get flight number from the first flight
    const interFlight = flight as InternationalFlightContent;
    return interFlight.ListFlight?.[0]?.FlightNumber || '';
  }
  // For domestic flights
  return (flight as DomesticFlightContent).FlightNumber || '';
};
