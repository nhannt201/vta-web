/**
 * Utility functions for flight price data and date calculations
 */

// Make this regular client-side code (remove 'use server')
import { FlightPriceResponse } from "@/services/flightPriceService";
import { format, addDays, subDays, differenceInDays } from "date-fns";
import { vi } from "date-fns/locale";

/**
 * Interface for date price items used in the UI
 */
export interface DatePrice {
    date: string | null;
    price: number;
    priceFormat: string;
    isReturn?: boolean;
}

/**
 * Interface for date items shown in the date selector
 */
export interface DateItem {
    date: Date;
    formattedDate: string;
    dayOfWeek: string;
    price: number | null;
    priceFormatted: string | null;
    isSelected: boolean;
    hasData: boolean;
}

/**
 * Calculate base date and days to fetch for a date range
 * @param referenceDate The reference date (depart or return date)
 * @param totalDaysNeeded Total number of days to include in the range
 * @returns Object containing baseDate and daysToFetch
 */
export function calculateDateRangeParams(
    referenceDate: Date,
    totalDaysNeeded: number = 7
) {
    // Get today's date with time set to midnight
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate base date (3 days before the reference date)
    let baseDate = new Date(referenceDate);
    baseDate.setDate(baseDate.getDate() - 3);

    // Ensure base date is not in the past
    if (baseDate < today) {
        baseDate = new Date(today);
    }

    // Calculate how many days we lost due to the base date adjustment
    const daysLost = Math.max(0, Math.floor(
        (today.getTime() - baseDate.getTime()) / (24 * 60 * 60 * 1000)
    ));
    
    // Add the lost days to the total days to fetch
    const daysToFetch = totalDaysNeeded + daysLost;

    return { baseDate, daysToFetch };
}

/**
 * Generate date range for UI display
 * @param selectedDate The currently selected date
 * @param totalDaysToShow Number of days to show in the UI
 * @returns Array of dates centered around the selected date
 */
export function generateDateRange(
    selectedDate: Date,
    totalDaysToShow: number = 7
): Date[] {
    const dates: Date[] = [];
    const middleIndex = Math.floor(totalDaysToShow / 2);
    
    // Start date is (middleIndex) days before the selected date
    const startDate = subDays(selectedDate, middleIndex);
    
    // Generate the array of dates
    for (let i = 0; i < totalDaysToShow; i++) {
        dates.push(addDays(startDate, i));
    }
    
    return dates;
}

/**
 * Parse a date string in 'ddMMyyyy' format into a Date object
 * @param dateStr Date string in 'ddMMyyyy' format
 * @returns Date object, or current date if parsing fails
 */
export function parseDateFromString(dateStr: string): Date {
    try {
        // Try to parse the selectedDate from ddMMyyyy format
        const day = parseInt(dateStr.substring(0, 2), 10);
        const month = parseInt(dateStr.substring(2, 4), 10) - 1; // Months are 0-based
        const year = parseInt(dateStr.substring(4, 8), 10);
        const dateObj = new Date(year, month, day);
        
        // If parsing fails, use current date
        if (isNaN(dateObj.getTime())) {
            return new Date();
        }
        
        return dateObj;
    } catch (e) {
        // Fallback to current date if any error occurs
        return new Date();
    }
}

/**
 * Format a date for display as today, tomorrow, or date string
 * @param date Date to format
 * @returns Formatted date string
 */
export function getDateLabel(date: Date): string {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.getTime() === today.getTime()) {
        return 'Hôm nay';
    } else if (date.getTime() === tomorrow.getTime()) {
        return 'Ngày mai';
    } else {
        return format(date, 'dd/MM');
    }
}

/**
 * Generate an array of date items for the date selector UI with price data
 * @param selectedDate Currently selected date
 * @param datePrices Array of date price data
 * @param isReturn Whether these are return flight prices
 * @returns Array of DateItem objects for UI rendering
 */
export function generateDateItems(
    selectedDate: Date,
    datePrices: DatePrice[] = [],
    isReturn: boolean = false
): DateItem[] {
    // Filter prices to only include those matching isReturn flag
    const filteredPrices = datePrices.filter(price => price.isReturn === isReturn);
    
    // Generate the date range
    const dateRange = generateDateRange(selectedDate, 7);
    
    // Map the dates to DateItem objects
    return dateRange.map(date => {
        // Format the date as a string for comparison with price data
        const dateStr = format(date, 'ddMMyyyy');
        
        // Find the price data for this date
        const priceData = filteredPrices.find(price => price.date === dateStr);
        
        return {
            date,
            formattedDate: format(date, 'dd/MM'),
            dayOfWeek: format(date, 'EEE', { locale: vi }),
            price: priceData?.price || null,
            priceFormatted: priceData?.priceFormat || null,
            isSelected: date.getTime() === selectedDate.getTime(),
            hasData: !!priceData
        };
    });
}

/**
 * Format flight price data with isReturn flag
 * @param prices Array of FlightPriceResponse objects
 * @param isReturn Boolean indicating if these are return flight prices
 * @returns Formatted price objects
 */
export function formatFlightPrices(
    prices: FlightPriceResponse[],
    isReturn: boolean = false
): DatePrice[] {
    return prices.map(price => ({
        date: price.Date,
        price: price.Price,
        priceFormat: price.PriceFormat,
        isReturn
    }));
}
