import { 
  Aircraft, 
  Airline, 
  FlightContent, 
  FlightSegment, 
  GeoCode, 
  DomesticFlightContent, 
  InternationalFlightContent 
} from "@/types/flight";

/**
 * Helper function to determine if a flight is international based on its structure
 * International flights have ListFlight property which contains segments
 */
export const isInternationalFlight = (flight: FlightContent): boolean => {
  return 'ListFlight' in flight && Array.isArray((flight as InternationalFlightContent).ListFlight) && 
    (flight as InternationalFlightContent).ListFlight.length > 0;
};

/**
 * Helper function to get the total number of stops for an international flight
 */
export const getInternationalStopCount = (flight: FlightContent): number => {
  if (!isInternationalFlight(flight)) {
    return 0;
  }

  const interFlight = flight as InternationalFlightContent;

  // For international flights, calculate total stops from all flights
  let totalStops = 0;
  interFlight.ListFlight?.forEach(flightSegment => {
    // Each flight's StopNum indicates direct (0) or with stops (>=1)
    totalStops += flightSegment.StopNum || 0;
  });
  
  // If we have multiple flight segments (e.g., HAN->BKK->PNH), 
  // the connections between flights are also considered stops
  if (interFlight.ListFlight && interFlight.ListFlight.length > 1) {
    totalStops += interFlight.ListFlight.length - 1;
  }
  
  return totalStops;
};

/**
 * Helper function to format time (e.g., "05:45")
 */
export const formatTime = (timeString?: string): string => {
  if (!timeString) return "";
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
    const interFlight = flightOrCode as InternationalFlightContent;
    const airlineCode =  (interFlight.ListFlight && interFlight.ListFlight[0]?.Airline) ||  '';
    const foundAirline = airlines.find(a => a.Code === airlineCode);
    return foundAirline ? foundAirline.Name : airlineCode;
  }

  // For domestic flights
  const domFlight = flightOrCode as DomesticFlightContent;
  const code = domFlight.Airline || '';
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

  let airportCode = '';

  if (isInternationalFlight(flightOrCode)) {
    // For international flights, extract from ListFlight
    const interFlight = flightOrCode as InternationalFlightContent;
    
    if (interFlight.ListFlight && interFlight.ListFlight.length > 0) {
      if (isEndPoint) {
        airportCode = interFlight.ListFlight[0].EndPoint || '';
      } else {
        airportCode = interFlight.ListFlight[0].StartPoint || '';
      }
    }
  } else {
    // For domestic flights
    const domFlight = flightOrCode as DomesticFlightContent;
    airportCode = isEndPoint ? domFlight.EndPoint : domFlight.StartPoint;
  }

  const location = geoCodeList.find(g => g.AirportCode === airportCode);
  return location ? `${location.CityName}` : airportCode || (isEndPoint ? "Unknown Destination" : "Unknown Origin");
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
export const formatDuration = (durationFormat?: string, flightSegments?: FlightSegment[]): string => {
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
 * Returns the logo filename from the airline object
 */
export const getAirlineLogo = (flightOrCode: FlightContent | string, airlines: Airline[]): string | undefined => {
  let airlineCode: string;
  
  // If flightOrCode is a string, assume it's an airline code
  if (typeof flightOrCode === 'string') {
    airlineCode = flightOrCode;
  } else if (isInternationalFlight(flightOrCode)) {
    const interFlight = flightOrCode as InternationalFlightContent;
    if (!interFlight.ListFlight || !interFlight.ListFlight.length) return undefined;
    
    airlineCode =  interFlight.ListFlight[0].Airline || '';
  } else {
    const domFlight = flightOrCode as DomesticFlightContent;
    airlineCode = domFlight.Airline || '';
  }
  
  // Find the airline in the airlines array
  const airline = airlines.find(a => a.Code === airlineCode);
  return airline?.Logo;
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
  if (!isInternationalFlight(flight)) {
    return null;
  }

  const interFlight = flight as InternationalFlightContent;
  
  if (!interFlight.ListFlight || 
      interFlight.ListFlight.length === 0 ||
      !interFlight.ListFlight[0].ListSegment ||
      interFlight.ListFlight[0].ListSegment.length <= 1) {
    return null;
  }
  
  const connections: Array<{
    airport: string;
    city: string;
    duration: string;
    waitTime?: string;
  }> = [];
  
  const segments = interFlight.ListFlight[0].ListSegment;
  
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
    const interFlight = flight as InternationalFlightContent;
    if (!interFlight.ListFlight || !interFlight.ListFlight.length) return "";
    
    // For international flights, we might have multiple flight numbers
    const flightNumber = interFlight.ListFlight[0].FlightNumber;
    return flightNumber ? flightNumber.split(',').join(', ') : "";
  }
  
  const domFlight = flight as DomesticFlightContent;
  return domFlight.FlightNumber || "";
};

