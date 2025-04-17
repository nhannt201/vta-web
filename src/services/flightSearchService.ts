import axios from 'axios';
import { DATACOM_CONFIG, FlightInfo } from '../config/datacom';
import { FlightSearchResponse } from '@/types/flight';
import { formatDateForApi } from '@/utils/dateUtils';
import { DEFAULT_RESPONSE, extractEncryptionVariables, generateToken, mergeFlightResponses } from '@/utils/datacomUltils';
import { FlightInfoWithDays } from '@/types/flightDay';
import { createInternationalFlightInfo } from '@/utils/flightDayUtils';

/**
 * Initialize Datacom API
 * Creates a token to authenticate API calls
 */
async function initializeApi(listGeoCode: string[] = ["SGN", "HAN"]): Promise<{ 
  token: string, 
  key: string, 
  listAirline: string[], 
  flightType: string 
}> {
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
    
    // Extract values from OnloadJs including FlightType
    const {
      OnloadJs: onloadJs,
      ListAirline: listAirline = ["VN", "VJ", "QH", "VU"],
      FlightType: flightType = "domestic" // Mặc định là nội địa nếu không có
    } = onloadResponse.data || {};
    
    // Extract encryption variables
    const { sourceVar, keyVar } = extractEncryptionVariables(onloadJs);
    
    // Create token and key
    const token = generateToken(sourceVar, keyVar);
    
    return { 
      token, 
      key: keyVar, 
      listAirline, 
      flightType 
    };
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
  key: string = "",
  flightType: string = ""
): Promise<FlightSearchResponse> {  try {
    // Create list of airport codes
      let isInternationalFlight;
    
    // If flightType parameter is explicitly passed, use it
    if (flightType) {
      isInternationalFlight = flightType === "international";
    } else {
      // Fallback: Determine if this is an international flight based on airport codes
      isInternationalFlight = origin.substring(0, 2) !== destination.substring(0, 2);
    }
    
    // Use different flight info creation method based on flight type
    let listFlight;
    
    if (isInternationalFlight) {
      // For international flights, use the detailed format with ListDays
      listFlight = createInternationalFlightInfo(
        origin, 
        destination, 
        departDate, 
        returnDate, 
        airline
      );
    } else {
      // For domestic flights, use the simpler format
      listFlight = [
        {
          Leg: 0,
          StartPoint: origin,
          EndPoint: destination,
          DepartDate: formatDateForApi(departDate),
          Airline: (airline)
        }
      ];
      
      // Add return flight if it's a round trip
      if (returnDate) {
        listFlight.push({
          Leg: 1,
          StartPoint: destination,
          EndPoint: origin,
          DepartDate: formatDateForApi(returnDate),
          Airline: (airline)
        });
      }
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
 * Tìm kiếm chuyến bay với nhiều hãng hàng không hoặc chuyến bay quốc tế
 * Đối với chuyến bay nội địa: gọi API riêng cho từng hãng bay và kết hợp kết quả
 * Đối với chuyến bay quốc tế: chỉ gọi API một lần duy nhất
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
    // Tạo danh sách mã sân bay - nếu là chuyến khứ hồi thì truyền cả sân bay đi và về
    const listGeoCode = returnDate 
      ? [origin, destination, destination, origin] // Khứ hồi: thêm cả chiều về
      : [origin, destination]; // Một chiều
      
    // Khởi tạo API và lấy token, key và flightType
    const { token, key, listAirline, flightType } = await initializeApi(listGeoCode);
    
    // Xác định xem đây là chuyến bay quốc tế hay nội địa
    const isInternationalFlight = flightType === "international";
    
    let responses: FlightSearchResponse[];
    
    if (isInternationalFlight) {
      // Đối với chuyến bay quốc tế: chỉ gọi API một lần duy nhất với airline = ""
      return searchFlights(
        origin,
        destination,
        departDate,
        returnDate,
        adults,
        children,
        infants,
        "", // Không chỉ định hãng hàng không cụ thể
        token,
        key,
        flightType
      );
    
    } else {
      // Đối với chuyến bay nội địa: gọi API riêng cho từng hãng bay
      responses = await Promise.all(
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
            key,
            flightType
          )
        )
      );
    }
    
    // Kết hợp kết quả từ tất cả các lời gọi API
    return mergeFlightResponses(responses, origin, destination);

  } catch (error) {
    console.error('Lỗi khi tìm kiếm chuyến bay với nhiều hãng hàng không:', error);
    return DEFAULT_RESPONSE;
  }
}
