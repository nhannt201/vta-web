'use server';

import { FlightContent } from '@/types/flight';
import { BaggageOption } from '@/components/templates/FlightSearchTemplate/FlightBookingModal/types';
import { fetchBaggageOptions } from '@/services/baggageService';

/**
 * Server action to fetch baggage options for a specific flight
 * This wraps the service layer and provides a server action interface
 * @param flight The flight content object containing flight details
 * @returns List of baggage options for the flight
 */
export async function getBaggageOptions(flight: FlightContent): Promise<BaggageOption[]> {
  try {
    if (!flight.Session || !flight.FlightValue) {
      console.error('Missing required flight data for baggage options');
      return [];
    }
    
    // Call the service function to handle the API request
    return await fetchBaggageOptions(flight);
  } catch (error) {
    console.error('Error in baggage options server action:', error);
    return [];
  }
}
