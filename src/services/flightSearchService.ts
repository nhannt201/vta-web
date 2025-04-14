import axios from 'axios';
import { config, FlightSearchRequest, FlightInfo } from './config';
import { FlightSearchResponse } from '@/types/flight';
import { formatCurrency } from '@/utils/formatCurrency';
import { format } from 'date-fns';

/**
 * Flight search service for finding available flights
 * Consolidated from multiple services
 */

// Format date to DDMMYYYY format for API requests
export const formatDateForApi = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();
  return `${day}${month}${year}`;
};

/**
 * Function to generate token based on source and key values from API
 */
function generateToken(source: string, key: string): string {
  // Implement XOR encryption algorithm
  const xorEncrypt = (charCode: number, index: number, keyCode: number) => (charCode ^ keyCode) + index;
  
  // Encrypt each character of the source string with the key
  const encryptedBytes = source.split('').map((char, index) => {
    const charCode = char.charCodeAt(0);
    const keyCode = key.charCodeAt(index % key.length);
    return xorEncrypt(charCode, index, keyCode) % 256;
  });
  
  // Convert byte array to string
  const byteArrayToString = (byteArray: number[]) => String.fromCharCode(...byteArray);
  const encryptedString = byteArrayToString(encryptedBytes);
  
  // Base64 encode
  return Buffer.from(encryptedString).toString('base64');
}

/**
 * Extract encryption variables from OnloadJs
 */
function extractEncryptionVariables(onloadJs: string): { sourceVar: string; keyVar: string } {
  // Find DTC.Encrypt.complexEncryptJS declaration
  const encryptPattern = /DTC\.Encrypt\s*=\s*{[^}]*complexEncryptJS[^}]*}/;
  const encryptMatch = onloadJs.match(encryptPattern);
  
  if (!encryptMatch) {
    throw new Error("Encryption method not found in OnloadJs");
  }
  
  // Find two adjacent variable declarations
  const varPattern = /var\s+([a-zA-Z0-9]+)\s*=\s*['"]([^'"]+)['"]\s*;?\s*var\s+([a-zA-Z0-9]+)\s*=\s*['"]([^'"]+)['"]/;
  const varMatch = onloadJs.match(varPattern);
  
  if (!varMatch) {
    throw new Error("Required variables not found in OnloadJs");
  }
  
  // Get variable names and values
  const firstVarName = varMatch[1];
  const firstVarValue = varMatch[2];
  const secondVarName = varMatch[3];
  const secondVarValue = varMatch[4];
  
  // Find variable used in xorEncrypt and split map
  const keyVarPattern = new RegExp(`const\\s+keyCode\\s*=\\s*(${firstVarName}|${secondVarName})\\.charCodeAt`);
  const sourceVarPattern = new RegExp(`(${firstVarName}|${secondVarName})\\.split\\(\\'\\'\\'\\)\\.map`);
  
  const keyVarMatch = encryptMatch[0].match(keyVarPattern);
  const sourceVarMatch = encryptMatch[0].match(sourceVarPattern);
  
  // Determine which variable is the source and which is the key
  let keyVar, sourceVar;
  if (!keyVarMatch || !sourceVarMatch) {
    // Use second variable as key (common pattern)
    keyVar = secondVarValue;
    sourceVar = firstVarValue;
  } else {
    const keyVarName = keyVarMatch[1];
    const sourceVarName = sourceVarMatch[1];
    
    // Determine values based on variable names
    keyVar = keyVarName === firstVarName ? firstVarValue : secondVarValue;
    sourceVar = sourceVarName === firstVarName ? firstVarValue : secondVarValue;
  }
  
  return { sourceVar, keyVar };
}

/**
 * Initialize Datacom API
 * Creates a token to authenticate API calls
 */
async function initializeApi(listGeoCode: string[] = ["SGN", "HAN"]): Promise<{ token: string, key: string }> {
  try {
    // Call onload API to get OnloadJs
    const onloadResponse = await axios.post(`${config.datacom.baseUrl}/onload`, {
      Page: "result",
      ProductKey: config.datacom.productKey,
      LanguageCode: "vi",
      ListGeoCode: listGeoCode,
      Code: "",
      Domain: config.datacom.domain,
      isAgent: false
    }, { headers: config.datacom.headers });
    
    // Extract values from OnloadJs
    const onloadJs = onloadResponse.data.OnloadJs;
    
    // Extract encryption variables
    const { sourceVar, keyVar } = extractEncryptionVariables(onloadJs);
    
    // Create token and key
    const token = generateToken(sourceVar, keyVar);
    
    return { token, key: keyVar };
  } catch (error) {
    console.error('Error initializing API:', error);
    throw error;
  }
}

/**
 * Build airline filters string
 * If an airline code is provided, use it, otherwise use common Vietnam airlines
 */
function buildAirlineFilter(airline?: string): string {
  if (airline && airline.trim() !== '') {
    return airline;
  }
  return "VN,VJ,QH,VU"; // Common Vietnam airlines
}

/**
 * Search for flights based on search criteria
 * 
 * @param origin Origin airport code
 * @param destination Destination airport code
 * @param departDate Departure date
 * @param returnDate Return date (optional, for round trips)
 * @param adults Number of adults
 * @param children Number of children
 * @param infants Number of infants
 * @param airline Specific airline code to filter by
 * @returns Flight search response
 */
