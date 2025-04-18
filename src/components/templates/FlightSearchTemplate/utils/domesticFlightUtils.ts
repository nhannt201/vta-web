import { 
  Aircraft, 
  Airline, 
  DomesticFlightContent,
  FlightSegment, 
  GeoCode
} from "@/types/flight";

/**
 * Helper function to get the total number of stops for a domestic flight
 */
export const getStopCount = (flight: DomesticFlightContent): number => {
  return flight.ListSegment ? flight.ListSegment.length - 1 : 0;
};

/**
 * Helper function to format time (e.g., "05:45")
 */
export const formatTime = (timeString?: string): string => {
  if (!timeString) return "";
  return timeString;
};

/**
 * Helper function to get airline name from code
 */
export const getAirlineName = (airlineCode: string, airlines: Airline[] = []): string => {
  const airline = airlines.find(a => a.Code === airlineCode);
  return airline ? airline.Name : airlineCode;
};

/**
 * Helper function to get airline logo from code
 */
export const getAirlineLogo = (airlineCode: string, airlines: Airline[]): string | undefined => {
  const airline = airlines.find(a => a.Code === airlineCode);
  return airline?.Logo;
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
  // If we have a duration format, use it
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
 * Calculate price breakdown
 */
export const calculateFlightPrice = (flight: DomesticFlightContent): {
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
