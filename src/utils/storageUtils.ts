/**
 * Utility functions for working with localStorage
 */

// Storage key constants
export const STORAGE_KEYS = {
  HOTEL_SEARCH_PARAMS: "vietnam_tickets_hotel_search_params",
};

// Types for search parameters
export interface HotelSearchParams {
  location?: string;
  checkInDate?: string;
  checkOutDate?: string;
  roomCount: number;
  guestCount: number;
  lastUpdated: number; // timestamp
}

/**
 * Save hotel search parameters to localStorage
 */
export const saveHotelSearchParams = (
  params: Omit<HotelSearchParams, "lastUpdated">
): void => {
  try {
    // Skip if running on server
    if (typeof window === "undefined") return;

    // Make sure dates don't have timezone information that could cause shifts
    let updatedParams = { ...params };

    // Ensure date strings are stored in YYYY-MM-DD format without timezone info
    if (updatedParams.checkInDate && updatedParams.checkInDate.includes("T")) {
      updatedParams.checkInDate = updatedParams.checkInDate.split("T")[0];
    }

    if (
      updatedParams.checkOutDate &&
      updatedParams.checkOutDate.includes("T")
    ) {
      updatedParams.checkOutDate = updatedParams.checkOutDate.split("T")[0];
    }

    const dataToSave: HotelSearchParams = {
      ...updatedParams,
      lastUpdated: Date.now(),
    };

    localStorage.setItem(
      STORAGE_KEYS.HOTEL_SEARCH_PARAMS,
      JSON.stringify(dataToSave)
    );
  } catch (error) {
    console.error("Error saving hotel search params to localStorage:", error);
  }
};

/**
 * Load hotel search parameters from localStorage
 */
export const loadHotelSearchParams = (): HotelSearchParams | null => {
  try {
    // Skip if running on server
    if (typeof window === "undefined") return null;

    const storedData = localStorage.getItem(STORAGE_KEYS.HOTEL_SEARCH_PARAMS);

    if (!storedData) return null;

    const parsedData: HotelSearchParams = JSON.parse(storedData);

    // Check if data is stale (older than 1 day)
    const oneDayInMs = 24 * 60 * 60 * 1000;
    if (Date.now() - parsedData.lastUpdated > oneDayInMs) {
      // Data is stale, clear it
      localStorage.removeItem(STORAGE_KEYS.HOTEL_SEARCH_PARAMS);
      return null;
    }

    return parsedData;
  } catch (error) {
    console.error(
      "Error loading hotel search params from localStorage:",
      error
    );
    return null;
  }
};

/**
 * Update specific hotel search parameters
 */
export const updateHotelSearchParams = (
  updates: Partial<Omit<HotelSearchParams, "lastUpdated">>
): void => {
  try {
    // Skip if running on server
    if (typeof window === "undefined") return;

    // Get current data
    const currentData = loadHotelSearchParams() || {
      roomCount: 1,
      guestCount: 1,
      lastUpdated: Date.now(),
    };

    // Normalize date formats to prevent timezone issues
    if (updates.checkInDate && updates.checkInDate.includes("T")) {
      updates.checkInDate = updates.checkInDate.split("T")[0];
    }

    if (updates.checkOutDate && updates.checkOutDate.includes("T")) {
      updates.checkOutDate = updates.checkOutDate.split("T")[0];
    }

    // Update with new values
    const updatedData: HotelSearchParams = {
      ...currentData,
      ...updates,
      lastUpdated: Date.now(),
    };

    localStorage.setItem(
      STORAGE_KEYS.HOTEL_SEARCH_PARAMS,
      JSON.stringify(updatedData)
    );
  } catch (error) {
    console.error("Error updating hotel search params in localStorage:", error);
  }
};
