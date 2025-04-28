import {
  FlightContent,
  DomesticFlightContent,
  InternationalFlightContent,
} from '@/types/flight';
import { BaggageOption } from '@/types/bookingTypes';

interface FlightBaggageRequest {
  ProductKey: string;
  FlightType: string;
  ListFareData: {
    Session: string;
    FareDataId: number;
    ListFlight: {
      FlightValue: string;
    }[];
  }[];
}

interface BaggageResponse {
  ListBaggage:
    | {
        Session: string | null;
        Airline: string;
        Value: string;
        Code: string;
        Name: string;
        Price: number;
        Currency: string;
        StartPoint: string;
        EndPoint: string;
        Route: string;
        Leg: number;
        StatusCode: string | null;
        Confirmed: boolean;
      }[]
    | null;
  StatusCode: number;
  StatusDes: string;
}

/**
 * Fetches baggage options for a specific flight
 * This is a service function called by the server action
 * @param flight The flight content object containing flight details
 * @returns List of baggage options for the flight
 */
export async function fetchBaggageOptions(
  flight: FlightContent,
): Promise<BaggageOption[]> {
  try {
    // Check if flight is international based on the structure
    const isInternational =
      'ListFlight' in flight &&
      Array.isArray(flight.ListFlight) &&
      flight.ListFlight.length > 0;
    const flightType = isInternational ? 'international' : 'domestic';

    // Create request data with proper FareDataId based on flight type    // Get the appropriate FlightValue based on flight type
    let flightValue: string;

    if (isInternational) {
      // For international flights, extract FlightValue from the first flight in ListFlight
      const internationalFlight = flight as InternationalFlightContent;
      flightValue = internationalFlight.ListFlight[0]?.FlightValue || '';
    } else {
      // For domestic flights, FlightValue is directly available
      const domesticFlight = flight as DomesticFlightContent;
      flightValue = domesticFlight.FlightValue;
    }

    const requestData: FlightBaggageRequest = {
      ProductKey: 'nuyewgk1l2gybkl',
      FlightType: flightType,
      ListFareData: [
        {
          Session: flight.Session,
          // Use the correct FareDataId from flight object if available
          FareDataId: 'FareDataId' in flight ? flight.FareDataId || 0 : 0,
          ListFlight: [
            {
              FlightValue: flightValue,
            },
          ],
        },
      ],
    };

    const response = await fetch('https://plugin.datacom.vn/flightbaggage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        Origin: 'https://vietnam-tickets.web4s.com.vn',
        Referer: 'https://vietnam-tickets.web4s.com.vn/',
      },
      body: JSON.stringify(requestData),
      // Next.js fetch configuration
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data: BaggageResponse = await response.json();

    // Handle case where ListBaggage is null (no baggage options available)
    if (!data.ListBaggage) {
      console.log(
        `No baggage options available. Status: ${data.StatusCode}, Message: ${data.StatusDes}`,
      );
      return [];
    }

    // Return the baggage options
    return data.ListBaggage;
  } catch (error) {
    console.error('Error fetching baggage options:', error);
    return [];
  }
}