/**
 * Get flight date for display (formatted)
 */
export const getFlightDate = (flight: FlightContent, isEndDate: boolean = false): string => {
  if (isInternationalFlight(flight)) {
    const interFlight = flight as InternationalFlightContent;
    if (!interFlight.ListFlight || !interFlight.ListFlight.length) return "";
    return isEndDate ? interFlight.ListFlight[0].EndDate : interFlight.ListFlight[0].StartDate;
  }
  
  const domFlight = flight as DomesticFlightContent;
  return isEndDate ? domFlight.EndDate : domFlight.StartDate;
};

/**
 * Get flight time for display
 */
export const getFlightTime = (flight: FlightContent, isEndTime: boolean = false): string => {
  if (isInternationalFlight(flight)) {
    const interFlight = flight as InternationalFlightContent;
    if (!interFlight.ListFlight || !interFlight.ListFlight.length) return "";
    return isEndTime ? interFlight.ListFlight[0].EndTime : interFlight.ListFlight[0].StartTime;
  }
  
  const domFlight = flight as DomesticFlightContent;
  return isEndTime ? domFlight.EndTime : domFlight.StartTime;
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
  const domFlight = flight as DomesticFlightContent;
  const segments = domFlight.ListSegment;
  return segments && segments.length > 1 ? segments.length - 1 : 0;
};

/**
 * Format total price for display
 */
export const formatTotalPrice = (flight: FlightContent): string => {
  return flight.TotalPriceFormat || `${flight.TotalPrice.toLocaleString()}`;
};

/**
 * Get flight segments based on flight type
 */
export const getFlightSegments = (flight: FlightContent): FlightSegment[] => {
  if (isInternationalFlight(flight)) {
    const interFlight = flight as InternationalFlightContent;
    return interFlight.ListFlight?.[0]?.ListSegment || [];
  }
  
  const domFlight = flight as DomesticFlightContent;
  return domFlight.ListSegment || [];
};

/**
 * Get flight info object with common properties extracted based on flight type
 */
export const getFlightInfo = (flight: FlightContent): {
  startPoint: string;
  endPoint: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  flightNumber: string;
  airlineCode: string;
  duration: string;
} => {
  if (isInternationalFlight(flight)) {
    const interFlight = flight as InternationalFlightContent;
    const mainFlight = interFlight.ListFlight && interFlight.ListFlight.length > 0 ? 
        interFlight.ListFlight[0] : null;
    
    return {
        startPoint: mainFlight?.StartPoint || '',
        endPoint: mainFlight?.EndPoint || '',
        startDate: mainFlight?.StartDate || '',
        endDate: mainFlight?.EndDate || '',
        startTime: mainFlight?.StartTime || '',
        endTime: mainFlight?.EndTime || '',
        flightNumber: mainFlight?.FlightNumber || '',
        airlineCode: interFlight.PlatingCarrier || (mainFlight?.Airline || ''),
        duration: interFlight.TotalDurationFormat || ''
    };
  } else {
    const domFlight = flight as DomesticFlightContent;
    
    return {
        startPoint: domFlight.StartPoint || '',
        endPoint: domFlight.EndPoint || '',
        startDate: domFlight.StartDate || '',
        endDate: domFlight.EndDate || '',
        startTime: domFlight.StartTime || '',
        endTime: domFlight.EndTime || '',
        flightNumber: domFlight.FlightNumber || '',
        airlineCode: domFlight.Airline || '',
        duration: domFlight.DurationFormat || ''
    };
  }
};

