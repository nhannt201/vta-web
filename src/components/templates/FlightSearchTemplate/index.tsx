'use client';
import React, { useState, useEffect, Suspense, useMemo, useCallback, lazy } from 'react';
import { ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline';
import useModalStore from '@/store/useModalStore';

// Import non-dynamic components
import ItemCountText from '@/components/atoms/ItemCountText';

// Import skeleton components for fallback
import SearchFlightSkeleton from './SearchFlightSkeleton';
import FlightFilterPanelSkeleton from './FlightFilterPanelSkeleton';
import FlightListSkeleton from './FlightListSkeleton';
import MobileFlightBottomNav from './MobileFlightBottomNav';

// Lazy load components
const FlightFilterPanel = lazy(() => import('./FlightFilterPanel'));
const SearchFlight = lazy(() => import('./SearchFlight'));
const FlightList = lazy(() => import('./FlightList'));
const FlightDatePriceHeader = lazy(() => import('./FlightDatePriceHeader'));

// Define flight filter interface
export interface FlightFilterValues {
    airlines: string[];
    priceRange: [number, number];
    departureTime: string[];
    arrivalTime: string[];
    duration: number | null; // max duration in minutes
    stops: number[]; // 0, 1, 2+
}

// Type definition for flight search params
export interface FlightSearchParams {
    origin: string;
    destination: string;
    departureDate: Date;
    returnDate?: Date;
    passengers: number;
    tripType: 'oneWay' | 'roundTrip';
}

// Type definition for date price data
export interface FlightDatePrice {
    date: string | null; // in DDMMYYYY format, can be null for invalid dates
    price: number;
    priceFormat: string;
}

// Type definition for FlightSearchTemplate props
export interface FlightSearchTemplateProps {
    initialDatePrices?: FlightDatePrice[];
    initialSearchParams?: {
        origin: string;
        destination: string;
        departDate: Date;
    };
    flightData?: any; // Flight data from API
}

// Main component
const FlightSearchTemplate: React.FC<FlightSearchTemplateProps> = ({
    initialDatePrices = [],
    initialSearchParams = {
        origin: 'HAN',
        destination: 'SGN',
        departDate: new Date()
    },
    flightData = null
}) => {
    const { setButtonsPosition } = useModalStore();    // Get all flights data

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

    // Calculate price range for filters
    const minPrice = useMemo(() => {
        const prices = flightsData.map(f => f.price ?? f.TotalPrice ?? 0);
        return prices.length > 0 ? Math.min(...prices) : 0;
    }, [flightsData]);

    const maxPrice = useMemo(() => {
        const prices = flightsData.map(f => f.price ?? f.TotalPrice ?? 0);
        return prices.length > 0 ? Math.max(...prices) : 5000000;
    }, [flightsData]);    // Get all unique airlines
    const allAirlines = useMemo(() => {
        const airlines = flightsData
            .map(flight => flight.airline || flight.Airline)
            .filter((airline): airline is string => !!airline);
        return Array.from(new Set(airlines)).sort();
    }, [flightsData]);

    // State for search and filters
    const [searchTerm, setSearchTerm] = useState('');
    const [appliedSearchTerm, setAppliedSearchTerm] = useState('');

    const [filters, setFilters] = useState<FlightFilterValues>({
        airlines: [],
        priceRange: [minPrice, maxPrice],
        departureTime: [],
        arrivalTime: [],
        duration: null,
        stops: []
    }); const [searchParams, setSearchParams] = useState<FlightSearchParams>({
        origin: initialSearchParams.origin || '',
        destination: initialSearchParams.destination || '',
        departureDate: initialSearchParams.departDate || new Date(),
        passengers: 1,
        tripType: 'oneWay'
    });

    // State for date price data
    const [datePrices, setDatePrices] = useState<FlightDatePrice[]>(initialDatePrices);

    // Mobile view detection
    const [isMobileView, setIsMobileView] = useState(false);
    // Performance optimization: prevent layout shifts with initial status
    const [isClient, setIsClient] = useState(false);

    // Calculate active filter count
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (filters.airlines.length > 0) count++;
        if (filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice) count++;
        if (filters.departureTime.length > 0) count++;
        if (filters.arrivalTime.length > 0) count++;
        if (filters.duration !== null) count++;
        if (filters.stops.length > 0) count++;
        return count;
    }, [filters, minPrice, maxPrice]);    // Filter flights based on current filters and search parameters
    const filteredFlights = useMemo(() => {
        return flightsData.filter(flight => {
            // Search term filtering (origin, destination)
            if (appliedSearchTerm) {
                const searchTerms = appliedSearchTerm.toLowerCase().split(',').map(t => t.trim());
                const matchesSearch = searchTerms.some(term => {
                    const origin = (flight.origin || flight.StartPoint || '').toLowerCase();
                    const destination = (flight.destination || flight.EndPoint || '').toLowerCase();
                    const airline = (flight.airline || flight.Airline || '').toLowerCase();

                    return (
                        origin.includes(term) ||
                        destination.includes(term) ||
                        airline.includes(term)
                    );
                });

                if (!matchesSearch) return false;
            }

            // Airline filter
            if (filters.airlines.length > 0) {
                const flightAirline = flight.airline || flight.Airline || '';
                if (!filters.airlines.includes(flightAirline)) {
                    return false;
                }
            }

            // Price range filter
            const flightPrice = flight.price ?? flight.TotalPrice ?? 0;
            if (flightPrice < filters.priceRange[0] || flightPrice > filters.priceRange[1]) {
                return false;
            }

            // Departure time filter
            if (filters.departureTime.length > 0) {
                // Nếu không có departureTime, chuyển đổi StartTime và StartDate thành Date
                let departureDate: Date;
                if (flight.departureTime) {
                    departureDate = new Date(flight.departureTime);
                } else if (flight.StartTime && flight.StartDate) {
                    // Chuyển đổi từ format '19:35' và '13-04-2025' sang Date
                    const [hours, minutes] = flight.StartTime.split(':').map(Number);
                    const [day, month, year] = flight.StartDate.split('-').map(Number);
                    departureDate = new Date(year, month - 1, day, hours, minutes);
                } else {
                    // Nếu không có đủ thông tin, mặc định cho qua filter này
                    return true;
                }

                const departureHour = departureDate.getHours();
                const timeRangeMatch = filters.departureTime.some(timeRange => {
                    if (timeRange === 'morning') return departureHour >= 5 && departureHour < 12;
                    if (timeRange === 'afternoon') return departureHour >= 12 && departureHour < 18;
                    if (timeRange === 'evening') return departureHour >= 18 && departureHour < 22;
                    if (timeRange === 'night') return departureHour >= 22 || departureHour < 5;
                    return false;
                });
                if (!timeRangeMatch) return false;
            }

            // Arrival time filter
            if (filters.arrivalTime.length > 0) {
                // Tương tự như trên, xử lý cho arrivalTime
                let arrivalDate: Date;
                if (flight.arrivalTime) {
                    arrivalDate = new Date(flight.arrivalTime);
                } else if (flight.EndTime && flight.EndDate) {
                    const [hours, minutes] = flight.EndTime.split(':').map(Number);
                    const [day, month, year] = flight.EndDate.split('-').map(Number);
                    arrivalDate = new Date(year, month - 1, day, hours, minutes);
                } else {
                    // Nếu không có đủ thông tin, mặc định cho qua filter này
                    return true;
                }

                const arrivalHour = arrivalDate.getHours();
                const timeRangeMatch = filters.arrivalTime.some(timeRange => {
                    if (timeRange === 'morning') return arrivalHour >= 5 && arrivalHour < 12;
                    if (timeRange === 'afternoon') return arrivalHour >= 12 && arrivalHour < 18;
                    if (timeRange === 'evening') return arrivalHour >= 18 && arrivalHour < 22;
                    if (timeRange === 'night') return arrivalHour >= 22 || arrivalHour < 5;
                    return false;
                });
                if (!timeRangeMatch) return false;
            }

            // Duration filter (in minutes)
            if (filters.duration !== null) {
                const durationMinutes = flight.durationMinutes ??
                    // Nếu có Duration (đơn vị thường là phút)
                    flight.Duration ??
                    // Hoặc có thể ước tính từ DurationFormat ví dụ "02h 05p"
                    (flight.DurationFormat ?
                        parseDurationFormat(flight.DurationFormat) :
                        120); // Giá trị mặc định nếu không thể xác định

                if (durationMinutes > filters.duration) return false;
            }

            // Stops filter
            if (filters.stops.length > 0) {
                // Xác định số điểm dừng từ dữ liệu chuyến bay
                const stops = flight.stops ??
                    // Nếu có ListSegment, số điểm dừng = số segment - 1 (nếu direct thì = 0)
                    (flight.ListSegment && flight.ListSegment.length > 0 ?
                        flight.ListSegment.length - 1 :
                        0);

                if (!filters.stops.includes(stops)) return false;
            }

            return true;
        });
    }, [flightsData, filters, appliedSearchTerm]);

    // Helper function để parse DurationFormat (e.g., "02h 05p" thành số phút)
    const parseDurationFormat = (durationStr: string): number => {
        try {
            const matches = durationStr.match(/(\d+)h\s*(\d+)p/);
            if (matches && matches.length >= 3) {
                const hours = parseInt(matches[1], 10);
                const minutes = parseInt(matches[2], 10);
                return hours * 60 + minutes;
            }
            return 120; // Default value
        } catch (error) {
            return 120; // Default value on error
        }
    };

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
    }, [setButtonsPosition]);

    // Handle resetting filters
    const handleResetFilters = useCallback(() => {
        setFilters({
            airlines: [],
            priceRange: [minPrice, maxPrice],
            departureTime: [],
            arrivalTime: [],
            duration: null,
            stops: []
        });
        setAppliedSearchTerm('');
    }, [minPrice, maxPrice]);

    // Apply search
    const applySearch = useCallback(() => {
        setAppliedSearchTerm(searchTerm);
    }, [searchTerm]);

    // Empty flight results component
    const EmptyFlightResults = () => (
        <div className="bg-white rounded-xl p-8 text-center shadow-md">
            <div className="max-w-md mx-auto">
                <ArchiveBoxXMarkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Không tìm thấy chuyến bay phù hợp
                </h3>
                <p className="text-gray-500 mb-6">
                    Không có chuyến bay nào phù hợp với tiêu chí tìm kiếm của
                    bạn. Vui lòng thử lại với các tiêu chí khác.
                </p>
                <button
                    onClick={handleResetFilters}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Xóa bộ lọc
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Only render UI components that depend on client state when we're on client */}
                {isClient && !isMobileView && (
                    <div className="mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <Suspense fallback={<SearchFlightSkeleton />}>
                            <SearchFlight
                                minPrice={minPrice}
                                maxPrice={maxPrice}
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                                searchParams={searchParams}
                                setSearchParams={setSearchParams}
                                applySearch={applySearch}
                            />
                        </Suspense>
                    </div>
                )}

                <div className="lg:flex gap-6">
                    {/* Filter sidebar - hidden on mobile */}
                    {isClient && !isMobileView && (
                        <div className="lg:w-1/4 mb-6 lg:mb-0">                            <Suspense fallback={<FlightFilterPanelSkeleton />}>
                            <FlightFilterPanel
                                filters={filters}
                                setFilters={setFilters}
                                allAirlines={allAirlines}
                                airlines={flightData?.ListAirline || []} // Use real airline data from API
                                minPrice={minPrice}
                                maxPrice={maxPrice}
                                activeFilterCount={activeFilterCount}
                                resetFilters={handleResetFilters}
                            />
                        </Suspense>
                        </div>
                    )}

                    {/* Flight list */}
                    <div className={isMobileView ? 'w-full' : 'lg:w-3/4'}>                        <div className="bg-white pb-4">
                        <div className="flex justify-between items-center">
                            <ItemCountText
                                count={filteredFlights.length}
                                searchTerm={appliedSearchTerm}
                                activeFilterCount={activeFilterCount}
                                itemNoun="chuyến bay"
                            />
                        </div>
                    </div>

                        {/* Flight date price header */}
                        {isClient && (
                            <Suspense fallback={<div className="bg-white rounded-lg shadow p-4 mb-4 border border-gray-200 h-28 animate-pulse"></div>}>
                                <FlightDatePriceHeader
                                    selectedDate={searchParams.departureDate}
                                    origin={searchParams.origin}
                                    destination={searchParams.destination}
                                    prices={datePrices}
                                    isLoading={false}
                                />
                            </Suspense>
                        )}                        {isClient ? (
                            filteredFlights.length > 0 ? (
                                <Suspense fallback={<FlightListSkeleton />}>
                                    <FlightList
                                        flights={filteredFlights}
                                        airlines={flightData?.ListAirline || []}
                                        listAircraft={flightData?.ListAircraft || []}
                                        geoCodeList={flightData?.ListGeoCode || []}
                                    />
                                </Suspense>
                            ) : (
                                <EmptyFlightResults />
                            )
                        ) : (
                            <FlightListSkeleton />
                        )}
                    </div>
                </div>
            </div>            {/* Mobile Bottom Navigation - only visible on mobile screens */}
            {isClient && isMobileView && (
                <Suspense fallback={<div className="fixed bottom-0 left-0 right-0 h-14 bg-gray-100"></div>}>
                    <MobileFlightBottomNav
                        filters={filters}
                        setFilters={setFilters}
                        allAirlines={allAirlines}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        activeFilterCount={activeFilterCount}
                        resetFilters={handleResetFilters}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        searchParams={searchParams}
                        setSearchParams={setSearchParams}
                        applySearch={applySearch}
                        airlines={flightData?.ListAirline || []} // Use real airline data from API
                        listAircraft={flightData?.ListAircraft || []} // Pass aircraft data
                        geoCodeList={flightData?.ListGeoCode || []} // Pass geocode data
                    />
                </Suspense>
            )}
        </div>
    );
};

export default FlightSearchTemplate;
