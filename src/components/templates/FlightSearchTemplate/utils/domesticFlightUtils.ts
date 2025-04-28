import { DomesticFlightContent } from '@/types/flight';

/**
 * Helper function to get the total number of stops for a domestic flight
 */
export const getStopCount = (flight: DomesticFlightContent): number => {
  return flight.ListSegment ? flight.ListSegment.length - 1 : 0;
};

/**
 * Helper function to format time (e.g., "05:45")
 */
export const formatTime = (timeString?: string): string => {
  if (!timeString) return '';
  return timeString;
};

/**
 * Calculate price breakdown
 */
export const calculateFlightPrice = (
  flight: DomesticFlightContent,
): {
  basePrice: number;
  taxes: number;
  totalPrice: number;
  priceFormat: string;
} => {
  // Calculate base prices
  const adultBase = flight.FareAdt * flight.Adt;
  const childBase = flight.FareChd * flight.Chd;
  const infantBase = flight.FareInf * flight.Inf;

  // Calculate taxes
  const adultTax = flight.TotalFeeTaxAdt * flight.Adt;
  const childTax = flight.TotalFeeTaxChd * flight.Chd;
  const infantTax = flight.TotalFeeTaxInf * flight.Inf;

  // Calculate totals
  const basePrice = adultBase + childBase + infantBase;
  const taxes = adultTax + childTax + infantTax;
  const totalPrice = flight.TotalPrice;

  return {
    basePrice,
    taxes,
    totalPrice,
    priceFormat: flight.TotalPriceFormat,
  };
};
