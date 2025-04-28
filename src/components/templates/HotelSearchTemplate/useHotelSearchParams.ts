import { useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, isValid, parseISO, addDays } from 'date-fns';

// Default search parameters
export const DEFAULT_SEARCH_PARAMS = {
  checkInDate: new Date(),
  checkOutDate: addDays(new Date(), 1),
  roomCount: 1,
  guestCount: 2,
};

/**
 * Custom hook to extract and parse URL search parameters
 */
const useHotelSearchParams = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Extract and parse all relevant search parameters
  const parseSearchParams = useCallback(() => {
    const type = searchParams.get('type');
    const q = searchParams.get('q');
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');
    const rooms = searchParams.get('rooms');
    const guests = searchParams.get('guests');

    // Parse dates and numbers with defaults
    const parsedCheckIn =
      checkIn && isValid(parseISO(checkIn))
        ? parseISO(checkIn)
        : DEFAULT_SEARCH_PARAMS.checkInDate;

    const parsedCheckOut =
      checkOut && isValid(parseISO(checkOut))
        ? parseISO(checkOut)
        : DEFAULT_SEARCH_PARAMS.checkOutDate;

    const parsedRooms =
      rooms && !isNaN(parseInt(rooms))
        ? parseInt(rooms)
        : DEFAULT_SEARCH_PARAMS.roomCount;

    const parsedGuests =
      guests && !isNaN(parseInt(guests))
        ? parseInt(guests)
        : DEFAULT_SEARCH_PARAMS.guestCount;

    const searchParamsValid =
      checkIn &&
      checkOut &&
      rooms &&
      guests &&
      isValid(parseISO(String(checkIn))) &&
      isValid(parseISO(String(checkOut))) &&
      !isNaN(parseInt(String(rooms))) &&
      !isNaN(parseInt(String(guests)));

    return {
      rawParams: { type, q, checkIn, checkOut, rooms, guests },
      parsedParams: {
        searchTerm: q || '',
        type: type || '',
        checkInDate: parsedCheckIn,
        checkOutDate: parsedCheckOut,
        roomCount: parsedRooms,
        guestCount: parsedGuests,
      },
      searchParamsValid,
    };
  }, [searchParams]);

  // Update URL if parameters are invalid or missing
  const updateSearchParamsUrl = useCallback(
    (params: {
      q?: string;
      checkInDate: Date;
      checkOutDate: Date;
      roomCount: number;
      guestCount: number;
      type?: string;
    }) => {
      const urlParams = new URLSearchParams();

      if (params.q) urlParams.set('q', params.q);
      if (params.type) urlParams.set('type', params.type);

      urlParams.set('checkIn', format(params.checkInDate, 'yyyy-MM-dd'));
      urlParams.set('checkOut', format(params.checkOutDate, 'yyyy-MM-dd'));
      urlParams.set('rooms', params.roomCount.toString());
      urlParams.set('guests', params.guestCount.toString());

      router.replace(`/khach-san?${urlParams.toString()}`);
    },
    [router],
  );

  return { parseSearchParams, updateSearchParamsUrl };
};

export default useHotelSearchParams;
