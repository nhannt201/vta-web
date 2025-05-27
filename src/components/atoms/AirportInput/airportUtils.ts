import { GeoCodeItem } from '@/data/geocode';
import { Airport } from './types';

// Calculate search score for each airport based on multiple criteria
export const calculateSearchScore = (
  airport: GeoCodeItem,
  searchTerms: string[],
): number => {
  if (!searchTerms.length) return 0;

  let score = 0;
  const cityNameLower = airport.cityName.toLowerCase();
  const codeLower = airport.code.toLowerCase();
  const countryNameLower = airport.countryName.toLowerCase();

  for (const term of searchTerms) {
    // Exact match with code gets highest score
    if (codeLower === term) {
      score += 100;
    }
    // Code starts with the term
    else if (codeLower.startsWith(term)) {
      score += 80;
    }
    // City name exact match
    else if (cityNameLower === term) {
      score += 90;
    }
    // City name starts with the term
    else if (cityNameLower.startsWith(term)) {
      score += 70;
    }
    // City name contains the term
    else if (cityNameLower.includes(term)) {
      score += 60;
    }
    // Country name matches or contains the term
    else if (countryNameLower === term || countryNameLower.includes(term)) {
      score += 40;
    }
  }

  // Bonus for featured/popular airports
  if (airport.fontWeight) {
    score += 20;
  }

  return score;
};

// Convert GeoCodeItem to Airport format
export const convertToAirport = (item: GeoCodeItem): Airport => {
  return {
    code: item.code,
    name: item.cityName,
    city: item.cityName,
    country: item.countryName,
    countryCode: item.countryCode,
  };
};

// Check if an airport is selected
export const isAirportSelected = (
  airport: GeoCodeItem,
  selectedAirport: Airport | null,
  value: string,
): boolean => {
  if (selectedAirport) {
    return selectedAirport.code === airport.code;
  }

  const code = airport.code;
  return value.includes(code);
};
