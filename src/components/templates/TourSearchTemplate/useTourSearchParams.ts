import { useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, isValid, parseISO, addDays } from 'date-fns';

// Default search parameters for tours
export const DEFAULT_SEARCH_PARAMS = {
    startDate: new Date(),
    endDate: addDays(new Date(), 7), // Set default to 7 days for tours
    travelers: 2, // Default number of travelers
};

export type SearchParamsData = {
    type: string | null;
    q: string | null;
    startDate: string | null;
    endDate: string | null;
    travelers: string | null;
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
        const travelers = searchParams.get('travelers');

        // Parse dates and numbers with defaults
        const parsedStartDate = startDate && isValid(parseISO(startDate))
            ? parseISO(startDate)
            : DEFAULT_SEARCH_PARAMS.startDate;

        const parsedEndDate = endDate && isValid(parseISO(endDate))
            ? parseISO(endDate)
            : DEFAULT_SEARCH_PARAMS.endDate;

        const parsedTravelers = travelers && !isNaN(parseInt(travelers))
            ? parseInt(travelers)
            : DEFAULT_SEARCH_PARAMS.travelers;

        const searchParamsValid =
            startDate &&
            endDate &&
            travelers &&
            isValid(parseISO(String(startDate))) &&
            isValid(parseISO(String(endDate))) &&
            !isNaN(parseInt(String(travelers)));

        return {
            rawParams: { type, q, startDate, endDate, travelers },
            parsedParams: {
                searchTerm: q || '',
                type: type || '',
                startDate: parsedStartDate,
                endDate: parsedEndDate,
                travelers: parsedTravelers
            },
            searchParamsValid
        };
    }, [searchParams]);

    // Update URL if parameters are invalid or missing
    const updateSearchParamsUrl = useCallback((params: {
        q?: string,
        startDate: Date,
        endDate: Date,
        travelers: number,
        type?: string
    }, options?: { scroll: boolean }) => {
        const urlParams = new URLSearchParams();

        if (params.q) urlParams.set('q', params.q);
        if (params.type) urlParams.set('type', params.type);

        urlParams.set('startDate', format(params.startDate, 'yyyy-MM-dd'));
        urlParams.set('endDate', format(params.endDate, 'yyyy-MM-dd'));
        urlParams.set('travelers', params.travelers.toString());

        router.replace(`/tour-du-lich?${urlParams.toString()}`, options);
    }, [router]);

    return { parseSearchParams, updateSearchParamsUrl };
};

export default useTourSearchParams;
