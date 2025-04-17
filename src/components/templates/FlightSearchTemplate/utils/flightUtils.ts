import { Aircraft, Airline, FlightContent, FlightSegment, GeoCode } from "@/types/flight";

/**
 * Helper function to determine if a flight is international based on its structure
 * International flights have ListFlight property which contains segments
 */
export const isInternationalFlight = (flight: FlightContent): boolean => {
  return !!flight?.ListFlight && Array.isArray(flight?.ListFlight) && flight?.ListFlight?.length > 0;
};

/**
 * Helper function to get the total number of stops for an international flight
 */
export const getInternationalStopCount = (flight: FlightContent): number => {
  if (!isInternationalFlight(flight)) {
    return 0;
  }

  // For international flights, calculate total stops from all flights
  let totalStops = 0;
  flight.ListFlight?.forEach(flightSegment => {
    // Each flight's StopNum indicates direct (0) or with stops (>=1)
    totalStops += flightSegment.StopNum || 0;
  });
  
  // If we have multiple flight segments (e.g., HAN->BKK->PNH), 
  // the connections between flights are also considered stops
  if (flight.ListFlight && flight.ListFlight.length > 1) {
    totalStops += flight.ListFlight.length - 1;
  }
  
  return totalStops;
};

/**
 * Helper function to format time (e.g., "05:45")
 */
export const formatTime = (timeString: string): string => {
  return timeString;
};

/**
 * Helper function to get airline name from code or flight object
 */
export const getAirlineName = (flightOrCode: FlightContent | string, airlines: Airline[] = []): string => {
  if (typeof flightOrCode === 'string') {
    const airline = airlines.find(a => a.Code === flightOrCode);
    return airline ? airline.Name : flightOrCode;
  }

  if (isInternationalFlight(flightOrCode)) {
    // For international flights, use the PlatingCarrier or the Airline from the first flight
    const airlineCode = flightOrCode.PlatingCarrier || 
                        (flightOrCode.ListFlight && flightOrCode.ListFlight[0]?.Airline) ||
                        '';
    const foundAirline = airlines.find(a => a.Code === airlineCode);
    return foundAirline ? foundAirline.Name : airlineCode;
  }

  const code = flightOrCode.Airline;
  const airline = airlines.find(a => a.Code === code);
  return airline ? airline.Name : code;
};

/**
 * Helper function to get location name from airport code
 */
export const getLocationName = (flightOrCode: FlightContent | string, geoCodeList: GeoCode[] = [], isEndPoint: boolean = false): string => {
  if (typeof flightOrCode === 'string') {
    const location = geoCodeList.find(g => g.AirportCode === flightOrCode);
    return location ? `${location.CityName}` : flightOrCode;
  }

  if (isInternationalFlight(flightOrCode)) {
    // For international flights, use the appropriate property
    const airportCode = isEndPoint ? flightOrCode.EndPoint : flightOrCode.StartPoint;
    const location = geoCodeList.find(g => g.AirportCode === airportCode);
    return location ? `${location.CityName}` : airportCode || (isEndPoint ? "Unknown Destination" : "Unknown Origin");
  }

  const airportCode = flightOrCode[isEndPoint ? 'EndPoint' : 'StartPoint'];
  const location = geoCodeList.find(g => g.AirportCode === airportCode);
  return location ? `${location.CityName}` : airportCode;
};

/**
 * Helper function to get detailed airport information from code
 */
export const getAirportDetails = (airportCode: string, geoCodeList: GeoCode[] = []): {
  airportName: string;
  cityName: string;
  countryName?: string;
} => {
  const airport = geoCodeList.find(g => g.AirportCode === airportCode);
  return {
    airportName: airport?.AirportName || airportCode,
    cityName: airport?.CityName || airportCode,
    countryName: airport?.CountryName
  };
};

/**
 * Helper function to get aircraft details
 */
