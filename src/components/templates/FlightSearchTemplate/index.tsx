'use client';
import React, { useState, useEffect, Suspense, useMemo, useCallback } from 'react';
import useModalStore from '@/store/useModalStore';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/shallow';
import { applyFilters } from '@/utils/flightFilterUtils';

// Import React Query
import { useQueryClient } from '@tanstack/react-query';

// Import hooks
import { useFlightSearch, useFlightPrices } from '@/hooks/useFlightQueries';

// Import non-dynamic components
import ItemCountText from '@/components/atoms/ItemCountText';

// Import skeleton components for fallback
import FlightFilterPanelSkeleton from './FlightFilterPanelSkeleton';
import FlightListSkeleton from './FlightListSkeleton';
import MobileFlightBottomNav from './MobileFlightBottomNav';
import EmptyFlightResults from './EmptyFlightResults';
import { FlightSearchResponse, FlightContent, DomesticFlightContent, InternationalFlightContent } from '@/types/flight';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';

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

    // Search parameters state
    const [searchParams, setSearchParams] = useState<FlightSearchParams>({
        origin: initialSearchParams.origin || '',
        destination: initialSearchParams.destination || '',
        departureDate: initialSearchParams.departDate || new Date(),
        returnDate: initialSearchParams.returnDate,
        adults: initialSearchParams.adults || 1,
        children: initialSearchParams.children || 0,
        infants: initialSearchParams.infants || 0,
        tripType: initialSearchParams.returnDate ? 'roundTrip' : 'oneWay'
    });

    // Use React Query hooks
    const {
        data: flightData,
        isLoading: isLoadingFlights,
        refetch: refetchFlights
    } = useFlightSearch(
        searchParams.origin,
        searchParams.destination,
        searchParams.departureDate,
        searchParams.returnDate,
        searchParams.adults,
        searchParams.children,
        searchParams.infants,
        !!searchParams.origin && !!searchParams.destination // Only enable query when we have both origin and destination
    );

    const {
        data: datePrices,
        isLoading: isLoadingPrices,
        refetch: refetchPrices
    } = useFlightPrices(
        searchParams.origin,
        searchParams.destination,
        searchParams.departureDate,
        searchParams.returnDate,
    );    // Xác định loại chuyến bay từ API
    const flightType = flightData?.FlightType || 'domestic';

    // Tách riêng dữ liệu nội địa và quốc tế
    const domesticFlights = useMemo(() => {
        return flightData?.DomesticDatas || [];
    }, [flightData]);

    const internationalFlights = useMemo(() => {
        return flightData?.InternationalDatas || [];
    }, [flightData]);

    console.log('Domestic flightData:', flightData);
    // Lấy dữ liệu chuyến bay dựa trên loại
    const currentFlights = useMemo(() => {
        if (flightType === 'international') {
            return internationalFlights;
        } else {
            return domesticFlights;
        }
    }, [flightType, domesticFlights, internationalFlights]);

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
    })));    // Fix for Maximum update depth exceeded error
    // Calculate price range for filters - without creating infinite loops
    useEffect(() => {
        if (currentFlights.length === 0) return;

        const prices = currentFlights.map((f: FlightContent) => f.TotalPrice ?? 0);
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
    }, [currentFlights, filters, setFilters]);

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

    // Update store when flight data changes
    useEffect(() => {
        if (flightData) {
            setFlightType(flightData.FlightType);
            setListAircraft(flightData.ListAircraft || []);
            setListAirline(flightData.ListAirline || []);
            setGeoCodeList(flightData.ListGeoCode || []);
            setStopNums(flightData.StopNums || []);
        }
    }, [flightData, setFlightType, setListAircraft, setListAirline, setGeoCodeList, setStopNums]);    // Filter flights based on current filters and search parameters
    const filteredFlights = useMemo(() => {
        return applyFilters(currentFlights, filters);
    }, [currentFlights, filters]);

    // Check for mobile view - run once on client
    useEffect(() => {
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

    // Calculate if we're still loading data
    const isLoading = isLoadingFlights || isLoadingPrices;

    // Helper function to refresh flight data
    const handleRefreshFlightData = useCallback(() => {
        refetchFlights();
        refetchPrices();
    }, [refetchFlights, refetchPrices]);

    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Only render UI components that depend on client state when we're on client */}
                {!isMobileView && (
                    <div className="mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <SearchFlight
                            searchParams={searchParams}
                            setSearchParams={setSearchParams}
                        />
                    </div>
                )}

                <div className="lg:flex gap-6">
                    {/* Filter sidebar - hidden on mobile */}
                    {!isMobileView && (
                        <div className="lg:w-1/4 mb-6 lg:mb-0">
                            {isLoading ? (
                                <FlightFilterPanelSkeleton />
                            ) : (
                                <FlightFilterPanel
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

                        {isLoading ? (
                            <FlightListSkeleton />
                        ) : filteredFlights.length > 0 ? (
                            <Suspense fallback={<FlightListSkeleton />}>
                                <FlightList
                                    flights={filteredFlights}
                                    datePrices={datePrices || []}
                                    onRefresh={handleRefreshFlightData}
                                />
                            </Suspense>
                        ) : (
                            <EmptyFlightResults onClick={resetFilters} />
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Navigation - only visible on mobile screens */}
            {isMobileView && (
                <Suspense fallback={<div className="fixed bottom-0 left-0 right-0 h-14 bg-gray-100"></div>}>
                    <MobileFlightBottomNav
                        searchParams={searchParams}
                        setSearchParams={setSearchParams}
                        airlines={flightData?.ListAirline || []}
                    />
                </Suspense>
            )}
        </div>
    );
};

export default FlightSearchTemplate;
