import {
  FlightContent,
  InternationalFlightContent,
  DomesticFlightContent,
  Flight,
} from '@/types/flight';
import { isInternationalFlight } from './baseFlightUtils';
import { BookingFlightData, BookingPassenger } from '@/types/bookingTypes';

/**
 * Gets the start and end points from a flight
 */
export const getFlightPoints = (
  flight: FlightContent | null,
): { startPoint: string; endPoint: string } => {
  if (!flight) {
    return { startPoint: '', endPoint: '' };
  }

  if (isInternationalFlight(flight)) {
    const flightInternational = flight as InternationalFlightContent;
    if (
      flightInternational.ListFlight &&
      flightInternational.ListFlight.length > 0
    ) {
      return {
        startPoint: flightInternational.ListFlight[0].StartPoint || '',
        endPoint: flightInternational.ListFlight[0].EndPoint || '',
      };
    }
    return { startPoint: '', endPoint: '' };
  } else {
    const flightDomestic = flight as DomesticFlightContent;
    return {
      startPoint: flightDomestic.StartPoint || '',
      endPoint: flightDomestic.EndPoint || '',
    };
  }
};

/**
 * Prepares flight data for booking submission
 */
export const getListFlight = ({
  flight,
  isReturn,
  selectedDepartFlightItem,
  selectedReturnFlightItem,
}: {
  flight: FlightContent;
  isReturn: boolean;
  selectedDepartFlightItem: Flight | null;
  selectedReturnFlightItem: Flight | null;
}): BookingFlightData[] => {
  if (isInternationalFlight(flight)) {
    const flightValue = isReturn
      ? selectedReturnFlightItem?.FlightValue
      : selectedDepartFlightItem?.FlightValue;

    if (!flightValue) {
      console.error(
        'Missing FlightValue for',
        isReturn ? 'return' : 'departure',
        'flight',
      );
      return [];
    }

    return [
      {
        FlightValue: flightValue,
        Leg: isReturn ? 1 : 0,
      },
    ];
  } else {
    const flightDomestic = flight as DomesticFlightContent;
    return [
      {
        FlightValue: flightDomestic.FlightValue,
        Leg: isReturn ? 1 : 0,
      },
    ];
  }
};

/**
 * Updates baggage options for a roundtrip journey
 */
export const updateBaggageForRoundTrip = (
  passengers: BookingPassenger[],
  departPoints: { startPoint: string; endPoint: string },
  returnPoints: { startPoint: string; endPoint: string },
) => {
  passengers.forEach(passenger => {
    const baggageForLeg0 = passenger.ListBaggage.find(b => b.Leg === 0);
    const baggageForLeg1 = passenger.ListBaggage.find(b => b.Leg === 1);

    // If passenger has baggage for one leg but not the other, add default baggage options
    if (baggageForLeg0 && !baggageForLeg1) {
      // Create a new baggage option for leg 1 based on leg 0, but update route
      const leg1Baggage = {
        ...baggageForLeg0,
        Leg: 1,
        Route: returnPoints.startPoint + returnPoints.endPoint,
      };
      passenger.ListBaggage.push(leg1Baggage);
    } else if (!baggageForLeg0 && baggageForLeg1) {
      // Create a new baggage option for leg 0 based on leg 1, but update route
      const leg0Baggage = {
        ...baggageForLeg1,
        Leg: 0,
        Route: departPoints.startPoint + departPoints.endPoint,
      };
      passenger.ListBaggage.push(leg0Baggage);
    }
  });

  return passengers;
};
