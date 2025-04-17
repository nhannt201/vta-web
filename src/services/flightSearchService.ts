import axios from 'axios';
import { DATACOM_CONFIG, FlightInfo } from '../config/datacom';
import { FlightSearchResponse } from '@/types/flight';
import { formatDateForApi } from '@/utils/dateUtils';
import { DEFAULT_RESPONSE, extractEncryptionVariables, generateToken, mergeFlightResponses } from '@/utils/datacomUltils';

/**
 * Initialize Datacom API
 * Creates a token to authenticate API calls
 */
async function initializeApi(listGeoCode: string[] = ["SGN", "HAN"]): Promise<{ token: string, key: string, listAirline: string[] }> {
  try {
    // Call onload API to get OnloadJs
    const onloadResponse = await axios.post(`${DATACOM_CONFIG.baseUrl}/onload`, {
      Page: "result",
      ProductKey: DATACOM_CONFIG.productKey,
      LanguageCode: "vi",
      ListGeoCode: listGeoCode,
      Code: "",
      Domain: DATACOM_CONFIG.domain,
      isAgent: false
    }, { headers: DATACOM_CONFIG.headers });
    
    // Extract values from OnloadJs
    const {OnloadJs: onloadJs, ListAirline: listAirline = [ "VN",
      "VJ",
      "QH",
      "VU"]} = onloadResponse.data || {};
    
    // Extract encryption variables
    const { sourceVar, keyVar } = extractEncryptionVariables(onloadJs);
    
    // Create token and key
    const token = generateToken(sourceVar, keyVar);
    
    return { token, key: keyVar, listAirline: listAirline };
  } catch (error) {
    console.error('Error initializing API:', error);
    throw error;
  }
}

/**
 * Search for flights based on search criteria
 * This function handles both domestic and international flights
 * 
 * @param origin Origin airport code
 * @param destination Destination airport code
 * @param departDate Departure date
 * @param returnDate Return date (optional, for round trips)
 * @param adults Number of adults
 * @param children Number of children
 * @param infants Number of infants
 * @param airline Specific airline code to filter by
 * @returns Flight search response with both domestic and international flight data
 */
export async function searchFlights(
  origin: string,
  destination: string,
  departDate: Date,
  returnDate?: Date,
  adults: number = 1,
  children: number = 0,
  infants: number = 0,
  airline: string = "",
  token: string = "",
  key: string = ""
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
        Airline: (airline)
      }
    ];
    
    // Add return flight if it's a round trip
    if (returnDate) {
      listFlight.push({
        StartPoint: destination,
        EndPoint: origin,
        DepartDate: formatDateForApi(returnDate),
        Airline: (airline)
      });
    }
    
    // Call flightsearch API
    const flightSearchResponse = await axios.post(`${DATACOM_CONFIG.baseUrl}/flightsearch`, {
      ProductKey: DATACOM_CONFIG.productKey,
      Adt: adults,
      Chd: children,
      Inf: infants,
      ViewMode: false,
      ListFlight: listFlight,
      Token: token,
      Key: key
    }, { 
      headers: {
        ...DATACOM_CONFIG.headers,
        'Content-Type': 'application/json; charset=UTF-8'
      } 
    });
    
    return flightSearchResponse.data;  } catch (error) {
    console.error('Error searching flights:', error);
    
    // Return empty response structure instead of mock data
    return DEFAULT_RESPONSE
  }
}

/**
 * Tìm kiếm chuyến bay với nhiều hãng hàng không
 * Gọi API riêng cho từng hãng bay và kết hợp kết quả
 */
export async function searchFlightsMultiAirline(
  origin: string,
  destination: string,
  departDate: Date,
  returnDate?: Date,
  adults: number = 1,
  children: number = 0,
  infants: number = 0
): Promise<FlightSearchResponse> {
  try {
    // Khởi tạo API và lấy token, key
    const { token, key, listAirline } = await initializeApi([origin, destination]);
    
    // Gọi API riêng cho từng hãng bay và đợi tất cả hoàn thành
    const responses = await Promise.all(
      listAirline.map(airline => 
        searchFlights(
          origin,
          destination,
          departDate,
          returnDate,
          adults,
          children,
          infants,
          airline,
          token,
          key
        )
      )
    );
    
    // Kết hợp kết quả từ tất cả các lời gọi API
    return mergeFlightResponses(responses, origin, destination);
  } catch (error) {
    console.error('Lỗi khi tìm kiếm chuyến bay với nhiều hãng hàng không:', error);
    return DEFAULT_RESPONSE;
  }
}
