import { FlightContent } from '@/types/flight';
import { BaggageOption } from '@/components/templates/FlightSearchTemplate/FlightBookingModal/types';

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
  ListBaggage: {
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
  }[] | null;
  StatusCode: number;
  StatusDes: string;
}

/**
 * Fetches baggage options for a specific flight
 * @param flight The flight content object containing flight details
 * @returns List of baggage options for the flight
 */
export async function fetchBaggageOptions(flight: FlightContent): Promise<BaggageOption[]> {
  try {
    const requestData: FlightBaggageRequest = {
      ProductKey: "nuyewgk1l2gybkl",
      FlightType: "domestic", // This could be determined from flight data in a real app
      ListFareData: [
        {
          Session: flight.Session,
          FareDataId: 0,
          ListFlight: [
            {
              FlightValue: flight.FlightValue
            }
          ]
        }
      ]
    };

    const response = await fetch('https://plugin.datacom.vn/flightbaggage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': '*/*',
        'Origin': 'https://vietnam-tickets.web4s.com.vn',
        'Referer': 'https://vietnam-tickets.web4s.com.vn/'
      },
      body: JSON.stringify(requestData)
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data: BaggageResponse = await response.json();

    // Handle case where ListBaggage is null (no baggage options available)
    // This can happen with status code 201 or when the API doesn't have baggage data
    if (!data.ListBaggage) {
      console.log(`No baggage options available. Status: ${data.StatusCode}, Message: ${data.StatusDes}`);
      return [];
    }

    // Convert API response to BaggageOption format
    return data.ListBaggage.map(baggage => ({
      airline: baggage.Airline,
      leg: baggage.Leg,
      route: baggage.Route,
      code: baggage.Code,
      currency: baggage.Currency,
      name: baggage.Name,
      price: baggage.Price,
      value: baggage.Value
    }));

  } catch (error) {
    console.error('Error fetching baggage options:', error);
    return [];
  }
}
