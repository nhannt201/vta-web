import { 
  Aircraft, 
  Airline, 
  FlightContent,
  FlightSegment, 
  GeoCode, 
  InternationalFlightContent,
  Flight
} from "@/types/flight";

/**
 * Helper function to check if a flight is international
 */
export const isInternationalFlight = (flight: FlightContent): boolean => {
  return 'ListFlight' in flight && Array.isArray((flight as InternationalFlightContent).ListFlight) && 
    (flight as InternationalFlightContent).ListFlight.length > 0;
};

/**
 * Helper function to get the total number of stops for an international flight
 */
export const getStopCount = (flight: InternationalFlightContent): number => {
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
 * Get airline name from airline code
 */
export const getAirlineName = (airlineCode: string, airlines: Airline[]): string => {
  const airline = airlines.find(a => a.Code === airlineCode);
  return airline ? airline.Name : airlineCode;
};

/**
 * Get airline logo from airline code
 */
export const getAirlineLogo = (airlineCode: string, airlines: Airline[]): string  => {
  const airline = airlines.find(a => a.Code === airlineCode);
  return airline?.Logo || `${airlineCode}.gif`;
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
  // Check if duration is in minutes or hours format
  if (durationFormat) {
    // Handle numeric duration (total minutes)
    if (!isNaN(Number(durationFormat))) {
      const totalMinutes = Number(durationFormat);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return `${hours > 0 ? hours + 'h' : ''} ${minutes > 0 ? minutes + 'm' : ''}`.trim();
    }
    
    // Handle common duration formats with hour + minute
    const hourMinuteMatch = durationFormat.match(/(\d+)h\s*(\d+)(?:p|m)/i);
    if (hourMinuteMatch && hourMinuteMatch.length >= 3) {
      const hours = parseInt(hourMinuteMatch[1], 10);
      const minutes = parseInt(hourMinuteMatch[2], 10);
      return `${hours}h ${minutes > 0 ? minutes + 'm' : ''}`.trim();
    }
    
    // Handle hour-only format
    const hourOnlyMatch = durationFormat.match(/(\d+)h/i);
    if (hourOnlyMatch && hourOnlyMatch.length >= 2) {
      return durationFormat;
    }
    
    // Return original format if it seems valid and not just "0p"
    if (durationFormat !== '0p') {
      return durationFormat;
    }
  }
  
  // If flight segments are provided and have duration
  if (flightSegments && flightSegments.length > 0) {
    // For single segment flights, use its duration
    if (flightSegments.length === 1 && flightSegments[0].Duration) {
      return formatDuration(flightSegments[0].Duration); // Recursive call to format properly
    } else if (flightSegments.length > 1) {
      // Calculate total duration for all segments
      let totalMinutes = 0;
      flightSegments.forEach(segment => {
        const durationMatch = segment.Duration?.match(/(\d+)h\s*(\d+)(?:p|m)/i);
        if (durationMatch && durationMatch.length >= 3) {
          const hours = parseInt(durationMatch[1], 10);
          const minutes = parseInt(durationMatch[2], 10);
          totalMinutes += (hours * 60) + minutes;
        }
      });
      
      if (totalMinutes > 0) {
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        return `${hours}h ${minutes > 0 ? minutes + 'm' : ''}`.trim();
      }
    }
  }
  
  // Return empty string or a placeholder if no valid duration is found
  return durationFormat || '';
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
 * Helper function to parse time string (e.g., "08:45") into a Date object
 */
export const parseTimeString = (timeString: string): Date => {
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
};

/**
 * Helper function to parse date string (e.g., "17-04-2025") into a Date object
 */
export const parseDateString = (dateString: string): Date => {
  const [day, month, year] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

/**
 * Get connecting flight information for international flights
 * This extracts layover details for display in flight cards
 */
export const getConnectingFlights = (flight: InternationalFlightContent): Array<{
  airport: string;
  city: string;
  duration: string;
  waitTime?: string;
}> | null => {
  if (!flight.ListFlight || 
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
 * Get flight details from a specific flight in ListFlight
 */
export const getFlightDetails = (flight: InternationalFlightContent, index: number = 0): {
  startPoint: string;
  endPoint: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  flightNumber: string;
  airline: string;
  duration: string;
  segments: FlightSegment[];
} | null => {
  if (!flight.ListFlight || !flight.ListFlight[index]) {
    return null;
  }

  const flightItem = flight.ListFlight[index];
  
  return {
    startPoint: flightItem.StartPoint,
    endPoint: flightItem.EndPoint,
    startDate: flightItem.StartDate,
    endDate: flightItem.EndDate,
    startTime: flightItem.StartTime,
    endTime: flightItem.EndTime,
    flightNumber: flightItem.FlightNumber,
    airline: flightItem.Airline,
    duration: flightItem.DurationFormat || '',
    segments: flightItem.ListSegment || []
  };
};

/**
 * Get flight price breakdown
 */
export const calculateFlightPrice = (flight: InternationalFlightContent): {
  basePrice: number;
  taxes: number;
  totalPrice: number;
  priceFormat: string;
} => {
  // Calculate base prices
  const adultBase = flight.FareAdt * flight.Adt;
  const childBase = flight.FareChd * flight.Chd;
  const infantBase = flight.FareInf * flight.Inf;

  // Calculate taxes
  const adultTax = flight.TotalFeeTaxAdt * flight.Adt;
  const childTax = flight.TotalFeeTaxChd * flight.Chd;
  const infantTax = flight.TotalFeeTaxInf * flight.Inf;

  // Calculate totals
  const basePrice = adultBase + childBase + infantBase;
  const taxes = adultTax + childTax + infantTax;
  const totalPrice = flight.TotalPrice;

  return {
    basePrice,
    taxes,
    totalPrice,
    priceFormat: flight.TotalPriceFormat
  };
};
