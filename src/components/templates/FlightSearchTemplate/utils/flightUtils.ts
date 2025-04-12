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
export const formatDuration = (durationFormat: string): string => {
  return durationFormat;
};

/**
 * Helper function to get airline logo from code
 */
export const getAirlineLogo = (code: string, airlineImageMap: Record<string, string>): string | undefined => {
  return airlineImageMap[code] || undefined;
};
