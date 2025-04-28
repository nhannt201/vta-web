import { BookingSubmission } from '@/types/bookingTypes';

export interface BookingResponse {
  Code: string;
  StatusCode: number;
  StatusDes: string | null;
  BookingId: number;
  OrderCode: string | null;
  ListBooking: object[]; // Có thể thay thế bằng kiểu dữ liệu cụ thể như Booking[]
  Status: boolean;
  ErrorCode: string;
  ErrorValue: string;
  ErrorField: string;
  Message: string;
  Language: string;
}

export interface BookingConfirmationResponse {
  Data: {
    Code: string;
    MessageAgent: string;
    Flights: {
      Index: number;
      Airline: string;
      StartPoint: string;
      EndPoint: string;
      StartDate: string | null;
      StartTime: string | null;
      EndDate: string | null;
      EndTime: string | null;
      Code: string; // Airline reservation code
      StopNum: number;
      Duration: string | null;
      ListSegment: Array<{
        Id: number;
        Airline: string;
        StartPoint: string;
        EndPoint: string;
        StartTime: string;
        StartDate: string;
        EndTime: string;
        EndDate: string;
        FlightNumber: string;
        Duration: string;
        Class: string;
        Plane: string;
        HandBaggage: string;
      }>;
    }[];
    Contact: {
      Name: string;
      Gender: boolean;
      Area: string;
      Phone: string;
      Email: string;
      Address: string | null;
      PaymentMethod: string;
      Requiter: string;
    };
    Passengers: Array<{
      Id: number;
      No: number;
      Type: string | null;
      Sex: boolean;
      FirstName: string;
      LastName: string;
      Birthday: string;
      PassportNumber?: string | null;
      PassportExpirationDate?: string | null;
      Nationality?: string | null;
      Fare?: number;
      ServiceFee?: number;
      TotalFee: number;
      FareFormat?: string;
      ServiceFeeFormat?: string;
      TotalFeeFormat: string;
    }>;
    Baggages: Array<{
      PassengerId: number;
      StartPoint: string;
      EndPoint: string;
      FullName: string;
      Service: string;
      Fee: number;
      FeeFormat: string;
    }>;
    TotalPassengers: string;
    TotalBaggage: string;
    CouponAmount?: string;
    TotalMoney: string;
    Currency: string;
    ExpirationDate: string;
    PaymentFee?: string | null;
    PaymentMethod: string;
    PaymentCode?: string;
    PaymentGatewayCode?: string;
    PaymentStatus?: number;
    Payment?: unknown | null;
    ListAirline: Array<{
      Code: string;
      Name: string;
      Logo: string;
      Description?: string | null;
      AirlineType?: string;
    }>;
    ListAircraft?: Array<{
      IATA: string;
      Manufacturer: string;
      Model: string;
    }>;
    ListGeoCode?: Array<{
      AirportCode: string;
      AirportName: string;
      CityCode: string;
      CityName: string;
      CountryCode: string;
      CountryName: string;
    }>;
    Status: boolean;
    ErrorCode: string;
    ErrorValue: string;
    ErrorField?: string;
    Message?: string | null;
    Language?: string;
  };
  StatusCode: number;
  StatusDes: string;
}

/**
 * Submits a booking to the backend API
 * @param bookingData The booking submission data
 * @returns The response from the booking API
 */
export async function submitBooking(
  bookingData: BookingSubmission,
): Promise<BookingResponse> {
  try {
    // Đảm bảo rằng mỗi hành khách đều có danh sách hành lý (ngay cả khi trống)
    if (bookingData.Booking.ListPassenger) {
      bookingData.Booking.ListPassenger = bookingData.Booking.ListPassenger.map(
        passenger => {
          // Nếu hành khách chưa có ListBaggage hoặc ListBaggage không phải là mảng
          if (!passenger.ListBaggage || !Array.isArray(passenger.ListBaggage)) {
            passenger.ListBaggage = [];
          }
          return passenger;
        },
      );
    }

    // Đảm bảo rằng ListFareData và ListFlight đúng định dạng cho cả chuyến đi và chuyến về
    if (
      bookingData.Booking.ListFareData &&
      Array.isArray(bookingData.Booking.ListFareData)
    ) {
      // Kiểm tra nếu là vé khứ hồi (2 chuyến bay)
      const isRoundTrip = bookingData.Booking.ListFareData.length === 2;

      if (isRoundTrip) {
        // Đảm bảo Leg được đánh số đúng: 0 cho chuyến đi, 1 cho chuyến về
        bookingData.Booking.ListFareData.forEach((fareData, index) => {
          if (fareData.ListFlight && Array.isArray(fareData.ListFlight)) {
            fareData.ListFlight.forEach(flight => {
              flight.Leg = index; // 0 cho chuyến đi, 1 cho chuyến về
            });
          }
        });
      }
    }

    const response = await fetch('https://plugin.datacom.vn/flightbooking', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        Origin: 'https://vietnam-tickets.web4s.com.vn',
        Referer: 'https://vietnam-tickets.web4s.com.vn/',
      },
      body: JSON.stringify(bookingData),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data: BookingResponse = await response.json();

    // Check if booking was successful
    if (data.StatusCode !== 200) {
      throw new Error(`Booking failed: ${data.StatusDes}`);
    }

    return data;
  } catch (error) {
    console.error('Error submitting booking:', error);
    throw error;
  }
}

/**
 * Gets booking confirmation details using the booking code
 * @param bookingCode The booking code to confirm
 * @returns Detailed booking confirmation data
 */
export async function getBookingConfirmation(
  bookingCode: string,
): Promise<BookingConfirmationResponse> {
  try {
    const response = await fetch('https://plugin.datacom.vn/bookingconfirm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        Origin: 'https://vietnam-tickets.web4s.com.vn',
        Referer: 'https://vietnam-tickets.web4s.com.vn/',
      },
      body: JSON.stringify({
        ProductKey: 'nuyewgk1l2gybkl',
        LanguageCode: 'vi',
        Code: bookingCode,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data: BookingConfirmationResponse = await response.json();

    // Check if booking confirmation was successful
    if (data.StatusCode !== 200 || !data.Data.Status) {
      throw new Error(
        `Booking confirmation failed: ${data.StatusDes || data.Data.ErrorValue}`,
      );
    }

    return data;
  } catch (error) {
    console.error('Error getting booking confirmation:', error);
    throw error;
  }
}

/**
 * Determines if booking confirmation data contains round trip flights
 * @param data The booking confirmation response data
 * @returns true if it contains round trip flights, false otherwise
 */
export function isRoundTripBooking(data: BookingConfirmationResponse): boolean {
  return (
    data.Data.Flights &&
    Array.isArray(data.Data.Flights) &&
    data.Data.Flights.length > 1
  );
}

/**
 * Gets booking details by booking code
 * @param bookingCode The booking code to look up
 * @returns Booking details
 */
export async function getBookingDetails(
  bookingCode: string,
): Promise<BookingConfirmationResponse | BookingResponse> {
  try {
    const response = await fetch(
      `https://plugin.datacom.vn/flightbookingdetail?code=${bookingCode}`,
      {
        method: 'GET',
        headers: {
          Accept: '*/*',
          Origin: 'https://vietnam-tickets.web4s.com.vn',
          Referer: 'https://vietnam-tickets.web4s.com.vn/',
        },
      },
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting booking details:', error);
    throw error;
  }
}
