import { useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, isValid, parseISO, addDays } from 'date-fns';

interface PassengerCounts {
    adults: number;
    children: number;
    infants: number;
}

// Default search parameters for tours
export const DEFAULT_SEARCH_PARAMS = {
    startDate: new Date(),
    endDate: addDays(new Date(), 7), // Set default to 7 days for tours
    passengers: {
        adults: 1,
        children: 0,
        infants: 0
    } as PassengerCounts,
};

export type SearchParamsData = {
    type: string | null;
    q: string | null;
    startDate: string | null;
    endDate: string | null;
    adults: string | null;
    children: string | null;
    infants: string | null;
};

/**
 * Custom hook to handle tour search parameters from URL
 */
const useTourSearchParams = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    // Extract and parse all relevant search parameters
    const parseSearchParams = useCallback(() => {
        const type = searchParams.get('type');
        const q = searchParams.get('q');
        const startDate = searchParams.get('startDate');
        const endDate = searchParams.get('endDate');
        const adults = searchParams.get('adults');
        const children = searchParams.get('children');
        const infants = searchParams.get('infants');

        // Parse dates and numbers with defaults
        const parsedStartDate = startDate && isValid(parseISO(startDate))
            ? parseISO(startDate)
            : DEFAULT_SEARCH_PARAMS.startDate;

        const parsedEndDate = endDate && isValid(parseISO(endDate))
            ? parseISO(endDate)
            : DEFAULT_SEARCH_PARAMS.endDate;

        const parsedPassengers = {
            adults: adults && !isNaN(parseInt(adults)) ? parseInt(adults) : DEFAULT_SEARCH_PARAMS.passengers.adults,
            children: children && !isNaN(parseInt(children)) ? parseInt(children) : DEFAULT_SEARCH_PARAMS.passengers.children,
            infants: infants && !isNaN(parseInt(infants)) ? parseInt(infants) : DEFAULT_SEARCH_PARAMS.passengers.infants
        };

        const searchParamsValid =
            startDate &&
            endDate &&
            adults &&
            isValid(parseISO(String(startDate))) &&
            isValid(parseISO(String(endDate))) &&
            !isNaN(parseInt(String(adults)));

        return {
            rawParams: { type, q, startDate, endDate, adults, children, infants },
            parsedParams: {
                searchTerm: q || '',
                type: type || '',
                startDate: parsedStartDate,
                endDate: parsedEndDate,
                passengers: parsedPassengers
            },
            searchParamsValid
        };
    }, [searchParams]);

    // Update URL if parameters are invalid or missing
    const updateSearchParamsUrl = useCallback((params: {
        q?: string,
        startDate: Date,
        endDate: Date,
        passengers: PassengerCounts,
        type?: string
    }, options?: { scroll: boolean }) => {
        const urlParams = new URLSearchParams();

        if (params.q) urlParams.set('q', params.q);
        if (params.type) urlParams.set('type', params.type);

        urlParams.set('startDate', format(params.startDate, 'yyyy-MM-dd'));
        urlParams.set('endDate', format(params.endDate, 'yyyy-MM-dd'));
        urlParams.set('adults', params.passengers.adults.toString());
        urlParams.set('children', params.passengers.children.toString());
        urlParams.set('infants', params.passengers.infants.toString());
        
        // Calculate total travelers for backward compatibility
        const totalTravelers = 
            params.passengers.adults + 
            params.passengers.children + 
            params.passengers.infants;
        urlParams.set('travelers', totalTravelers.toString());

        router.replace(`/tour-du-lich?${urlParams.toString()}`, options);
    }, [router]);

    return { parseSearchParams, updateSearchParamsUrl };
};

export default useTourSearchParams;
