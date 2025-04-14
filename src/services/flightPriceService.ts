import { formatCurrency } from '@/utils/formatCurrency';
import { format, addDays } from 'date-fns';

/**
 * Flight price service for fetching prices by date
 * Consolidated from multiple services
 */

// Response type for flight price API
export interface FlightPriceResponse {
  Date: string | null;
  Price: number;
  PriceFormat: string;
  PriceFull: number;
  PriceFullFormat: string;
  StatusCode: number;
  StatusDes: string;
}

// Format date to DDMMYYYY format for API requests
export const formatDateForApi = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();
  return `${day}${month}${year}`;
};

/**
 * Parse date from DDMMYYYY format to Date object
 */
export const parseDateFromApi = (dateString: string): Date => {
  if (!dateString) return new Date(); // Handle null or empty strings

  const day = parseInt(dateString.substring(0, 2));
  const month = parseInt(dateString.substring(2, 4)) - 1; // JS months are 0-based
  const year = parseInt(dateString.substring(4, 8));
  return new Date(year, month, day);
};

/**
 * Fetch flight prices for a specific date
 * @param origin Origin airport code
 * @param destination Destination airport code
 * @param date Departure date
 * @returns Flight price response
 */
export async function fetchFlightPrice(
  origin: string,
  destination: string,
  date: Date
): Promise<FlightPriceResponse> {
  try {
    const formattedDate = formatDateForApi(date);
    
    // Generate a random price for demo/mock purposes
    const generateMockPrice = () => {
      const basePrice = 1000000 + Math.floor(Math.random() * 2000000);
      return {
        Date: formattedDate,
        Price: basePrice,
        PriceFormat: formatCurrency(basePrice),
        PriceFull: basePrice * 1.1,
        PriceFullFormat: formatCurrency(basePrice * 1.1),
        StatusCode: 200,
        StatusDes: "Success (Mock Data)"
      };
    };
      try {
      const response = await fetch('https://plugin.datacom.vn/flightminprice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': '*/*',
          'Origin': 'https://vietnam-tickets.web4s.com.vn',
          'Referer': 'https://vietnam-tickets.web4s.com.vn/'
        },
        body: JSON.stringify({
          "ProductKey": "nuyewgk1l2gybkl",
          "FlightRequest": {
            "StartPoint": origin,
            "EndPoint": destination,
            "DepartDate": formattedDate
          }
        }),
        cache: 'no-store'
      });

      if (response.ok) {
        const data = await response.json();
        
        // API may return status code 201 for invalid dates with a null Date property
        if (data.StatusCode === 201 && data.Date === null) {
          console.warn(`Invalid date warning: ${data.StatusDes}`);
        }
        
        return data;
      }
      
      // If API fails, return empty data with 0 price (won't be displayed)
      console.warn(`API returned status: ${response.status}. Returning empty data.`);
      return {
        Date: null,
        Price: 0,
        PriceFormat: "",
        PriceFull: 0,
        PriceFullFormat: "",
        StatusCode: 500,
        StatusDes: `API Error: ${response.status}`
      };
      
    } catch (apiError) {
      console.warn("API call failed:", apiError);
      // Return empty data instead of mock data
      return {
        Date: null,
        Price: 0,
        PriceFormat: "",
        PriceFull: 0,
        PriceFullFormat: "",
        StatusCode: 500,
        StatusDes: "API call failed"
      };
    }
  } catch (error) {
    console.error('Error in fetchFlightPrice:', error);
    // Return default response for errors
    return {
      Date: formatDateForApi(date),
      Price: 1500000,
      PriceFormat: "1.500.000",
      PriceFull: 1650000,
      PriceFullFormat: "1.650.000",
      StatusCode: 200,
      StatusDes: "Success (Fallback)"
    };
  }
}

/**
 * Fetch flight prices for a range of dates
 * @param origin Origin airport code
 * @param destination Destination airport code
 * @param baseDate Starting date
 * @param days Number of days to fetch prices for (default: 7)
 * @returns Array of flight price responses
 */
export async function fetchFlightPricesForRange(
  origin: string,
  destination: string,
  baseDate: Date,
  days: number = 7
): Promise<FlightPriceResponse[]> {
  const pricePromises: Promise<FlightPriceResponse>[] = [];
  
  // Create a date range starting from the provided date
  for (let i = 0; i < days; i++) {
    const date = addDays(new Date(baseDate), i);
    pricePromises.push(fetchFlightPrice(origin, destination, date));
  }

  try {
    // Execute all requests in parallel
    return await Promise.all(pricePromises);
  } catch (error) {
    console.error('Error fetching flight prices for range:', error);
    return [];
  }
}

/**
 * Map flight price data to expected format for components
 * @param prices Array of flight price responses
 * @returns Formatted flight prices
 */
export function formatFlightPricesForDisplay(prices: FlightPriceResponse[]) {
  return prices.map(price => ({
    date: price.Date || '',
    price: price.Price,
    priceFormat: price.PriceFormat
  }));
}
