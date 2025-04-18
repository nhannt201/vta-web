// Custom types for the Flight Booking Modal

// Type for baggage options
export interface BaggageOption {
    Airline: string;
    Leg: number;
    Route: string;
    Code: string;
    Currency: string;
    Name: string;
    Price: number;
    Value: string;
}

// Type for contact information
export interface ContactInfo {
    Gender: boolean; // true for male, false for female
    FirstName: string;
    LastName: string;
    Phone: string;
    Email: string;
    Address: string;
    Description: string;
}

// Type for passenger information in booking
export interface BookingPassenger {
    Index: number;
    FirstName: string;
    LastName: string;
    Gender: boolean; // true for male, false for female (will be converted to "true"/"false" string for API)
    Type: 'ADT' | 'CHD' | 'INF'; // Adult, Child, Infant
    Birthday: string; // Format: DDMMYYYY
    PassportNumber?: string;
    Nationality?: string;
    IssueCountry?: string;
    PassportExpiry?: string;
    ListBaggage: BaggageOption[];
}

// Define payment method type
export type PaymentMethodType = 'bank_transfer' | 'office_payment';

// Type for flight data in booking submission
export interface BookingFlightData {
    FlightValue: string;
    Leg: number;
}

// Type for fare data in booking submission
export interface BookingFareData {
    Session: string;
    FareDataId: number;
    AutoIssue?: boolean;
    ListFlight: BookingFlightData[];
}

// Update the interface to match the API example
export interface BookingSubmission {
    IsBilling: boolean;
    Booking: {
        ProductKey: string;
        LanguageCode: string;
        FlightType: string; // "domestic" or "international"
        ListFlight: BookingFlightData[]; // More specific type instead of any[]
        ListFareData: BookingFareData[];
        ListPassenger: {
            Index: number;
            FirstName: string;
            LastName: string;
            Gender: string | boolean; // "true" or "false" as string
            Type: string;
            Birthday: string;
            ListBaggage: BaggageOption[];
            PassportNumber?: string; // Added for international flights
            Nationality?: string; // Added for international flights
            IssueCountry?: string; // Added for international flights
            PassportExpiry?: string; // Added for international flights
        }[];
        Contact: ContactInfo;
        Remark: string;
        PaymentMethod: string;
        PaymentCode: string;
        PaymentGatewayCode?: string; // Make optional since it might not be needed in all cases
    };
    Invoice: Record<string, unknown>;
}
