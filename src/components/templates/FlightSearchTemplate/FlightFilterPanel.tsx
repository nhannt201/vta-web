'use client';
import React, { useMemo } from 'react';
import FilterSection from '@/components/atoms/FilterSection';
import TagFilterGroupObject from '@/components/atoms/TagFilterGroup/TagFilterGroupObject';
import PriceRangeSlider from '@/components/atoms/PriceRangeSlider';
import { FlightContent, DomesticFlightContent, InternationalFlightContent, Airline } from '@/types/flight';
import { formatCurrency } from '@/utils/formatCurrency';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/shallow';
import { getAirlineName } from './utils/flightUtils';

interface FlightFilterPanelProps {
    airlines: Airline[];    // Full airline info for displaying names
    isMobileView?: boolean;
}

const FlightFilterPanel: React.FC<FlightFilterPanelProps> = ({
    airlines = [],
    isMobileView = false
}) => {
    // Tạo danh sách mã hãng bay từ thông tin airlines
    const allAirlines = useMemo(() => {
        const airlineCodes = airlines.map(airline => airline.Code).filter(Boolean);
        return Array.from(new Set(airlineCodes)).sort();
    }, [airlines]);
    // Get filter state and actions from the store
    const {
        filters,
        minPrice,
        maxPrice,
        activeFilterCount,
        updateAirlineFilters,
        updatePriceRange,
        updateDepartureTimeFilters,
        updateArrivalTimeFilters,
        updateDurationFilter,
        updateStopsFilter,
        resetFilters
    } = useFlightFilterStore(useShallow(state => ({
        filters: state.filters,
        minPrice: state.minPrice,
        maxPrice: state.maxPrice,
        activeFilterCount: state.activeFilterCount,
        updateAirlineFilters: state.updateAirlineFilters,
        updatePriceRange: state.updatePriceRange,
        updateDepartureTimeFilters: state.updateDepartureTimeFilters,
        updateArrivalTimeFilters: state.updateArrivalTimeFilters,
        updateDurationFilter: state.updateDurationFilter,
        updateStopsFilter: state.updateStopsFilter,
        resetFilters: state.resetFilters
    })));

    // Airline filter change handler
    const handleAirlineChange = (airline: string) => {
        const newAirlines = filters.airlines.includes(airline)
            ? filters.airlines.filter(a => a !== airline)
            : [...filters.airlines, airline];
        updateAirlineFilters(newAirlines);
    };    // Use adjusted min/max price values to handle edge cases
    const { adjustedMinPrice, adjustedMaxPrice } = useMemo(() => {
        // If minPrice equals maxPrice, set minPrice to 0 to allow for a range
        if (minPrice === maxPrice) {
            return {
                adjustedMinPrice: 0,
                adjustedMaxPrice: maxPrice
            };
        }
        return {
            adjustedMinPrice: minPrice,
            adjustedMaxPrice: maxPrice
        };
    }, [minPrice, maxPrice]);

    // Price range filter change handler
    const handlePriceRangeChange = (range: [number, number]) => {
        updatePriceRange(range);
    };

    // Departure time filter handler
    const handleDepartureTimeChange = (time: string) => {
        const departureTime = filters.departureTime.includes(time)
            ? filters.departureTime.filter(t => t !== time)
            : [...filters.departureTime, time];
        updateDepartureTimeFilters(departureTime);
    };

    // Arrival time filter handler
    const handleArrivalTimeChange = (time: string) => {
        const arrivalTime = filters.arrivalTime.includes(time)
            ? filters.arrivalTime.filter(t => t !== time)
            : [...filters.arrivalTime, time];
        updateArrivalTimeFilters(arrivalTime);
    };

    // Stop filter handler
    const handleStopChange = (stop: number) => {
        const stops = filters.stops.includes(stop)
            ? filters.stops.filter(s => s !== stop)
            : [...filters.stops, stop];
        updateStopsFilter(stops);
    };

    // Duration filter handler
    const handleDurationChange = (duration: number | null) => {
        updateDurationFilter(duration);
    };

    return (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            {/* Filter header - hide on mobile view */}
            {!isMobileView && (
                <div className="border-b border-gray-200 p-4 flex justify-between items-center">
                    <div className="flex items-center">
                        <h2 className="text-lg font-semibold text-gray-800">Bộ lọc tìm kiếm</h2>
                        {activeFilterCount > 0 && (
                            <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                {activeFilterCount}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={resetFilters}
                        className="text-sm text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                        Đặt lại
                    </button>
                </div>
            )}

            <div className="p-4 space-y-4 custom-scrollbar">
                {/* Price range filter */}
                <FilterSection
                    title="Khoảng giá"
                    badgeCount={(filters.priceRange[0] !== minPrice ||
                        filters.priceRange[1] !== maxPrice) ? 1 : 0}
                >
                    <div className="px-2 py-3">
                        <div className="flex justify-between items-center mb-2">
                            <div className="text-sm font-medium text-gray-700">{formatCurrency(filters.priceRange[0])}</div>
                            <div className="text-sm font-medium text-gray-700">{formatCurrency(filters.priceRange[1])}</div>
                        </div>                        <PriceRangeSlider
                            min={adjustedMinPrice}
                            max={adjustedMaxPrice}
                            value={filters.priceRange}
                            onChange={handlePriceRangeChange}
                        />
                        <div className="flex justify-between mt-3">
                            <div className="text-xs text-gray-500">{formatCurrency(adjustedMinPrice)}</div>
                            <button
                                onClick={() => handlePriceRangeChange([adjustedMinPrice, adjustedMaxPrice])}
                                className="text-xs text-blue-600 hover:text-blue-800"
                            >
                                Đặt lại
                            </button>
                            <div className="text-xs text-gray-500">{formatCurrency(adjustedMaxPrice)}</div>
                        </div>
                    </div>                </FilterSection>

                {/* Airlines filter */}
                <FilterSection
                    title="Hãng hàng không"
                    badgeCount={filters.airlines.length}
                >
                    <div className="space-y-2 px-2 py-2">
                        {allAirlines.map(airline => (
                            <div key={airline} className="flex items-center py-1">
                                <input
                                    type="checkbox"
                                    id={`airline-${airline}`}
                                    checked={filters.airlines.includes(airline)}
                                    onChange={() => handleAirlineChange(airline)}
                                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor={`airline-${airline}`} className="ml-2 block text-sm text-gray-700">
                                    {getAirlineName(airline, airlines)}
                                </label>
                            </div>
                        ))}
                    </div>
                </FilterSection>

                {/* Departure time filter */}
                <FilterSection
                    title="Giờ khởi hành"
                    badgeCount={filters.departureTime.length}
                >
                    <div className="py-2">
                        <TagFilterGroupObject
                            options={[
                                { value: 'morning', label: 'Sáng (05:00 - 11:59)' },
                                { value: 'afternoon', label: 'Chiều (12:00 - 17:59)' },
                                { value: 'evening', label: 'Tối (18:00 - 21:59)' },
                                { value: 'night', label: 'Đêm (22:00 - 04:59)' }
                            ]}
                            selectedValues={filters.departureTime}
                            onChange={handleDepartureTimeChange}
                        />
                    </div>
                </FilterSection>

                {/* Arrival time filter */}
                <FilterSection
                    title="Giờ đến"
                    badgeCount={filters.arrivalTime.length}
                >
                    <div className="py-2">
                        <TagFilterGroupObject
                            options={[
                                { value: 'morning', label: 'Sáng (05:00 - 11:59)' },
                                { value: 'afternoon', label: 'Chiều (12:00 - 17:59)' },
                                { value: 'evening', label: 'Tối (18:00 - 21:59)' },
                                { value: 'night', label: 'Đêm (22:00 - 04:59)' }
                            ]}
                            selectedValues={filters.arrivalTime}
                            onChange={handleArrivalTimeChange}
                        />
                    </div>                </FilterSection>

                {/* Stops filter */}
                <FilterSection
                    title="Điểm dừng"
                    badgeCount={filters.stops.length}
                >                    <div className="space-y-2 px-2 py-2">
                        {[0, 1, 2, 3].map(stopCount => (
                            <div key={stopCount} className="flex items-center py-1">
                                <input
                                    type="checkbox"
                                    id={`stop-${stopCount}`}
                                    checked={filters.stops.includes(stopCount)}
                                    onChange={() => handleStopChange(stopCount)}
                                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor={`stop-${stopCount}`} className="ml-2 block text-sm text-gray-700">
                                    {stopCount === 0 ? 'Bay thẳng' :
                                        stopCount === 1 ? '1 điểm dừng' :
                                            stopCount === 2 ? '2 điểm dừng' :
                                                `${stopCount}+ điểm dừng`}
                                </label>
                            </div>
                        ))}
                    </div>
                </FilterSection>

                {/* Duration filter */}
                <FilterSection
                    title="Thời gian bay tối đa"
                    badgeCount={filters.duration !== null ? 1 : 0}
                >
                    <div className="space-y-2 px-2 py-2">
                        {[null, 180, 240, 300, 360].map((duration, index) => (
                            <div key={index} className="flex items-center py-1">
                                <input
                                    type="radio"
                                    id={`duration-${index}`}
                                    checked={filters.duration === duration}
                                    onChange={() => handleDurationChange(duration)}
                                    className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                />
                                <label htmlFor={`duration-${index}`} className="ml-2 block text-sm text-gray-700">
                                    {duration === null ? 'Tất cả' :
                                        `≤ ${Math.floor(duration / 60)}h ${duration % 60 ? `${duration % 60}m` : ''}`}
                                </label>
                            </div>
                        ))}
                    </div>
                </FilterSection>
            </div>
        </div>
    );
};

export default FlightFilterPanel;
