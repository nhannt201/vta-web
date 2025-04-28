import { useState, useMemo, useCallback } from 'react';
import { HotelContent } from '@/types/content';
import { FilterValues } from '@/components/templates/HotelSearchTemplate/HotelFilterPanel';
import { DEFAULT_SEARCH_PARAMS } from './useHotelSearchParams';

/**
 * Custom hook for hotel filtering logic
 */
const useHotelFiltering = (minPrice: number, maxPrice: number) => {
  // Filter state
  const [filters, setFilters] = useState<FilterValues>({
    stars: [] as number[],
    amenities: [] as string[],
    accommodationTypes: [] as string[],
    priceRange: [minPrice, maxPrice] as [number, number],
    type: '',
  });

  // Search terms state - we now only need applied search term since SearchHotel manages its own local state
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedSearchTerm, setAppliedSearchTerm] = useState('');

  // Search parameters state - we now only need applied params since SearchHotel manages its own local state
  const [searchParamsState, setSearchParamsState] = useState({
    checkInDate: DEFAULT_SEARCH_PARAMS.checkInDate,
    checkOutDate: DEFAULT_SEARCH_PARAMS.checkOutDate,
    roomCount: DEFAULT_SEARCH_PARAMS.roomCount,
    guestCount: DEFAULT_SEARCH_PARAMS.guestCount,
  });

  const [appliedSearchParams, setAppliedSearchParams] = useState({
    checkInDate: DEFAULT_SEARCH_PARAMS.checkInDate,
    checkOutDate: DEFAULT_SEARCH_PARAMS.checkOutDate,
    roomCount: DEFAULT_SEARCH_PARAMS.roomCount,
    guestCount: DEFAULT_SEARCH_PARAMS.guestCount,
  });

  // Calculate active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.stars.length > 0) count++;
    if (filters.amenities.length > 0) count++;
    if (filters.accommodationTypes.length > 0) count++;
    if (filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice)
      count++;
    if (filters.type) count++;
    return count;
  }, [filters, minPrice, maxPrice]);

  // Reset all filters
  const resetFilters = useCallback(() => {
    setFilters({
      stars: [],
      amenities: [],
      accommodationTypes: [],
      priceRange: [minPrice, maxPrice],
      type: '',
    });
    setSearchTerm('');
    setAppliedSearchTerm('');
  }, [minPrice, maxPrice]);

  // Filter hotels based on current filters and search parameters
  const filterHotels = useCallback(
    (hotels: HotelContent[]) => {
      return hotels.filter(hotel => {
        // Search term filtering
        if (appliedSearchTerm) {
          const searchTerms = appliedSearchTerm
            .toLowerCase()
            .split(',')
            .map(t => t.trim());
          const matchesSearch = searchTerms.some(term => {
            return (
              hotel.keywords.some(k => k.toLowerCase().includes(term)) ||
              hotel.location.toLowerCase().includes(term) ||
              hotel.title.toLowerCase().includes(term) ||
              hotel.description.toLowerCase().includes(term)
            );
          });

          if (!matchesSearch) return false;
        }

        // Star rating filter
        if (
          filters.stars.length > 0 &&
          !filters.stars.includes(hotel.starHotel)
        ) {
          return false;
        }

        // Amenities filter
        if (
          filters.amenities.length > 0 &&
          !filters.amenities.every(a => hotel.amenities.includes(a))
        ) {
          return false;
        }

        // Accommodation type filter
        if (filters.accommodationTypes.length > 0) {
          const hotelAccommodationTypes = hotel.keywords.filter(keyword =>
            filters.accommodationTypes.includes(
              keyword.toLowerCase().replace(/\s+/g, ''),
            ),
          );
          if (hotelAccommodationTypes.length === 0) {
            return false;
          }
        }

        // Price range filter
        if (
          hotel.priceRange.min > filters.priceRange[1] ||
          hotel.priceRange.max < filters.priceRange[0]
        ) {
          return false;
        }

        // Type filter
        if (filters.type && !hotel.keywords.includes(filters.type)) {
          return false;
        }

        // Room availability check
        const hasEnoughRooms = hotel.rooms.some(room => {
          return (
            room.maxGuests * appliedSearchParams.roomCount >=
            appliedSearchParams.guestCount
          );
        });

        return hasEnoughRooms;
      });
    },
    [
      appliedSearchTerm,
      filters.stars,
      filters.amenities,
      filters.accommodationTypes,
      filters.priceRange,
      filters.type,
      appliedSearchParams.roomCount,
      appliedSearchParams.guestCount,
    ],
  );

  // Apply search parameters (when search button is clicked)
  // Allow overriding parameters for more flexibility
  const applySearch = useCallback(
    (
      overrideSearchTerm?: string,
      overrideSearchParams?: typeof searchParamsState,
    ) => {
      setAppliedSearchTerm(
        overrideSearchTerm !== undefined ? overrideSearchTerm : searchTerm,
      );
      setAppliedSearchParams(overrideSearchParams || searchParamsState);
    },
    [searchTerm, searchParamsState],
  );

  return {
    filters,
    setFilters,
    searchTerm,
    setSearchTerm,
    appliedSearchTerm,
    setAppliedSearchTerm,
    searchParamsState,
    setSearchParamsState,
    appliedSearchParams,
    setAppliedSearchParams,
    activeFilterCount,
    resetFilters,
    filterHotels,
    applySearch,
  };
};

export default useHotelFiltering;
