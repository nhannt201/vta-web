'use server';

import { BookingSubmission } from '@/components/templates/FlightSearchTemplate/FlightBookingModal/types';
import { 
  submitBooking as submitBookingService, 
  getBookingConfirmation as getBookingConfirmationService,
  getBookingDetails as getBookingDetailsService,
  BookingConfirmationResponse
} from '@/services/bookingService';

/**
 * Server action to submit a booking
 * This wraps the service layer and provides a server action interface
 * @param bookingData The booking submission data
 * @returns The response from the booking API
 */
export async function submitBooking(bookingData: BookingSubmission) {
  try {
    // Call the service function to handle the API request
    return await submitBookingService(bookingData);
  } catch (error) {
    console.error('Error in booking submission server action:', error);
    throw error; // Re-throw to allow client to handle the error
  }
}

/**
 * Server action to get booking confirmation details
 * @param bookingCode The booking code to confirm
 * @returns Detailed booking confirmation data
 */
export async function getBookingConfirmation(bookingCode: string): Promise<BookingConfirmationResponse> {
  try {
    return await getBookingConfirmationService(bookingCode);
  } catch (error) {
    console.error('Error in booking confirmation server action:', error);
    throw error;
  }
}

/**
 * Server action to get booking details
 * @param bookingCode The booking code to look up
 * @returns Booking details
 */
export async function getBookingDetails(bookingCode: string): Promise<any> {
  try {
    return await getBookingDetailsService(bookingCode);
  } catch (error) {
    console.error('Error in get booking details server action:', error);
    throw error;
  }
}
