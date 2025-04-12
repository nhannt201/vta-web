'use client';
import React from 'react';
import FilterSection from '@/components/atoms/FilterSection';
import TagFilterGroupObject from '@/components/atoms/TagFilterGroup/TagFilterGroupObject';
import PriceRangeSlider from '@/components/atoms/PriceRangeSlider';
import { AdjustmentsHorizontalIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { FlightFilterValues } from './index';
import { Airline } from '@/types/flight';

interface FlightFilterPanelProps {
    filters: FlightFilterValues;
    setFilters: React.Dispatch<React.SetStateAction<FlightFilterValues>>;
    allAirlines: string[];
    airlines: Airline[]; // Add airlines prop to get full names
    minPrice: number;
    maxPrice: number;
    activeFilterCount: number;
    resetFilters: () => void;
}

const FlightFilterPanel: React.FC<FlightFilterPanelProps> = ({
    filters,
    setFilters,
    allAirlines,
    airlines = [],
    minPrice,
    maxPrice,
    activeFilterCount,
    resetFilters
}) => {
    // Airline filter change handler
    const handleAirlineChange = (airline: string) => {
        setFilters(prev => {
            const newAirlines = prev.airlines.includes(airline)
                ? prev.airlines.filter(a => a !== airline)
                : [...prev.airlines, airline];
            return {
                ...prev,
                airlines: newAirlines
            };
        });
    };

    // Helper function to get airline full name
    const getAirlineName = (airlineCode: string): string => {
        const airline = airlines.find(a => a.Code === airlineCode);
        return airline ? airline.Name : airlineCode;
    };

    // Price range filter change handler
    const handlePriceRangeChange = (range: [number, number]) => {
        setFilters(prev => ({
            ...prev,
            priceRange: range
        }));
    };

    // Departure time filter handler
    const handleDepartureTimeChange = (time: string) => {
        setFilters(prev => {
            const departureTime = prev.departureTime.includes(time)
                ? prev.departureTime.filter(t => t !== time)
                : [...prev.departureTime, time];
            return {
                ...prev,
                departureTime
            };
        });
    };

    // Arrival time filter handler
    const handleArrivalTimeChange = (time: string) => {
        setFilters(prev => {
            const arrivalTime = prev.arrivalTime.includes(time)
                ? prev.arrivalTime.filter(t => t !== time)
                : [...prev.arrivalTime, time];
            return {
                ...prev,
                arrivalTime
            };
        });
    };

    // Stop filter handler
    const handleStopChange = (stop: number) => {
        setFilters(prev => {
            const stops = prev.stops.includes(stop)
                ? prev.stops.filter(s => s !== stop)
                : [...prev.stops, stop];
            return {
                ...prev,
                stops
            };
        });
    };

    // Duration filter handler
    const handleDurationChange = (duration: number | null) => {
        setFilters(prev => ({
            ...prev,
            duration
        }));
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200">
            {/* Filter header */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center">
                    <AdjustmentsHorizontalIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="text-lg font-medium">Bộ lọc</h3>
                    {activeFilterCount > 0 && (
                        <span className="ml-2 px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded-full">
                            {activeFilterCount}
                        </span>
                    )}
                </div>
                {activeFilterCount > 0 && (
                    <button
                        onClick={resetFilters}
                        className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                        <XMarkIcon className="h-4 w-4 mr-1" />
                        Xóa bộ lọc
                    </button>
                )}
            </div>

            {/* Price range filter */}
            <FilterSection title="Khoảng giá">
                <PriceRangeSlider
                    min={minPrice}
                    max={maxPrice}
                    value={filters.priceRange}
                    onChange={handlePriceRangeChange}
                />
            </FilterSection>

            {/* Airlines filter */}
            <FilterSection title="Hãng hàng không">
                <div className="space-y-2">
                    {allAirlines.map(airline => (
                        <div key={airline} className="flex items-center">
                            <input
                                type="checkbox"
                                id={`airline-${airline}`}
                                checked={filters.airlines.includes(airline)}
                                onChange={() => handleAirlineChange(airline)}
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <label htmlFor={`airline-${airline}`} className="ml-2 block text-sm text-gray-700">
                                {getAirlineName(airline)}
                            </label>
                        </div>
                    ))}
                </div>
            </FilterSection>

            {/* Departure time filter */}
            <FilterSection title="Giờ khởi hành">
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
            </FilterSection>

            {/* Arrival time filter */}
            <FilterSection title="Giờ đến">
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
            </FilterSection>

            {/* Stops filter */}
            <FilterSection title="Điểm dừng">
                <div className="space-y-2">
                    {[0, 1, 2].map(stopCount => (
                        <div key={stopCount} className="flex items-center">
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
                                        `${stopCount}+ điểm dừng`}
                            </label>
                        </div>
                    ))}
                </div>
            </FilterSection>

            {/* Duration filter */}
            <FilterSection title="Thời gian bay tối đa">
                <div className="space-y-2">
                    {[null, 180, 240, 300, 360].map((duration, index) => (
                        <div key={index} className="flex items-center">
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
    );
};

export default FlightFilterPanel;
