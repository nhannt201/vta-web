import {
  Aircraft,
  Airline,
  FlightContent,
  FlightSegment,
  GeoCode,
  InternationalFlightContent,
} from '@/types/flight';

/**
 * Helper function to check if a flight is international
 */
export const isInternationalFlight = (flight: FlightContent): boolean => {
  return (
    'ListFlight' in flight &&
    Array.isArray((flight as InternationalFlightContent).ListFlight) &&
    (flight as InternationalFlightContent).ListFlight.length > 0
  );
};

/**
 * Helper function to get detailed airport information from code
 */
export const getAirportDetails = (
  airportCode: string,
  geoCodeList: GeoCode[] = [],
): {
  airportName: string;
  cityName: string;
  countryName?: string;
} => {
  const airport = geoCodeList.find(g => g.AirportCode === airportCode);
  return {
    airportName: airport?.AirportName || airportCode,
    cityName: airport?.CityName || airportCode,
    countryName: airport?.CountryName,
  };
};

/**
 * Helper function to get aircraft details
 */
export const getAircraftDetails = (
  planeCode: string,
  aircraftList: Aircraft[] = [],
): {
  manufacturer: string;
  model: string;
} => {
  const aircraft = aircraftList.find(a => a.IATA === planeCode);
  return {
    manufacturer: aircraft?.Manufacturer || 'Unknown',
    model: aircraft?.Model || planeCode,
  };
};

/**
 * Get airline name from airline code
 */
export const getAirlineName = (
  airlineCode: string,
  airlines: Airline[],
): string => {
  const airline = airlines.find(a => a.Code === airlineCode);
  return airline ? airline.Name : airlineCode;
};

/**
 * Get airline logo from airline code
 */
export const getAirlineLogo = (
  airlineCode: string,
  airlines: Airline[],
): string | undefined => {
  const airline = airlines.find(a => a.Code === airlineCode);
  return airline?.Logo || `${airlineCode}.gif`;
};

/**
 * Get formatted cabin information
 */
export const getCabinInfo = (cabin: string, classCode: string): string => {
  if (cabin && cabin.trim()) {
    return cabin; // Return actual cabin name if available
  }

  // Fall back to class code if no cabin name
  const classMap: Record<string, string> = {
    E: 'Phổ thông (Economy)',
    B: 'Thương gia (Business)',
    F: 'Hạng nhất (First)',
    P: 'Phổ thông đặc biệt (Premium Economy)',
    R: 'Phổ thông linh hoạt (Economy Flex)',
    Y: 'Phổ thông (Economy)',
    O: 'Phổ thông (Economy)',
  };

  return classMap[classCode] || `Hạng ${classCode}`;
};

/**
 * Helper function to parse time string (e.g., "08:45") into a Date object
 */
export const parseTimeString = (timeString: string): Date => {
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
};

/**
 * Helper function to parse date string (e.g., "17-04-2025") into a Date object
 */
export const parseDateString = (dateString: string): Date => {
  const [day, month, year] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

/**
 * Common function to format duration for both domestic and international flights
 * @param durationStr Duration string from API (optional)
 * @param segments Flight segments (optional)
 * @param formatType Output format type: 'm' for minutes (2h 30m), 'p' for legacy format (02h 30p), 'vi' for Vietnamese text (2 giờ 30 phút)
 * @returns Formatted duration string
 */
export const formatDuration = (
  durationStr?: string,
  segments?: FlightSegment[],
  formatType: 'm' | 'p' | 'vi' = 'm',
): string => {
  // Helper function to format the final duration based on hours and minutes
  const formatOutput = (hours: number, minutes: number): string => {
    if (formatType === 'p') {
      return `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}p`;
    } else if (formatType === 'vi') {
      if (hours > 0 && minutes > 0) {
        return `${hours} giờ ${minutes} phút`;
      } else if (hours > 0) {
        return `${hours} giờ`;
      } else if (minutes > 0) {
        return `${minutes} phút`;
      }
      return '';
    } else {
      // 'm' format or default
      return `${hours}h${minutes > 0 ? ` ${minutes}m` : ''}`;
    }
  };

  // First priority: Check if there is exactly one segment with a duration
  if (segments && segments.length === 1 && segments[0].Duration) {
    const segmentDuration = segments[0].Duration;

    // Parse the segment duration format (like "02h 10p")
    const hourMinuteMatch = segmentDuration.match(/(\d+)h\s*(\d+)[pm]?/);
    if (hourMinuteMatch) {
      const hours = parseInt(hourMinuteMatch[1], 10);
      const minutes = parseInt(hourMinuteMatch[2], 10);
      if (!isNaN(hours) && !isNaN(minutes)) {
        return formatOutput(hours, minutes);
      }
    }

    // If we can't parse it, return as is with simple formatting based on the requested format
    return segmentDuration;
  }

  // Special case handling
  if (durationStr === '0p' && !segments) {
    return '0p';
  }

  // Second priority: If we have a non-empty duration string, try to parse it
  if (durationStr) {
    // Pattern 1: "2h 30p" or "2h 30m" or "2h30p" (hours and minutes with 'p' or 'm')
    let match = durationStr.match(/(\d+)h\s*(\d+)[pm]?/);
    if (match) {
      const hours = parseInt(match[1], 10);
      const minutes = match[2] ? parseInt(match[2], 10) : 0;

      return formatOutput(hours, minutes);
    }

    // Pattern 2: "2h" (just hours)
    match = durationStr.match(/^(\d+)h$/);
    if (match) {
      const hours = parseInt(match[1], 10);
      return formatOutput(hours, 0);
    }

    // Pattern 3: Simple number (assume minutes)
    if (/^\d+$/.test(durationStr)) {
      const totalMinutes = parseInt(durationStr, 10);
      if (!isNaN(totalMinutes)) {
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;

        return formatOutput(hours, minutes);
      }
    }

    // If we couldn't parse it but it's not empty, return as is
    return durationStr;
  }

  // Third priority: Calculate total duration from all segments
  if (segments && segments.length > 0) {
    let totalMinutes = 0;

    segments.forEach(segment => {
      if (segment.Duration) {
        // Try to parse formats like "2h 30p" or "2h30" or plain numbers
        const hourMinuteMatch = segment.Duration.match(/(\d+)h\s*(\d+)[pm]?/);
        if (hourMinuteMatch) {
          const hours = parseInt(hourMinuteMatch[1], 10);
          const minutes = parseInt(hourMinuteMatch[2], 10);
          if (!isNaN(hours) && !isNaN(minutes)) {
            totalMinutes += hours * 60 + minutes;
          }
        } else {
          // Try as plain number (minutes)
          const durationNumber = parseInt(segment.Duration, 10);
          if (!isNaN(durationNumber)) {
            totalMinutes += durationNumber;
          }
        }
      }
    });

    if (totalMinutes > 0) {
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return formatOutput(hours, minutes);
    }
  }

  // Return empty string if no valid duration is found
  return '';
};