export const getAircraftDetails = (planeCode: string, aircraftList: Aircraft[] = []): {
  manufacturer: string;
  model: string;
} => {
  const aircraft = aircraftList.find(a => a.IATA === planeCode);
  return {
    manufacturer: aircraft?.Manufacturer || 'Unknown',
    model: aircraft?.Model || planeCode
  };
};

/**
 * Helper to format duration
 */
export const formatDuration = (durationFormat: string, flightSegments?: FlightSegment[]): string => {
  // For international flights with TotalDurationFormat
  if (durationFormat && durationFormat !== '0p') {
    return durationFormat;
  }
  
  // If flight segments are provided and have duration
  if (flightSegments && flightSegments.length > 0) {
    // For single segment flights, use its duration
    if (flightSegments.length === 1 && flightSegments[0].Duration) {
      return flightSegments[0].Duration;
    } else if (flightSegments.length > 1) {
      // Calculate total duration for all segments
      let totalMinutes = 0;
      flightSegments.forEach(segment => {
        const durationMatch = segment.Duration?.match(/(\d+)h\s*(\d+)p/);
        if (durationMatch && durationMatch.length >= 3) {
          const hours = parseInt(durationMatch[1], 10);
          const minutes = parseInt(durationMatch[2], 10);
          totalMinutes += (hours * 60) + minutes;
        }
      });
      
      if (totalMinutes > 0) {
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        return `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}p`;
      }
    }
  }
  
  // Return empty string or a placeholder if no valid duration is found
  return durationFormat || '';
};

/**
 * Helper function to get airline logo from code
 */
export const getAirlineLogo = (flightOrCode: FlightContent | string, airlineImageMap: Record<string, string>): string | undefined => {
  // If flightOrCode is a string, assume it's an airline code
  if (typeof flightOrCode === 'string') {
    return airlineImageMap[flightOrCode];
  }
 
  if (isInternationalFlight(flightOrCode)) {
    if (!flightOrCode.ListFlight || !flightOrCode.ListFlight.length) return undefined;
    
    const airlineCode = flightOrCode.ListFlight[0].Airline;
    return airlineImageMap[airlineCode] || undefined;
  }

  return airlineImageMap[flightOrCode.Airline] || undefined;
};

/**
 * Get formatted cabin information
 */
export const getCabinInfo = (cabin: string, classCode: string): string => {
  if (cabin && cabin.trim()) {
    return cabin; // Return actual cabin name if available
  }
  
  // Fall back to class code if no cabin name
  const classMap: Record<string, string> = {
    'E': 'Phổ thông (Economy)',
    'B': 'Thương gia (Business)',
    'F': 'Hạng nhất (First)',
    'P': 'Phổ thông đặc biệt (Premium Economy)',
    'R': 'Phổ thông linh hoạt (Economy Flex)',
    'Y': 'Phổ thông (Economy)',
    'O': 'Phổ thông (Economy)'
  };
  
  return classMap[classCode] || `Hạng ${classCode}`;
};

/**
 * Get connecting flight information for international flights
 * This extracts layover details for display in flight cards
 */
