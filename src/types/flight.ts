
// Base flight content with common properties
export interface BaseFlightContent {
  Adt: number;
  Chd: number;
  Inf: number;
  FareAdt: number;
  FareChd: number;
  FareInf: number;
  FareAdtFormat: string;
  FareChdFormat: string;
  FareInfFormat: string;
  TotalFeeTaxAdt: number;
  TotalFeeTaxChd: number;
  TotalFeeTaxInf: number;
  TotalFeeTaxAdtFormat: string;
  TotalFeeTaxChdFormat: string;
  TotalFeeTaxInfFormat: string;
  FareAdtFull: number;
  FareChdFull: number;
  FareInfFull: number;
  FareAdtFullFormat: string;
  FareChdFullFormat: string;
  FareInfFullFormat: string;
  TotalFareAdt: number;
  TotalFareChd: number;
  TotalFareInf: number;
  TotalFareChdFormat: string;
  TotalFareAdtFormat: string;
  TotalFareInfFormat: string;
  TotalPrice: number;
  TotalPriceFormat: string;
  Currency: string;
  Session: string;
}

// Domestic flight content
export interface DomesticFlightContent extends BaseFlightContent {
  Id: string;
  FareDataId: number;
  FlightId: number;
  Airline: string;
  AirlineType: string | null;
  AirlineOperating: string;
  FlightNumber: string;
  FlightValue: string;
  StartPoint: string;
  EndPoint: string;
  StartDate: string;
  EndDate: string;
  StartTime: string;
  EndTime: string;
  FareBasis: string;
  Duration: number;
  DurationFormat: string;
  Leg: number;
  IsSelect: boolean;
  Promo: boolean;
  ListSegment: FlightSegment[];
}

// International flight content
export interface InternationalFlightContent extends BaseFlightContent {
  Id: number;
  FareDataId: number;
  TotalDuration: number;
  TotalDurationFormat: string;
  PlatingCarrier: string;
  MinStartTime: string;
  MinEndTime: string;
  IsSelect?: boolean;
  ListFlight: Flight[];
}

// Type alias for both flight content types
export type FlightContent = DomesticFlightContent | InternationalFlightContent;

export interface Flight {
  Index: number;
  FlightId: number;
  Airline: string;
  AirlineOperating: string;
  FlightNumber: string;
  FlightValue: string;
  StartPoint: string;
  EndPoint: string;
  StartDate: string;
  StartTime: string;
  EndDate: string;
  EndTime: string;
  Code: string | null;
  StopNum: number;
  Duration: number;
  DurationFormat: string | null;
  Leg: number;
  IsSelect: boolean;
  ListSegment: FlightSegment[];
  ListTicket: unknown | null;
}

export interface FlightSegment {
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
  Cabin: string;
  Class: string;
  Plane: string;
  HandBaggage: string;
  AllowanceBaggage: string;
  ListHiddenStop: unknown | null;
}

export interface Airline {
  Code: string;
  Name: string;
  Logo: string;
  Description: string | null;
  AirlineType: string;
}

export interface GeoCode {
  AirportCode: string;
  AirportName: string;
  CityCode: string;
  CityName: string;
  CountryCode: string;
  CountryName: string;
}

export interface Aircraft {
  IATA: string;
  Manufacturer: string;
  Model: string;
}

export interface FlightSearchRequest {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass?: 'economy' | 'premium' | 'business' | 'first';
  currency?: string;
}

export interface FlightSearchResponse {
  FlightType: 'international' | 'domestic';
  Currency: string | null;
  Adt: number;
  Chd: number;
  Inf: number;
  Session: string | null;
  MinDuration: number;
  MinDurationFormat: string;
  MaxDuration: number;
  MaxDurationFormat: string;
  MinPrice: number;
  MinPriceFormat: string;
  MaxPrice: number;
  MaxPriceFormat: string;
  StopNums: number[];
  ListAirline: Airline[];
  ListAircraft: Aircraft[];
  ListGeoCode: GeoCode[];
  DomesticDatas: DomesticFlightContent[];
  InternationalDatas: InternationalFlightContent[];
  StatusCode: number;
  StatusDes: string;
}
