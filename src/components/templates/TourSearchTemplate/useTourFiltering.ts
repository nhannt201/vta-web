import { useState, useMemo, useCallback } from 'react';
import { TourContent } from '@/types/content';
import { TourFilterValues } from '@/components/molecules/TourFilterPanel';
import { DEFAULT_SEARCH_PARAMS } from './useTourSearchParams';

/**
 * Custom hook for tour filtering logic
 */
const useTourFiltering = (minPrice: number, maxPrice: number, tours: TourContent[]) => {
    // Search terms state
    const [searchTerm, setSearchTerm] = useState('');
    const [appliedSearchTerm, setAppliedSearchTerm] = useState('');

    // Filters state
    const [filters, setFilters] = useState<TourFilterValues>({
        stars: [] as number[],
        tourTypes: [] as string[],
        transportationTypes: [] as string[],
        priceRange: [minPrice, maxPrice] as [number, number],
        duration: null, // null means any duration
    });

    // Search parameters state
    const [searchParamsState, setSearchParamsState] = useState({
        startDate: DEFAULT_SEARCH_PARAMS.startDate,
        endDate: DEFAULT_SEARCH_PARAMS.endDate,
        travelers: DEFAULT_SEARCH_PARAMS.travelers,
    });

    // Applied search params (that affect results)
    const [appliedSearchParams, setAppliedSearchParams] = useState({
        startDate: DEFAULT_SEARCH_PARAMS.startDate,
        endDate: DEFAULT_SEARCH_PARAMS.endDate,
        travelers: DEFAULT_SEARCH_PARAMS.travelers,
    });

    // Calculate active filter count
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (filters.stars.length > 0) count++;
        if (filters.tourTypes.length > 0) count++;
        if (filters.transportationTypes.length > 0) count++;
        if (filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice) count++;
        if (filters.duration !== null) count++;
        return count;
    }, [
        filters.stars,
        filters.tourTypes,
        filters.transportationTypes,
        filters.priceRange,
        filters.duration,
        minPrice,
        maxPrice
    ]);

    // Reset all filters
    const resetFilters = useCallback(() => {
        setFilters({
            stars: [],
            tourTypes: [],
            transportationTypes: [],
            priceRange: [minPrice, maxPrice],
            duration: null,
        });
        setSearchTerm('');
        setAppliedSearchTerm('');
    }, [minPrice, maxPrice]);

    // Filter tours based on current filters and search parameters
    const filterTours = useCallback(() => {
        return tours.filter(tour => {
            // Search term filtering
            if (appliedSearchTerm) {
                const searchTerms = appliedSearchTerm
                    .toLowerCase()
                    .split(',')
                    .map(t => t.trim());
                const matchesSearch = searchTerms.some(term => {
                    return (
                        tour.keywords.some(k => k.toLowerCase().includes(term)) ||
                        tour.location.toLowerCase().includes(term) ||
                        tour.title.toLowerCase().includes(term) ||
                        tour.description.toLowerCase().includes(term)) ||
                        tour.departureLocations.some(loc => loc.toLowerCase().includes(term))
                        ;
                });

                if (!matchesSearch) return false;
            }

            // Star rating filter (using starRating for tours instead of starHotel)
            if (
                filters.stars.length > 0 &&
                !filters.stars.includes(tour.starRating)
            ) {
                return false;
            }

            // Tour type filter
            if (
                filters.tourTypes.length > 0 &&
                !filters.tourTypes.some(type => tour.tourType.includes(type))
            ) {
                return false;
            }

            // Transportation type filter
            if (filters.transportationTypes.length > 0) {
                const matchingTransportTypes = tour.transportationType.filter(type =>
                    filters.transportationTypes.includes(type)
                );
                if (matchingTransportTypes.length === 0) {
                    return false;
                }
            }

            // Price range filter - account for discount
            const discountedPrice = tour.price * (1 - (tour.discount || 0) / 100);
            if (
                discountedPrice > filters.priceRange[1] ||
                discountedPrice < filters.priceRange[0]
            ) {
                return false;
            }

            // Duration filter
            if (filters.duration !== null) {
                if (filters.duration === 1 && tour.duration.days !== 1) {
                    return false;
                } else if (filters.duration === 2 && (tour.duration.days < 2 || tour.duration.days > 3)) {
                    return false;
                } else if (filters.duration === 4 && (tour.duration.days < 4 || tour.duration.days > 7)) {
                    return false;
                } else if (filters.duration === 7 && tour.duration.days < 7) {
                    return false;
                }
            }

            // Check if tour has enough capacity for travelers
            const hasEnoughCapacity = tour.tourCapacity >= appliedSearchParams.travelers;

            // Modify the date filtering logic to be less restrictive
            // Only apply date filtering if search is explicitly performed or filters are active
            const hasSearchFilters = appliedSearchTerm !== '' || activeFilterCount > 0;

            if (hasSearchFilters) {
                // Check if the tour's date range overlaps with the search date range
                const tourHasValidDates = tour.departureDates.some(depDate => {
                    const departureDate = new Date(depDate);
                    // Find the corresponding return date
                    const returnDateIndex = tour.departureDates.indexOf(depDate);
                    const returnDate = returnDateIndex >= 0 && returnDateIndex < tour.returnDates.length
                        ? new Date(tour.returnDates[returnDateIndex])
                        : null;

                    if (!returnDate) return false;

                    // Check if search dates overlap with tour dates
                    const searchStartDate = new Date(appliedSearchParams.startDate);
                    const searchEndDate = new Date(appliedSearchParams.endDate);

                    // Make the date range check less restrictive
                    return (
                        Math.abs(departureDate.getTime() - searchStartDate.getTime()) <= 14 * 24 * 60 * 60 * 1000 &&
                        Math.abs(returnDate.getTime() - searchEndDate.getTime()) <= 14 * 24 * 60 * 60 * 1000
                    );
                });

                return hasEnoughCapacity && tourHasValidDates;
            }

            // If no search term or filters, just check capacity
            return hasEnoughCapacity;
        });
    }, [
        tours,
        appliedSearchTerm,
        activeFilterCount,
        filters.stars,
        filters.tourTypes,
        filters.transportationTypes,
        filters.priceRange,
        filters.duration,
        appliedSearchParams.travelers,
        appliedSearchParams.startDate,
        appliedSearchParams.endDate
    ]);

    // Apply search parameters (when search button is clicked)
    const applySearch = useCallback(() => {
        setAppliedSearchTerm(searchTerm);
        setAppliedSearchParams(searchParamsState);
    }, [searchTerm, searchParamsState]);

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
        filterTours,
        applySearch
    };
};

export default useTourFiltering;
