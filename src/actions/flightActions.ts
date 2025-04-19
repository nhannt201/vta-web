'use server';

import { fetchFlightPricesForRange } from '@/services/flightPriceService';
import { searchFlightsMultiAirline } from '@/services/flightSearchService';
import { FlightSearchResponse } from '@/types/flight';

/**
 * Server action to fetch flight data
 */
export async function getFlightData(
    origin: string,
    destination: string,
    departDate: Date,
    returnDate: Date | undefined,
    adults: number,
    children: number,
    infants: number,
): Promise<FlightSearchResponse> {
    console.log('Server Action: Fetching flight data');
    return searchFlightsMultiAirline(
        origin,
        destination,
        departDate,
        returnDate,
        adults,
        children,
        infants,
    );
}

/**
 * Server action to fetch flight price data
 */
export async function getFlightPricesData(
    origin: string,
    destination: string,
    departDate: Date,
    returnDate?: Date
) {
    console.log('Server Action: Fetching flight price data');
    
    // Import the necessary utilities from flightPricingUtils
    // Use dynamic import to keep the server action lightweight
    const { calculateDateRangeParams, formatFlightPrices } = await import('@/utils/flightPricingUtils');
    
    try {
        // Calculate date range parameters for departure
        const { baseDate: baseDepartDate, daysToFetch: departDaysToFetch } = 
            calculateDateRangeParams(departDate);

        // Fetch prices for departure flights
        const departPrices = await fetchFlightPricesForRange(
            origin,
            destination,
            baseDepartDate,
            departDaysToFetch
        );

        // Format departure prices
        const departPricesFormatted = formatFlightPrices(departPrices, false);
        
        // If return date is provided, fetch return flight prices
        let returnPricesFormatted: ReturnType<typeof formatFlightPrices> = [];
        if (returnDate) {
            // Calculate date range parameters for return
            const { baseDate: baseReturnDate, daysToFetch: returnDaysToFetch } = 
                calculateDateRangeParams(returnDate);
                
            // Fetch prices for return flights (swap origin/destination)
            const returnPrices = await fetchFlightPricesForRange(
                destination,
                origin,
                baseReturnDate,
                returnDaysToFetch
            );
            
            // Format return prices
            returnPricesFormatted = formatFlightPrices(returnPrices, true);
        }

        // Return combined price data
        return [...departPricesFormatted, ...returnPricesFormatted];
    } catch (error) {
        console.error("Error fetching flight prices:", error);
        // Return empty array if there's an error
        return [];
    }
}
