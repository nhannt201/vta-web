import { useState, useMemo, useCallback } from 'react';
import { TourContent } from '@/types/content';
import { TourFilterValues } from '@/components/templates/TourSearchTemplate/TourFilterPanel';
import { DEFAULT_SEARCH_PARAMS } from './useTourSearchParams';

interface PassengerCounts {
    adults: number;
    children: number;
    infants: number;
}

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
        passengers: DEFAULT_SEARCH_PARAMS.passengers,
    });

    // Applied search params (that affect results)
    const [appliedSearchParams, setAppliedSearchParams] = useState({
        startDate: DEFAULT_SEARCH_PARAMS.startDate,
        endDate: DEFAULT_SEARCH_PARAMS.endDate,
        passengers: DEFAULT_SEARCH_PARAMS.passengers,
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
            // Search term filtering - only apply if term exists
            if (appliedSearchTerm && appliedSearchTerm.trim() !== '') {
                const searchTerms = appliedSearchTerm
                    .toLowerCase()
                    .split(',')
                    .map(t => t.trim())
                    .filter(t => t !== ''); // Remove empty terms
                
                if (searchTerms.length > 0) {
                    const matchesSearch = searchTerms.some(term => 
                        tour.keywords.some(k => k.toLowerCase().includes(term)) ||
                        tour.location.toLowerCase().includes(term) ||
                        tour.title.toLowerCase().includes(term) ||
                        tour.description.toLowerCase().includes(term) ||
                        tour.departureLocations.some(loc => loc.toLowerCase().includes(term))
                    );

                    if (!matchesSearch) return false;
                }
            }

            // Star rating filter - only apply if stars are selected
            if (filters.stars.length > 0) {
                if (!filters.stars.includes(tour.starRating)) return false;
            }

            // Tour type filter - only apply if tour types are selected
            if (filters.tourTypes.length > 0) {
                // Check if ANY of the selected tour types match with ANY of the tour's types
                const hasMatchingType = filters.tourTypes.some(selectedType => 
                    tour.tourType.includes(selectedType)
                );
                
                if (!hasMatchingType) return false;
            }

            // Transportation type filter - only apply if transport types are selected
            if (filters.transportationTypes.length > 0) {
                // Check if ANY of the selected transportation types match with ANY of the tour's types
                const hasMatchingTransport = filters.transportationTypes.some(selectedType =>
                    tour.transportationType.includes(selectedType)
                );
                
                if (!hasMatchingTransport) return false;
            }

            // Price range filter - always apply, but check if it's different from min/max
            const discountedPrice = tour.price * (1 - (tour.discount || 0) / 100);
            const isPriceFiltered = filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice;
            
            if (isPriceFiltered) {
                if (discountedPrice > filters.priceRange[1] || discountedPrice < filters.priceRange[0]) {
                    return false;
                }
            }

            // Duration filter - only apply if a duration is selected
            if (filters.duration !== null) {
                let durationMatches = false;
                
                if (filters.duration === 1 && tour.duration.days === 1) {
                    durationMatches = true;
                } else if (filters.duration === 2 && tour.duration.days >= 2 && tour.duration.days <= 3) {
                    durationMatches = true;
                } else if (filters.duration === 4 && tour.duration.days >= 4 && tour.duration.days <= 7) {
                    durationMatches = true;
                } else if (filters.duration === 7 && tour.duration.days >= 7) {
                    durationMatches = true;
                }
                
                if (!durationMatches) return false;
            }

            // Capacity check - always apply
            const totalPassengers = 
                appliedSearchParams.passengers.adults + 
                appliedSearchParams.passengers.children + 
                appliedSearchParams.passengers.infants;
                
            const hasEnoughCapacity = tour.tourCapacity >= totalPassengers;
            if (!hasEnoughCapacity) return false;

            // Only perform date filtering if there's a search term or active filters
            const hasSearchFilters = appliedSearchTerm !== '' || activeFilterCount > 0;

            if (hasSearchFilters) {
                // Make date filtering more lenient
                if (tour.departureDates.length === 0) return false;
                
                // Simplified date check - just ensure there's at least one valid pair
                const hasValidDates = tour.departureDates.some((_, index) => 
                    index < tour.returnDates.length
                );
                
                if (!hasValidDates) return false;
            }

            // Tour passed all filters
            return true;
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
        appliedSearchParams.passengers,
        minPrice,
        maxPrice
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
