import { Airline, GeoCode } from "@/types/flight";

/**
 * Helper function to format time (e.g., "05:45")
 */
export const formatTime = (timeString: string): string => {
  return timeString;
};

/**
 * Helper function to get airline name from code
 */
export const getAirlineName = (code: string, airlines: Airline[] = []): string => {
  const airline = airlines.find(a => a.Code === code);
  return airline ? airline.Name : code;
};

/**
 * Helper function to get location name from airport code
 */
export const getLocationName = (airportCode: string, geoCodeList: GeoCode[] = []): string => {
  const location = geoCodeList.find(g => g.AirportCode === airportCode);
  return location ? `${location.CityName} (${airportCode})` : airportCode;
};

/**
 * Helper to format duration
 */
export const formatDuration = (durationFormat: string, flightSegments?: any[]): string => {
  // First check if the provided durationFormat is valid
  if (durationFormat && durationFormat !== '0p') {
    return durationFormat;
  }
  
  // If flight segments are provided and have duration
  if (flightSegments && flightSegments.length > 0 && flightSegments[0].Duration) {
    return flightSegments[0].Duration;
  }
  
  // Return empty string or a placeholder if no valid duration is found
  return durationFormat || '';
};

/**
 * Helper function to get airline logo from code
 */
export const getAirlineLogo = (code: string, airlineImageMap: Record<string, string>): string | undefined => {
  return airlineImageMap[code] || undefined;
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
    'R': 'Phổ thông linh hoạt (Economy Flex)'
  };
  
  return classMap[classCode] || `Hạng ${classCode}`;
};

/**
 * Helper function to extract baggage weight in a short format
 */
export const extractBaggageWeight = (baggageInfo: string): string => {
  // Extract just the weight information (e.g., "7kg" from "Hành lý xách tay 7kg")
  const weightMatch = baggageInfo.match(/(\d+)\s*kg/i);
  return weightMatch ? weightMatch[0] : baggageInfo;
};
