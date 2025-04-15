// Custom types for the Flight Booking Modal

// Type for baggage options
export interface BaggageOption {
    airline: string;
    leg: number;
    route: string;
    code: string;
    currency: string;
    name: string;
    price: number;
    value: string;
}

// Type for contact information
export interface ContactInfo {
    gender: boolean; // true for male, false for female
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    address: string;
    description: string;
}

// Type for passenger information in booking
export interface BookingPassenger {
    index: number;
    firstName: string;
    lastName: string;
    gender: boolean; // true for male, false for female
    type: 'ADT' | 'CHD' | 'INF'; // Adult, Child, Infant
    birthday: string; // Format: DDMMYYYY
    baggageOptions: Record<number, BaggageOption | null>; // Key is leg index
}

// Define payment method type
export type PaymentMethodType = 'bank_transfer' | 'office_payment';

// Add payment info to booking submission
export interface BookingSubmission {
    IsBilling: boolean;
    Booking: {
        ProductKey: string;
        LanguageCode: string;
        FlightType: string;
        ListFlight: any[];
        ListFareData: {
            Session: string;
            FareDataId: number;
            ListFlight: {
                FlightValue: string;
                Leg: number;
            }[];
        }[];
        ListPassenger: {
            Index: number;
            FirstName: string;
            LastName: string;
            Gender: string;
            Type: string;
            Birthday: string;
            ListBaggage: BaggageOption[];
        }[];
        Contact: ContactInfo & {
            LastName: string;
        };
        Remark: string;
        PaymentMethod: string;
        PaymentCode: string;
        PaymentGatewayCode: string;
    };
    Invoice: Record<string, unknown>;
}