export const getConnectingFlights = (flight: FlightContent): Array<{
  airport: string;
  city: string;
  duration: string;
  waitTime?: string;
}> | null => {
  // Only process international flights with multiple segments
  if (!isInternationalFlight(flight) || 
      !flight.ListFlight || 
      flight.ListFlight.length === 0 ||
      !flight.ListFlight[0].ListSegment ||
      flight.ListFlight[0].ListSegment.length <= 1) {
    return null;
  }
  
  const connections: Array<{
    airport: string;
    city: string;
    duration: string;
    waitTime?: string;
  }> = [];
  
  const segments = flight.ListFlight[0].ListSegment;
  
  // Process all segments except the last one for connections
  for (let i = 0; i < segments.length - 1; i++) {
    const currentSegment = segments[i];
    const nextSegment = segments[i + 1];
    
    // Calculate layover time between segments
    const endTimeOfCurrentSegment = parseTimeString(currentSegment.EndTime);
    const startTimeOfNextSegment = parseTimeString(nextSegment.StartTime);
    
    // Handle date changes
    const endDateOfCurrentSegment = parseDateString(currentSegment.EndDate);
    const startDateOfNextSegment = parseDateString(nextSegment.StartDate);
    
    let waitTimeMinutes = 0;
    
    if (endDateOfCurrentSegment.getTime() === startDateOfNextSegment.getTime()) {
      // Same day connection
      waitTimeMinutes = (startTimeOfNextSegment.getTime() - endTimeOfCurrentSegment.getTime()) / (60 * 1000);
    } else {
      // Connection spans multiple days
      const endTimeInMinutes = endTimeOfCurrentSegment.getHours() * 60 + endTimeOfCurrentSegment.getMinutes();
      const startTimeInMinutes = startTimeOfNextSegment.getHours() * 60 + startTimeOfNextSegment.getMinutes();
      const dayDifferenceInMinutes = Math.floor(
        (startDateOfNextSegment.getTime() - endDateOfCurrentSegment.getTime()) / (24 * 60 * 60 * 1000)
      ) * 24 * 60;
      
      waitTimeMinutes = (24 * 60 - endTimeInMinutes) + startTimeInMinutes + (dayDifferenceInMinutes - 24 * 60);
    }
    
    const hours = Math.floor(waitTimeMinutes / 60);
    const minutes = Math.floor(waitTimeMinutes % 60);
    const waitTimeStr = `${hours}h ${minutes}m`;
    
    connections.push({
      airport: currentSegment.EndPoint,
      city: currentSegment.EndPoint, // This will be replaced with actual city name when displayed
      duration: waitTimeStr,
      waitTime: waitTimeStr
    });
  }
  
  return connections.length > 0 ? connections : null;
};

/**
 * Helper function to parse time string (e.g., "08:45") into a Date object
 */
const parseTimeString = (timeString: string): Date => {
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
};

/**
 * Helper function to parse date string (e.g., "17-04-2025") into a Date object
 */
const parseDateString = (dateString: string): Date => {
  const [day, month, year] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

/**
 * Get flight number(s) formatted for display
 */
export const getFormattedFlightNumber = (flight: FlightContent): string => {
  if (isInternationalFlight(flight)) {
    if (!flight.ListFlight || !flight.ListFlight.length) return "";
    
    // For international flights, we might have multiple flight numbers
    const flightNumber = flight.ListFlight[0].FlightNumber;
    return flightNumber ? flightNumber.split(',').join(', ') : "";
  }
  
  return flight.FlightNumber || "";
};

/**
 * Get flight date for display (formatted)
 */
export const getFlightDate = (flight: FlightContent, isEndDate: boolean = false): string => {
  if (isInternationalFlight(flight)) {
    if (!flight.ListFlight || !flight.ListFlight.length) return "";
    return isEndDate ? flight.ListFlight[0].EndDate : flight.ListFlight[0].StartDate;
  }
  
  return isEndDate ? flight.EndDate : flight.StartDate;
};

/**
 * Get flight time for display
 */
export const getFlightTime = (flight: FlightContent, isEndTime: boolean = false): string => {
  if (isInternationalFlight(flight)) {
    if (!flight.ListFlight || !flight.ListFlight.length) return "";
    return isEndTime ? flight.ListFlight[0].EndTime : flight.ListFlight[0].StartTime;
  }
  
  return isEndTime ? flight.EndTime : flight.StartTime;
};

/**
 * Get number of stops for a flight
 */
export const getStopCount = (flight: FlightContent): number => {
  if (isInternationalFlight(flight)) {
    // Use the enhanced getInternationalStopCount function
    return getInternationalStopCount(flight);
  }
  
  // For domestic flights, check if ListSegment has connecting flights
  const segments = flight.ListSegment;
  return segments && segments.length > 1 ? segments.length - 1 : 0;
};

/**
 * Format total price for display
 */
export const formatTotalPrice = (flight: FlightContent): string => {
  return flight.TotalPriceFormat || `${flight.TotalPrice.toLocaleString()}`;
};

