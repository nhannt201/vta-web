/**
 * Types for flight date options used in international flight searches
 */

// Type for a single day option in the ListDays array
export interface FlightDayOption {
  day: string;              // Format: "27-04-2025"
  dayddMMyyyy: string;      // Format: "27042025"
  dayyyyyMMdd: string;      // Format: "2025-04-27"
  dayOffWeek: string;       // Format: "Chủ nhật", "Thứ 2", etc.
  focus: boolean;          // True if this is the selected day
  active: boolean;         // True if this day is available for booking
  price: number;           // Price for this day (if available)
  priceFormat: string;     // Formatted price string
  priceFull: number;       // Full price including taxes
  priceFullFormat: string; // Formatted full price string
}

// Type for flight info with detailed day options
export interface FlightInfoWithDays {
  Leg: number;             // 0 for departure, 1 for return
  LabelDay: string;        // Format: "27-04-2025"
  LabelDate: string;       // Format: "Chủ nhật, 27-04-2025"
  ListDays: FlightDayOption[];
  StartPoint: string;      // Origin airport code
  EndPoint: string;        // Destination airport code
  DepartDate: string;      // Format: "27042025"
  Airline: string;         // Airline code or empty string
}
