/**
 * Utility functions for filtering flattened international flights
 */

import { Flight, InternationalFlightContent, Airline } from "@/types/flight";
import { FlightFilterValues } from "@/components/templates/FlightSearchTemplate";
import { getAirlineName as baseGetAirlineName } from "./baseFlightUtils";

// Định nghĩa kiểu dữ liệu cho cặp flightItem và parentFlight
export interface FlattenedFlightItem {
    flightItem: Flight;
    parentFlight: InternationalFlightContent;
}

/**
 * Get airline code from a flattened flight item
 */
export const getFlightAirline = (flattenedFlight: FlattenedFlightItem): string => {
    return flattenedFlight.flightItem.Airline || 
           flattenedFlight.parentFlight.PlatingCarrier || '';
};

/**
 * Get flight price from parent flight
 */
export const getFlightPrice = (flattenedFlight: FlattenedFlightItem): number => {
    return flattenedFlight.parentFlight.TotalPrice || 0;
};

/**
 * Get flight duration in minutes
 */
export const getFlightDuration = (flattenedFlight: FlattenedFlightItem): number => {
    // First try to get duration from the flightItem
    if (flattenedFlight.flightItem.Duration) {
        return flattenedFlight.flightItem.Duration;
    }
    
    // Fall back to parent flight's TotalDuration
    return flattenedFlight.parentFlight.TotalDuration || 0;
};

/**
 * Get number of stops for a flight
 */
export const getFlightStops = (flattenedFlight: FlattenedFlightItem): number => {
    // If flight has StopNum property, use it
    if (flattenedFlight.flightItem.StopNum !== undefined) {
        return flattenedFlight.flightItem.StopNum;
    }
    
    // Otherwise count segments if available
    return flattenedFlight.flightItem.ListSegment?.length 
        ? flattenedFlight.flightItem.ListSegment.length - 1 
        : 0;
};

/**
 * Parse time from different formats used in flight data
 */
const parseTimeString = (timeString: string): { hours: number, minutes: number } | null => {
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
export const matchesDepartureTime = (flattenedFlight: FlattenedFlightItem, timeRanges: string[]): boolean => {
    const departureTime = flattenedFlight.flightItem.StartTime || '';
    
    const parsedTime = parseTimeString(departureTime);
    if (!parsedTime) return false;
    
    // Calculate hour number for comparison
    const hourNumber = parsedTime.hours + (parsedTime.minutes / 60);
    
    // Check if the hour falls within any of the selected time ranges
    return timeRanges.some(range => isInTimeRange(hourNumber, range));
};

/**
 * Check if flight arrival time matches the selected time ranges
 */
export const matchesArrivalTime = (flattenedFlight: FlattenedFlightItem, timeRanges: string[]): boolean => {
    const arrivalTime = flattenedFlight.flightItem.EndTime || '';
    
    const parsedTime = parseTimeString(arrivalTime);
    if (!parsedTime) return false;
    
    // Calculate hour number for comparison
    const hourNumber = parsedTime.hours + (parsedTime.minutes / 60);
    
    // Check if the hour falls within any of the selected time ranges
    return timeRanges.some(range => isInTimeRange(hourNumber, range));
};

/**
 * Get flight number for searching
 */
export const getFlightNumber = (flattenedFlight: FlattenedFlightItem): string => {
    return flattenedFlight.flightItem.FlightNumber || '';
};

/**
 * Apply all filters to a list of flattened flight items
 */
export const applyFlattenedFilters = (
    flattenedFlights: FlattenedFlightItem[], 
    filters: FlightFilterValues
): FlattenedFlightItem[] => {
    return flattenedFlights.filter(flattenedFlight => {
        // Airline filter
        if (filters.airlines.length > 0) {
            const airline = getFlightAirline(flattenedFlight);
            if (!filters.airlines.includes(airline)) {
                return false;
            }
        }

        // Price range filter
        const price = getFlightPrice(flattenedFlight);
        if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
            return false;
        }

        // Departure time filter
        if (filters.departureTime.length > 0 && !matchesDepartureTime(flattenedFlight, filters.departureTime)) {
            return false;
        }

        // Arrival time filter
        if (filters.arrivalTime.length > 0 && !matchesArrivalTime(flattenedFlight, filters.arrivalTime)) {
            return false;
        }

        // Duration filter
        if (filters.duration !== null) {
            const durationMinutes = getFlightDuration(flattenedFlight);
            if (durationMinutes > filters.duration) {
                return false;
            }
        }

        // Stops filter
        if (filters.stops.length > 0) {
            const flightStops = getFlightStops(flattenedFlight);
            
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

        return true;
    });
};

/**
 * Get formatted airline name from code
 */
export const getAirlineName = (code: string, airlines: Airline[]): string => {
  return baseGetAirlineName(code, airlines);
};
