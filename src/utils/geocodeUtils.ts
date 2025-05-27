/**
 * Utility functions for airport code to city name conversion using geocode data
 */

import { geocodeData, GeoCodeItem } from '@/data/geocode';

/**
 * Find airport information by code from geocode data
 * @param airportCode IATA airport code (e.g., 'HAN', 'SGN')
 * @returns Airport information object or null if not found
 */
export const findAirportByCode = (airportCode: string): GeoCodeItem | null => {
  if (!airportCode) return null;

  // Use Vietnamese language data (first in the array)
  const vietnameseData = geocodeData[0];

  // Search through all categories and subcategories
  for (const category of vietnameseData.datas) {
    // Search in main category dataGeoCode
    if (category.dataGeoCode && category.dataGeoCode.length > 0) {
      const found = category.dataGeoCode.find(
        airport => airport.code.toLowerCase() === airportCode.toLowerCase()
      );
      if (found) return found;
    }

    // Search in subcategories
    if (category.subData && category.subData.length > 0) {
      for (const subCategory of category.subData) {
        if (subCategory.dataGeoCode && subCategory.dataGeoCode.length > 0) {
          const found = subCategory.dataGeoCode.find(
            airport => airport.code.toLowerCase() === airportCode.toLowerCase()
          );
          if (found) return found;
        }
      }
    }
  }

  return null;
};

/**
 * Get city name from airport code
 * @param airportCode IATA airport code
 * @returns City name or airport code if not found
 */
export const getCityNameFromCode = (airportCode: string): string => {
  const airport = findAirportByCode(airportCode);
  return airport?.cityName || airportCode;
};

/**
 * Get detailed airport information from code
 * @param airportCode IATA airport code
 * @returns Detailed airport information object
 */
export const getAirportDetailsFromCode = (airportCode: string): {
  code: string;
  cityName: string;
  countryName: string;
  countryCode: string;
  exists: boolean;
} => {
  const airport = findAirportByCode(airportCode);
  
  return {
    code: airportCode,
    cityName: airport?.cityName || airportCode,
    countryName: airport?.countryName || '',
    countryCode: airport?.countryCode || '',
    exists: !!airport,
  };
};

/**
 * Convert airport code to formatted display string
 * @param airportCode IATA airport code
 * @param format Display format: 'city' | 'cityCode' | 'codeCity' | 'full'
 * @returns Formatted display string
 */
export const formatAirportDisplay = (
  airportCode: string,
  format: 'city' | 'cityCode' | 'codeCity' | 'full' = 'city'
): string => {
  const airport = findAirportByCode(airportCode);
  
  if (!airport) return airportCode;

  switch (format) {
    case 'city':
      return airport.cityName;
    case 'cityCode':
      return `${airport.cityName} (${airport.code})`;
    case 'codeCity':
      return `${airport.code} - ${airport.cityName}`;
    case 'full':
      return `${airport.cityName} (${airport.code}) - ${airport.countryName}`;
    default:
      return airport.cityName;
  }
};

/**
 * Get multiple airport details at once
 * @param airportCodes Array of IATA airport codes
 * @returns Array of detailed airport information
 */
export const getMultipleAirportDetails = (airportCodes: string[]) => {
  return airportCodes.map(code => getAirportDetailsFromCode(code));
};

/**
 * Search airports by city name or country
 * @param searchTerm Search term for city or country name
 * @returns Array of matching airports
 */
export const searchAirportsByLocation = (searchTerm: string): GeoCodeItem[] => {
  if (!searchTerm.trim()) return [];

  const results: GeoCodeItem[] = [];
  const searchLower = searchTerm.toLowerCase();
  const vietnameseData = geocodeData[0];

  for (const category of vietnameseData.datas) {
    // Search in main category
    if (category.dataGeoCode && category.dataGeoCode.length > 0) {
      const matches = category.dataGeoCode.filter(
        airport =>
          airport.cityName.toLowerCase().includes(searchLower) ||
          airport.countryName.toLowerCase().includes(searchLower)
      );
      results.push(...matches);
    }

    // Search in subcategories
    if (category.subData && category.subData.length > 0) {
      for (const subCategory of category.subData) {
        if (subCategory.dataGeoCode && subCategory.dataGeoCode.length > 0) {
          const matches = subCategory.dataGeoCode.filter(
            airport =>
              airport.cityName.toLowerCase().includes(searchLower) ||
              airport.countryName.toLowerCase().includes(searchLower)
          );
          results.push(...matches);
        }
      }
    }
  }

  return results;
};

/**
 * Validate if airport code exists in geocode data
 * @param airportCode IATA airport code
 * @returns boolean indicating if airport exists
 */
export const isValidAirportCode = (airportCode: string): boolean => {
  return !!findAirportByCode(airportCode);
};

