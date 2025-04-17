'use client';
import React, { useState, useEffect, Suspense, useMemo, useCallback, lazy } from 'react';
import useModalStore from '@/store/useModalStore';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/shallow';
import { applyFilters } from '@/utils/flightFilterUtils';

// Import non-dynamic components
import ItemCountText from '@/components/atoms/ItemCountText';

// Import skeleton components for fallback
import FlightFilterPanelSkeleton from './FlightFilterPanelSkeleton';
import FlightListSkeleton from './FlightListSkeleton';
import MobileFlightBottomNav from './MobileFlightBottomNav';
import EmptyFlightResults from './EmptyFlightResults';
import { FlightSearchResponse } from '@/types/flight';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { getFlightData, getFlightPricesData } from '@/actions/flightActions';

// Import components directly instead of using lazy loading to avoid promise issues
import FlightFilterPanel from './FlightFilterPanel';
import SearchFlight from './SearchFlight';
import FlightList from './FlightList';



// Type definition for flight search params
export interface FlightSearchParams {
    origin: string;
    destination: string;
    departureDate: Date;
    returnDate?: Date;
    adults: number;
    children: number;
    infants: number;
    tripType: 'oneWay' | 'roundTrip';
}

// Define flight filter interface
export interface FlightFilterValues {
    airlines: string[];
    priceRange: [number, number];
    departureTime: string[];
    arrivalTime: string[];
    duration: number | null; // max duration in minutes
    stops: number[]; // 0, 1, 2+
}

// Type definition for FlightSearchTemplate props
export interface FlightSearchTemplateProps {
    initialSearchParams?: {
        origin: string;
        destination: string;
        departDate: Date;
        returnDate?: Date | undefined;
        adults: number;
        children: number;
        infants: number;
        tripType?: 'oneWay' | 'roundTrip';
    };
}

