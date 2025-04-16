import { BookingSubmission } from '@/components/templates/FlightSearchTemplate/FlightBookingModal/types';

interface BookingResponse {
  StatusCode: number;
  StatusDes: string;
  BookingCode?: string;
  PNR?: string;
  PaymentUrl?: string;
}

/**
 * Submits a booking to the backend API
 * @param bookingData The booking submission data
 * @returns The response from the booking API
 */
export async function submitBooking(bookingData: BookingSubmission): Promise<BookingResponse> {
  try {
    // Đảm bảo rằng mỗi hành khách đều có danh sách hành lý (ngay cả khi trống)
    if (bookingData.Booking.ListPassenger) {
      bookingData.Booking.ListPassenger = bookingData.Booking.ListPassenger.map(passenger => {
        // Nếu hành khách chưa có ListBaggage hoặc ListBaggage không phải là mảng
        if (!passenger.ListBaggage || !Array.isArray(passenger.ListBaggage)) {
          passenger.ListBaggage = [];
        }
        return passenger;
      });
    }

    const response = await fetch('https://plugin.datacom.vn/flightbooking', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': '*/*',
        'Origin': 'https://vietnam-tickets.web4s.com.vn',
        'Referer': 'https://vietnam-tickets.web4s.com.vn/'
      },
      body: JSON.stringify(bookingData)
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
 * Gets booking details by booking code
 * @param bookingCode The booking code to look up
 * @returns Booking details
 */
export async function getBookingDetails(bookingCode: string): Promise<any> {
  try {
    const response = await fetch(`https://plugin.datacom.vn/flightbookingdetail?code=${bookingCode}`, {
      method: 'GET',
      headers: {
        'Accept': '*/*',
        'Origin': 'https://vietnam-tickets.web4s.com.vn',
        'Referer': 'https://vietnam-tickets.web4s.com.vn/'
      }
    });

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
