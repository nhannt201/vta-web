'use client';
import React, { useState, useEffect, Suspense, useMemo, useCallback } from 'react';
import useModalStore from '@/store/useModalStore';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/shallow';
import { applyFilters } from '@/utils/flightFilterUtils';

// Import hooks
import { useFlightSearch, useFlightPrices } from '@/hooks/useFlightQueries';

// Import non-dynamic components
import ItemCountText from '@/components/atoms/ItemCountText';

// Import skeleton components for fallback
import FlightFilterPanelSkeleton from './FlightFilterPanelSkeleton';
import FlightListSkeleton from './FlightListSkeleton';
import MobileFlightBottomNav from './MobileFlightBottomNav';
import EmptyFlightResults from './EmptyFlightResults';
import { FlightContent, DomesticFlightContent, InternationalFlightContent } from '@/types/flight';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';

// Import components directly instead of using lazy loading to avoid promise issues
import FlightFilterPanel from './FlightFilterPanel';
import SearchFlight from './SearchFlight';
import FlightList from './FlightList';

// Type definition for flight search params
export interface FlightSearchParams {
    origin: string;
    destination: string;
    departDate: Date;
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

// Main component
const FlightSearchTemplate: React.FC<{ initialSearchParams: FlightSearchParams }> = ({ initialSearchParams }) => {
    const setButtonsPosition = useModalStore(state => (state.setButtonsPosition));

    // Use React Query hooks
    const {
        data: flightData,
        isLoading: isLoadingFlights,
    } = useFlightSearch({
        origin: initialSearchParams.origin,
        destination: initialSearchParams.destination,
        departDate: initialSearchParams.departDate,
        returnDate: initialSearchParams.returnDate,
        adults: initialSearchParams.adults,
        children: initialSearchParams.children,
        infants: initialSearchParams.infants,
        enabled: !!initialSearchParams.origin && !!initialSearchParams.destination // Only enable query when we have both origin and destination
    });

    const {
        data: datePrices,
        isLoading: isLoadingPrices,
        // refetch: refetchPrices
    } = useFlightPrices({
        origin: initialSearchParams.origin,
        destination: initialSearchParams.destination,
        departDate: initialSearchParams.departDate,
        returnDate: initialSearchParams.returnDate,
    });

    // Xác định loại chuyến bay từ API
    const flightType = flightData?.FlightType || 'domestic';

    // Tách riêng dữ liệu nội địa và quốc tế
    const domesticFlights = useMemo(() => {
        return flightData?.DomesticDatas || [];
    }, [flightData]);

    const internationalFlights = useMemo(() => {
        return flightData?.InternationalDatas || [];
    }, [flightData]);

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
    })));

    // Fix for Maximum update depth exceeded error
    // Calculate initial price range for filters - only when flights load
    useEffect(() => {
        if (currentFlights.length === 0) return;

        const prices = currentFlights.map((f: FlightContent) => f.TotalPrice ?? 0);
        const min = Math.min(...prices);
        const max = Math.max(...prices);

        // Only update price range when flight data initially loads
        // or when there's a new search (with new flights)
        useFlightFilterStore.getState().setPriceRange(min, max);
    }, [currentFlights.length]);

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
    }, [initialSearchParams, resetFilters]);

    // Calculate if we're still loading data
    const isLoading = isLoadingFlights || isLoadingPrices;

    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Only render UI components that depend on client state when we're on client */}
                {!isMobileView && (
                    <div className="mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <SearchFlight
                            searchParams={initialSearchParams}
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
                        searchParams={initialSearchParams}
                        airlines={flightData?.ListAirline || []}
                    />
                </Suspense>
            )}
        </div>
    );
};

export default FlightSearchTemplate;