// Main component
const FlightSearchTemplate: React.FC<FlightSearchTemplateProps> = ({
    initialSearchParams = {
        origin: 'HAN',
        destination: 'SGN',
        departDate: new Date(),
        adults: 1,
        children: 0,
        infants: 0,

    }
}) => {
    const setButtonsPosition = useModalStore(state => (state.setButtonsPosition));

    // State for fetched data
    const [flightData, setFlightData] = useState<FlightSearchResponse | null>(null);
    const [datePrices, setDatePrices] = useState<Array<{
        date: string | null; // in DDMMYYYY format
        price: number;
        priceFormat: string;
        isReturn?: boolean; // Đánh dấu là giá cho chuyến đi hay chuyến về
    }>>([]);
    const [isLoadingFlights, setIsLoadingFlights] = useState(true);
    const [isLoadingPrices, setIsLoadingPrices] = useState(true);

    // Get all flights data
    const flightsData = useMemo(() => {
        // Use API data if available, otherwise show empty array
        if (flightData && flightData.DomesticDatas) {
            // Combine domestic and international flights from API
            const domesticFlights = flightData.DomesticDatas || [];
            const internationalFlights = flightData.InternationalDatas || [];
            return [...domesticFlights, ...internationalFlights];
        } else {
            // Return empty array if no data
            return [];
        }
    }, [flightData]);

    // Get filter state from the filter store
    const {
        filters,
        activeFilterCount,
        appliedSearchTerm,
        resetFilters,
        setFilters,
    } = useFlightFilterStore(useShallow(state => ({
        filters: state.filters,
        maxPrice: state.maxPrice,
        activeFilterCount: state.activeFilterCount,
        appliedSearchTerm: state.appliedSearchTerm,
        resetFilters: state.resetFilters,
        setFilters: state.setFilters,
    })));

    // Fix for Maximum update depth exceeded error
    // Calculate price range for filters - without creating infinite loops
    useEffect(() => {
        if (flightsData.length === 0) return;

        const prices = flightsData.map(f => f.price ?? f.TotalPrice ?? 0);
        const min = Math.min(...prices);
        const max = Math.max(...prices);

        // Store the current price range values to check if we need to update
        const currentMin = filters.priceRange[0];
        const currentMax = filters.priceRange[1];

        // Only update if min or max have actually changed
        if (min !== currentMin || max !== currentMax) {
            setFilters({
                ...filters,
                priceRange: [min, max]
            });
        }
    }, [flightsData]); // Remove filters and setFilters from dependencies

    const [searchParams, setSearchParams] = useState<FlightSearchParams>({
        origin: initialSearchParams.origin || '',
        destination: initialSearchParams.destination || '',
        departureDate: initialSearchParams.departDate || new Date(),
        adults: initialSearchParams.adults || 1,
        children: initialSearchParams.children || 0,
        infants: initialSearchParams.infants || 0,
        tripType: 'oneWay'
    });

    const {
        setFlightType,
        setListAirline,
        setListAircraft,
        setGeoCodeList,
        setIsMobileView,
        setStopNums,
        isMobileView
    } = useFlightBookingStore(useShallow(state => ({
        setFlightType: state.setFlightType,
        setListAirline: state.setListAirline,
        setListAircraft: state.setListAircraft,
        setGeoCodeList: state.setGeoCodeList,
        setIsMobileView: state.setMobileView,
        setStopNums: state.setStopNums,
        isMobileView: state.isMobileView
    })));

    // Fetch flight data and update state
    const fetchFlightData = useCallback(async () => {
        try {
            setIsLoadingFlights(true);
            const result = await getFlightData(
                searchParams.origin,
                searchParams.destination,
                searchParams.departureDate,
                searchParams.returnDate,
                searchParams.adults,
                searchParams.children, // updated to use searchParams.children
                searchParams.infants   // updated to use searchParams.infants
            );

            setFlightData(result);

            if (result) {
                setFlightType(result.FlightType);
                setListAircraft(result.ListAircraft || []);
                setListAirline(result.ListAirline || []);
                setGeoCodeList(result.ListGeoCode || []);
                setStopNums(result.StopNums || []);
            }
        } catch (error) {
            console.error('Error fetching flight data:', error);
        } finally {
            setIsLoadingFlights(false);
        }
    }, [searchParams, setFlightType, setListAircraft, setListAirline, setGeoCodeList, setStopNums]);

    // Fetch date prices data
    const fetchDatePricesData = useCallback(async () => {
        try {
            setIsLoadingPrices(true);
            const result = await getFlightPricesData(
                searchParams.origin,
                searchParams.destination,
                searchParams.departureDate,
                searchParams.returnDate
            );
            setDatePrices(result);
        } catch (error) {
            console.error('Error fetching date prices:', error);
        } finally {
            setIsLoadingPrices(false);
        }
    }, [searchParams]);

    // Performance optimization: prevent layout shifts with initial status
    const [isClient, setIsClient] = useState(false);

    // Filter flights based on current filters and search parameters
    const filteredFlights = useMemo(() => {
        return applyFilters(flightsData, filters);
    }, [flightsData, filters]);

    // Check for mobile view - run once on client
    useEffect(() => {
        setIsClient(true);
        const checkScreenSize = () => {
            const isMobile = window.innerWidth <= 1024;
            setIsMobileView(isMobile);
            setButtonsPosition(isMobile ? 'top' : 'bottom');
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, [setButtonsPosition, setIsMobileView]);

    // Reset filters when search parameters change
    useEffect(() => {
        resetFilters();
    }, [searchParams, resetFilters]);

    // Initial data fetching
    useEffect(() => {
        fetchFlightData();
        fetchDatePricesData();
    }, [fetchFlightData, fetchDatePricesData]);

    // Calculate if we're still loading data
    const isLoading = isLoadingFlights || isLoadingPrices;

    // Helper function to refresh flight data
    const handleRefreshFlightData = useCallback(() => {
        fetchFlightData();
        fetchDatePricesData();
    }, [fetchFlightData, fetchDatePricesData]);

    // Get all unique airlines for filtering
    const allAirlines = useMemo(() => {
        const airlines = flightsData
            .map(flight => flight.airline || flight.Airline)
            .filter((airline): airline is string => !!airline);
        return Array.from(new Set(airlines)).sort();
    }, [flightsData]);

    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Only render UI components that depend on client state when we're on client */}
                {isClient && !isMobileView && (
                    <div className="mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <SearchFlight
                            searchParams={searchParams}
                            setSearchParams={setSearchParams}
                        />
                    </div>
                )}

                <div className="lg:flex gap-6">
                    {/* Filter sidebar - hidden on mobile */}
                    {isClient && !isMobileView && (
                        <div className="lg:w-1/4 mb-6 lg:mb-0">
                            {isLoading ? (
                                <FlightFilterPanelSkeleton />
                            ) : (
                                <FlightFilterPanel
                                    allAirlines={allAirlines}
                                    airlines={flightData?.ListAirline || []} // Use real airline data from API
                                />
                            )}
                        </div>
                    )}

                    {/* Flight list */}
                    <div className={isMobileView ? 'w-full' : 'lg:w-3/4'}>
                        <div className="bg-white pb-4">
                            <div className="flex justify-between items-center">
                                <ItemCountText
                                    count={filteredFlights.length}
                                    searchTerm={appliedSearchTerm}
                                    activeFilterCount={activeFilterCount}
                                    itemNoun="chuyến bay"
                                    isLoading={isLoading}
                                />


                            </div>
                        </div>

                        {isClient ? (
                            isLoading ? (
                                <FlightListSkeleton />
                            ) : filteredFlights.length > 0 ? (
                                <Suspense fallback={<FlightListSkeleton />}>
                                    <FlightList
                                        flights={filteredFlights}
                                        datePrices={datePrices}
                                        onRefresh={handleRefreshFlightData}
                                    />
                                </Suspense>
                            ) : (
                                <EmptyFlightResults onClick={resetFilters} />
                            )
                        ) : (
                            <FlightListSkeleton />
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Navigation - only visible on mobile screens */}
            {isClient && isMobileView && (
                <Suspense fallback={<div className="fixed bottom-0 left-0 right-0 h-14 bg-gray-100"></div>}>                    <MobileFlightBottomNav
                    allAirlines={allAirlines}
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                    airlines={flightData?.ListAirline || []}
                    listAircraft={flightData?.ListAircraft || []}
                    geoCodeList={flightData?.ListGeoCode || []}
                />
                </Suspense>
            )}
        </div>
    );
};

export default FlightSearchTemplate;
