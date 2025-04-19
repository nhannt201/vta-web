import { BookingPassenger, BookingSubmission, ContactInfo } from './types';
import { getFlightPoints, getListFlight, updateBaggageForRoundTrip } from './utils';
import { isInternationalFlight } from '../utils/flightUtils';
import { Flight, FlightContent } from '@/types/flight';

/**
 * Prepares the booking submission data
 */
export const prepareBookingSubmission = ({
  flightType,
  departFlight,
  returnFlight,
  passengers,
  contactInfo,
  paymentMethod,
  selectedDepartFlightItem,
  selectedReturnFlightItem
}: {
  flightType: string;
  departFlight: FlightContent;
  returnFlight: FlightContent | null;
  passengers: BookingPassenger[];
  contactInfo: ContactInfo;
  paymentMethod: string;
  selectedDepartFlightItem: Flight;
  selectedReturnFlightItem: Flight;
}): BookingSubmission => {
  // Check flight types
  const isDepartInter = isInternationalFlight(departFlight);
  const isReturnInter = returnFlight ? isInternationalFlight(returnFlight) : false;

  // Transform passengers data based on flight type
  const transformedPassengers = passengers.map(passenger => {
    // Convert gender to string format as required by API
    const genderStr = passenger.Gender === true ? "true" : "false";

    // Clone passenger to avoid modifying the original
    const passengerCopy = { ...passenger, Gender: genderStr };
    
    if (flightType === 'domestic' || (!isDepartInter && !isReturnInter)) {
      // For domestic flights, remove passport-related fields
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { PassportNumber, Nationality, IssueCountry, PassportExpiry, ...domesticPassenger } = passengerCopy;
      return domesticPassenger;
    }
    // For international flights, keep all fields
    return passengerCopy;
  });

  const bookingSubmission: BookingSubmission = {
    IsBilling: false,
    Booking: {
      ProductKey: "nuyewgk1l2gybkl", // Should come from configuration
      LanguageCode: "vi",
      FlightType: flightType,
      ListFlight: [],
      ListFareData: [],
      ListPassenger: transformedPassengers,
      Contact: contactInfo,
      Remark: contactInfo.Description || '',
      PaymentMethod: paymentMethod === 'bank_transfer' ? "Chuyển khoản ngân hàng" : "Thanh toán tại văn phòng",
      PaymentCode: "",
      PaymentGatewayCode: ""
    },
    Invoice: {}
  };

  // Handle flight fare data differently based on flight type
  if (isDepartInter && returnFlight && isReturnInter) {
    // For international round-trip, combine both legs into a single ListFareData entry
    const departFlightData = getListFlight({ 
      flight: departFlight, 
      isReturn: false,
      selectedDepartFlightItem,
      selectedReturnFlightItem 
    })[0];
    
    const returnFlightData = getListFlight({ 
      flight: returnFlight, 
      isReturn: true,
      selectedDepartFlightItem,
      selectedReturnFlightItem 
    })[0];

    // Make sure we have valid flight values
    if (departFlightData && returnFlightData) {
      bookingSubmission.Booking.ListFareData.push({
        Session: departFlight.Session,
        FareDataId: departFlight.FareDataId || 0,
        AutoIssue: false,
        ListFlight: [
          departFlightData,
          returnFlightData
        ]
      });
    }
  } else {
    // For domestic flights or one-way international flights
    if (isDepartInter) {
      // One-way international flight
      bookingSubmission.Booking.ListFareData.push({
        Session: departFlight.Session,
        FareDataId: departFlight.FareDataId || 0,
        AutoIssue: false,
        ListFlight: getListFlight({ 
          flight: departFlight, 
          isReturn: false,
          selectedDepartFlightItem,
          selectedReturnFlightItem 
        })
      });
    } else {
      // Domestic flights
      bookingSubmission.Booking.ListFareData.push({
        Session: departFlight.Session,
        FareDataId: departFlight.FareDataId || 0,
        ListFlight: getListFlight({ 
          flight: departFlight, 
          isReturn: false,
          selectedDepartFlightItem,
          selectedReturnFlightItem 
        })
      });

      // Add return flight separately if it's domestic
      if (returnFlight && !isReturnInter) {
        bookingSubmission.Booking.ListFareData.push({
          Session: returnFlight.Session,
          FareDataId: returnFlight.FareDataId || 0,
          ListFlight: getListFlight({ 
            flight: returnFlight, 
            isReturn: true,
            selectedDepartFlightItem,
            selectedReturnFlightItem 
          })
        });
      }
    }

    // Get StartPoint and EndPoint for both flights
    const departPoints = getFlightPoints(departFlight);
    const returnPoints = getFlightPoints(returnFlight);

    // Ensure all passengers have baggage options for both legs if this is a round-trip
    bookingSubmission.Booking.ListPassenger = updateBaggageForRoundTrip(
      bookingSubmission.Booking.ListPassenger,
      departPoints,
      returnPoints
    );
  }

  return bookingSubmission;
};