export async function searchFlights(
  origin: string,
  destination: string,
  departDate: Date,
  returnDate?: Date,
  adults: number = 1,
  children: number = 0,
  infants: number = 0,
  airline: string = ""
): Promise<FlightSearchResponse> {
  try {
    // Create list of airport codes
    const listGeoCode = Array.from(new Set([origin, destination]));
    
    // Prepare flight info
    const listFlight: FlightInfo[] = [
      {
        StartPoint: origin,
        EndPoint: destination,
        DepartDate: formatDateForApi(departDate),
        Airline: buildAirlineFilter(airline)
      }
    ];
    
    // Add return flight if it's a round trip
    if (returnDate) {
      listFlight.push({
        StartPoint: destination,
        EndPoint: origin,
        DepartDate: formatDateForApi(returnDate),
        Airline: buildAirlineFilter(airline)
      });
    }
    
    // Initialize the API and get token
    const { token, key } = await initializeApi(listGeoCode);
    
    // Call flightsearch API
    const flightSearchResponse = await axios.post(`${config.datacom.baseUrl}/flightsearch`, {
      ProductKey: config.datacom.productKey,
      Adt: adults,
      Chd: children,
      Inf: infants,
      ViewMode: false,
      ListFlight: listFlight,
      Token: token,
      Key: key
    }, { 
      headers: {
        ...config.datacom.headers,
        'Content-Type': 'application/json; charset=UTF-8'
      } 
    });
    
    return flightSearchResponse.data;  } catch (error) {
    console.error('Error searching flights:', error);
    
    // Return empty response structure instead of mock data
    return {
      FlightType: "",
      Currency: null,
      Adt: adults,
      Chd: children,
      Inf: infants,
      Session: null,
      MinDuration: 0,
      MinDurationFormat: "0p",
      MaxDuration: 0,
      MaxDurationFormat: "0p",
      MinPrice: 0,
      MinPriceFormat: "0",
      MaxPrice: 0,
      MaxPriceFormat: "0",
      StopNums: [],
      ListAirline: [],
      ListAircraft: [],
      ListGeoCode: [],
      DomesticDatas: [],
      InternationalDatas: [],
      StatusCode: 500,
      StatusDes: "Error fetching flight data"
    };
  }
}

/**
 * Search flights with multiple airline options
 * This function is helpful when you want to compare different airlines for the same route
 */
export async function searchFlightsMultiAirline(
  origin: string,
  destination: string,
  departDate: Date,
  airlines: string[] = [],
  adults: number = 1,
  children: number = 0,
  infants: number = 0
): Promise<FlightSearchResponse> {
  try {
    // Create list of airport codes
    const listGeoCode = Array.from(new Set([origin, destination]));
    
    // Create separate flight entries for each airline
    const listFlight: FlightInfo[] = airlines.length > 0 
      ? airlines.map(airline => ({
          StartPoint: origin,
          EndPoint: destination,
          DepartDate: formatDateForApi(departDate),
          Airline: airline
        }))
      : [{
          StartPoint: origin,
          EndPoint: destination,
          DepartDate: formatDateForApi(departDate),
          Airline: buildAirlineFilter()
        }];
    
    // Initialize the API and get token
    const { token, key } = await initializeApi(listGeoCode);
    
    // Call flightsearch API
    const flightSearchResponse = await axios.post(`${config.datacom.baseUrl}/flightsearch`, {
      ProductKey: config.datacom.productKey,
      Adt: adults,
      Chd: children,
      Inf: infants,
      ViewMode: false,
      ListFlight: listFlight,
      Token: token,
      Key: key
    }, { 
      headers: {
        ...config.datacom.headers,
        'Content-Type': 'application/json; charset=UTF-8'
      } 
    });
    
    return flightSearchResponse.data;
  } catch (error) {
    console.error('Error searching flights with multiple airlines:', error);
    
    // Return empty response structure instead of mock data
    return {
      FlightType: "",
      Currency: null,
      Adt: adults,
      Chd: children,
      Inf: infants,
      Session: null,
      MinDuration: 0,
      MinDurationFormat: "0p",
      MaxDuration: 0,
      MaxDurationFormat: "0p",
      MinPrice: 0,
      MinPriceFormat: "0",
      MaxPrice: 0,
      MaxPriceFormat: "0",
      StopNums: [],
      ListAirline: [],
      ListAircraft: [],
      ListGeoCode: [],
      DomesticDatas: [],
      InternationalDatas: [],
      StatusCode: 500,
      StatusDes: "Error searching flights with multiple airlines"
    };
  }
}

/**
 * Get recommended flights for a route
 */
export async function getRecommendedFlights(
  origin: string, 
  destination: string
): Promise<FlightSearchResponse> {
  try {
    return await searchFlights(
      origin,
      destination,
      new Date(),
      undefined,
      1,
      0,
      0
    );
  } catch (error) {
    console.error('Error getting recommended flights:', error);
    // Return empty data structure instead of mock data
    return {
      FlightType: "",
      Currency: null,
      Adt: 1,
      Chd: 0,
      Inf: 0,
      Session: null,
      MinDuration: 0,
      MinDurationFormat: "0p",
      MaxDuration: 0,
      MaxDurationFormat: "0p",
      MinPrice: 0,
      MinPriceFormat: "0",
      MaxPrice: 0,
      MaxPriceFormat: "0",
      StopNums: [],
      ListAirline: [],
      ListAircraft: [],
      ListGeoCode: [],
      DomesticDatas: [],
      InternationalDatas: [],
      StatusCode: 500,
      StatusDes: "Error fetching flight data"
    };
  }
}
