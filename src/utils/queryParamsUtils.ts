/**
 * Utility functions for working with query parameters in URLs
 */
import { format, isValid, parseISO } from "date-fns";

// Types for search parameters
export interface HotelSearchParams {
  q?: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  guests: number;
}

/**
 * Get default search parameters with today and tomorrow dates
 */
export const getDefaultSearchParams = (): HotelSearchParams => {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return {
    checkIn: format(today, "yyyy-MM-dd"),
    checkOut: format(tomorrow, "yyyy-MM-dd"),
    rooms: 1,
    guests: 2,
  };
};

/**
 * Parse hotel search parameters from query strings
 * Returns valid parameters or defaults for invalid ones
 */
export const parseHotelSearchParams = (
  query: Record<string, string | string[] | undefined>,
): HotelSearchParams => {
  const defaults = getDefaultSearchParams();

  // Handle location query
  const q = typeof query.q === "string" ? query.q : undefined;

  // Parse and validate date strings
  const checkIn =
    typeof query.checkIn === "string" && isValid(parseISO(query.checkIn))
      ? query.checkIn
      : defaults.checkIn;

  const checkOut =
    typeof query.checkOut === "string" && isValid(parseISO(query.checkOut))
      ? query.checkOut
      : defaults.checkOut;

  // Parse and validate numeric values
  const rooms =
    typeof query.rooms === "string" && !isNaN(parseInt(query.rooms))
      ? parseInt(query.rooms)
      : defaults.rooms;

  const guests =
    typeof query.guests === "string" && !isNaN(parseInt(query.guests))
      ? parseInt(query.guests)
      : defaults.guests;

  return {
    q,
    checkIn,
    checkOut,
    rooms,
    guests,
  };
};

/**
 * Create a query object for Next.js router
 * Removes undefined values to keep URLs clean
 */
export const createSearchQuery = (
  params: Partial<HotelSearchParams>,
): Record<string, string | number> => {
  const query: Record<string, string | number> = {};

  // Only add defined parameters to keep URLs clean
  if (params.q) query.q = params.q;
  if (params.checkIn) query.checkIn = params.checkIn;
  if (params.checkOut) query.checkOut = params.checkOut;
  if (params.rooms !== undefined) query.rooms = params.rooms;
  if (params.guests !== undefined) query.guests = params.guests;

  return query;
};

/**
 * Update query params while preserving existing ones
 */
export const updateQueryParams = (
  currentQuery: Record<string, string | string[] | undefined>,
  updates: Partial<HotelSearchParams>,
): Record<string, string | number | string[] | undefined> => {
  return {
    ...currentQuery,
    ...createSearchQuery(updates),
  };
};

/**
 * Creates a query string from an object of parameters
 */
export const createQueryString = (
  params: Record<string, string | number | undefined | null>,
) => {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      queryParams.append(key, String(value));
    }
  });

  return queryParams.toString();
};

/**
 * Joins slug array into a URL path
 */
export const formatSlugPath = (slugs: string[] | undefined): string => {
  if (!slugs || slugs.length === 0) return "";
  return slugs.join("/");
};
