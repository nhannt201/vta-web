/**
 * Utility functions for flight filtering
 */

import { FlightContent } from "@/types/flight";

/**
 * Parse duration format string (e.g., "02h 05p") to minutes
 * @param durationStr Duration string in format "XXh YYp" 
 * @returns Total minutes
 */
export const parseDurationFormat = (durationStr: string): number => {
  try {
    const matches = durationStr.match(/(\d+)h\s*(\d+)p/);
    if (matches && matches.length >= 3) {
      const hours = parseInt(matches[1], 10);
      const minutes = parseInt(matches[2], 10);
      return hours * 60 + minutes;
    }
    return 120; // Default value
  } catch (error) {
    return 120; // Default value on error
  }
};

/**
 * Check if flight departure time matches the selected time ranges
 * @param flight Flight data object 
 * @param timeRanges Array of time range identifiers ('morning', 'afternoon', etc)
 * @returns true if flight departure time matches any of the selected ranges
 */
export const matchesDepartureTime = (flight: FlightContent, timeRanges: string[]): boolean => {
  if (!timeRanges.length) return true;

  let departureDate: Date;
  if (flight.departureTime) {
    departureDate = new Date(flight.departureTime);
  } else if (flight.StartTime && flight.StartDate) {
    const [hours, minutes] = flight.StartTime.split(':').map(Number);
    const [day, month, year] = flight.StartDate.split('-').map(Number);
    departureDate = new Date(year, month - 1, day, hours, minutes);
  } else {
    return true; // No time data to filter on
  }

  const departureHour = departureDate.getHours();
  return timeRanges.some(timeRange => {
    if (timeRange === 'morning') return departureHour >= 5 && departureHour < 12;
    if (timeRange === 'afternoon') return departureHour >= 12 && departureHour < 18;
    if (timeRange === 'evening') return departureHour >= 18 && departureHour < 22;
    if (timeRange === 'night') return departureHour >= 22 || departureHour < 5;
    return false;
  });
};

/**
 * Check if flight arrival time matches the selected time ranges
 * @param flight Flight data object
 * @param timeRanges Array of time range identifiers ('morning', 'afternoon', etc)
 * @returns true if flight arrival time matches any of the selected ranges
 */
export const matchesArrivalTime = (flight: FlightContent, timeRanges: string[]): boolean => {
  if (!timeRanges.length) return true;

  let arrivalDate: Date;
  if (flight.arrivalTime) {
    arrivalDate = new Date(flight.arrivalTime);
  } else if (flight.EndTime && flight.EndDate) {
    const [hours, minutes] = flight.EndTime.split(':').map(Number);
    const [day, month, year] = flight.EndDate.split('-').map(Number);
    arrivalDate = new Date(year, month - 1, day, hours, minutes);
  } else {
    return true; // No time data to filter on
  }

  const arrivalHour = arrivalDate.getHours();
  return timeRanges.some(timeRange => {
    if (timeRange === 'morning') return arrivalHour >= 5 && arrivalHour < 12;
    if (timeRange === 'afternoon') return arrivalHour >= 12 && arrivalHour < 18;
    if (timeRange === 'evening') return arrivalHour >= 18 && arrivalHour < 22;
    if (timeRange === 'night') return arrivalHour >= 22 || arrivalHour < 5;
    return false;
  });
};

/**
 * Get the number of stops for a flight
 * @param flight Flight data object
 * @returns Number of stops
 */
export const getFlightStops = (flight: FlightContent): number => {
  if (flight.ListFlight && flight.ListFlight.length > 0) {
    // For international flights, use StopNum from the first flight
    return flight.ListFlight[0].StopNum || 0;
  } 
  
  // For domestic flights, calculate from ListSegment
  return flight.stops ?? 
    (flight.ListSegment && flight.ListSegment.length > 0 ? 
      flight.ListSegment.length - 1 : 
      0);
};

/**
 * Get the price of a flight
 * @param flight Flight data object
 * @returns Flight price
 */
export const getFlightPrice = (flight: FlightContent): number => {
  return flight.price ?? flight.TotalPrice ?? 0;
};

/**
 * Get the duration of a flight in minutes
 * @param flight Flight data object
 * @returns Duration in minutes
 */
export const getFlightDuration = (flight: FlightContent): number => {
  return flight.durationMinutes ?? 
    flight.Duration ?? 
    (flight.DurationFormat ? 
      parseDurationFormat(flight.DurationFormat) : 
      120);  // Default value
};

/**
 * Get the airline code of a flight
 * @param flight Flight data object
 * @returns Airline code
 */
export const getFlightAirline = (flight: FlightContent): string => {
  return flight.airline || flight.Airline || '';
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
export const applyFilters = (flights: FlightContent[], filters: FlightFilterValues): FlightContent[] => {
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
    if (flightPrice < filters.priceRange[0] || flightPrice > filters.priceRange[1]) {
      return false;
    }

    // Departure time filter
    if (filters.departureTime.length > 0 && !matchesDepartureTime(flight, filters.departureTime)) {
      return false;
    }

    // Arrival time filter
    if (filters.arrivalTime.length > 0 && !matchesArrivalTime(flight, filters.arrivalTime)) {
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
      const flightNumber = (flight.FlightNumber || '').toLowerCase();
      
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
