// Define types for the data structure
export interface GeoCodeItem {
  code: string;
  cityName: string;
  countryName: string;
  countryCode: string;
  fontWeight?: boolean;
}

export interface GeoCodeSubData {
  title: string;
  dataGeoCode: GeoCodeItem[];
}

export interface GeoCodeData {
  title: string;
  subData: GeoCodeSubData[];
  dataGeoCode: GeoCodeItem[];
}

export interface GeoCodeLanguage {
  key: string;
  description: string;
  datas: GeoCodeData[];
}

// Import the data from the JSON file
import geocodeDataJson from './geocode.json';

// Type assertion to ensure the imported JSON has the correct type
export const geocodeData: GeoCodeLanguage[] = geocodeDataJson as GeoCodeLanguage[];
  