/**
 * Get route display string with city names
 * @param originCode Origin airport code
 * @param destinationCode Destination airport code
 * @param separator Separator between cities (default: ' - ')
 * @returns Formatted route string
 */
export const getRouteDisplayString = (
  originCode: string,
  destinationCode: string,
  separator: string = ' - '
): string => {
  const originCity = getCityNameFromCode(originCode);
  const destinationCity = getCityNameFromCode(destinationCode);
  return `${originCity}${separator}${destinationCity}`;
};

/**
 * Get route display string with both city names and airport codes
 * @param originCode Origin airport code
 * @param destinationCode Destination airport code
 * @param separator Separator between routes (default: ' - ')
 * @returns Formatted route string with codes
 */
export const getRouteDisplayWithCodes = (
  originCode: string,
  destinationCode: string,
  separator: string = ' - '
): string => {
  const originDisplay = formatAirportDisplay(originCode, 'cityCode');
  const destinationDisplay = formatAirportDisplay(destinationCode, 'cityCode');
  return `${originDisplay}${separator}${destinationDisplay}`;
};

/**
 * Convert airport code list to city name list
 * @param airportCodes Array of airport codes
 * @returns Array of city names
 */
export const convertCodesToCityNames = (airportCodes: string[]): string[] => {
  return airportCodes.map(code => getCityNameFromCode(code));
};

/**
 * Get flight route title for display
 * @param originCode Origin airport code
 * @param destinationCode Destination airport code
 * @param includeCountry Whether to include country names
 * @returns Formatted flight route title
 */
export const getFlightRouteTitle = (
  originCode: string,
  destinationCode: string,
  includeCountry: boolean = false
): string => {
  const originAirport = findAirportByCode(originCode);
  const destinationAirport = findAirportByCode(destinationCode);
  
  if (!originAirport || !destinationAirport) {
    return `${originCode} - ${destinationCode}`;
  }
  
  if (includeCountry) {
    return `${originAirport.cityName}, ${originAirport.countryName} - ${destinationAirport.cityName}, ${destinationAirport.countryName}`;
  }
  
  return `${originAirport.cityName} - ${destinationAirport.cityName}`;
};

/**
 * Check if two airports are in the same country
 * @param code1 First airport code
 * @param code2 Second airport code
 * @returns boolean indicating if airports are in same country
 */
export const isInSameCountry = (code1: string, code2: string): boolean => {
  const airport1 = findAirportByCode(code1);
  const airport2 = findAirportByCode(code2);
  
  if (!airport1 || !airport2) return false;
  
  return airport1.countryCode === airport2.countryCode;
};

/**
 * Check if airport is domestic (Vietnam)
 * @param airportCode IATA airport code
 * @returns boolean indicating if airport is in Vietnam
 */
export const isDomesticAirport = (airportCode: string): boolean => {
  const airport = findAirportByCode(airportCode);
  return airport?.countryCode === 'VN';
};

/**
 * Get all airports for a specific country
 * @param countryCode Country code (e.g., 'VN', 'TH', 'SG')
 * @returns Array of airports in the country
 */
export const getAirportsByCountry = (countryCode: string): GeoCodeItem[] => {
  const results: GeoCodeItem[] = [];
  const vietnameseData = geocodeData[0];
  
  for (const category of vietnameseData.datas) {
    // Search in main category
    if (category.dataGeoCode && category.dataGeoCode.length > 0) {
      const matches = category.dataGeoCode.filter(
        airport => airport.countryCode === countryCode
      );
      results.push(...matches);
    }
    
    // Search in subcategories
    if (category.subData && category.subData.length > 0) {
      for (const subCategory of category.subData) {
        if (subCategory.dataGeoCode && subCategory.dataGeoCode.length > 0) {
          const matches = subCategory.dataGeoCode.filter(
            airport => airport.countryCode === countryCode
          );
          results.push(...matches);
        }
      }
    }
  }
  
  return results;
};

/**
 * Format connection airports display
 * @param airportCodes Array of connection airport codes
 * @param format Display format for each airport
 * @returns Formatted connection string
 */
export const formatConnectionAirports = (
  airportCodes: string[],
  format: 'city' | 'cityCode' | 'codeCity' | 'full' = 'city'
): string => {
  if (!airportCodes.length) return '';
  
  const formatted = airportCodes.map(code => formatAirportDisplay(code, format));
  return formatted.join(', ');
};

/**
 * Get popular Vietnamese airports
 * @returns Array of popular Vietnamese airports
 */
export const getPopularVietnameseAirports = (): GeoCodeItem[] => {
  const vnAirports = getAirportsByCountry('VN');
  return vnAirports.filter(airport => airport.fontWeight === true);
};
