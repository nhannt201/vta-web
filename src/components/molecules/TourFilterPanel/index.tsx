'use client';
import React, { useState, useEffect, useRef } from 'react';
import {
    AdjustmentsHorizontalIcon,
    XMarkIcon,
    StarIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import PriceRangeSlider from '@/components/atoms/PriceRangeSlider';
import StarRatingFilter from '@/components/atoms/StarRatingFilter';
import StarRangeFilter from '@/components/atoms/StarRangeFilter';
import { formatCurrency } from '@/utils/formatCurrency';

// Tour types and transportation types for filters
export const tourTypes = [
    'Cultural',
    'Nature',
    'Adventure',
    'Beach',
    'Eco Tourism',
    'Sightseeing',
    'Culinary',
    'River',
    'Historical',
];

export const transportationTypes = [
    'Bus',
    'Boat',
    'Train',
    'Plane',
    'Motorbike',
    'Walking',
];

// Define the filter values interface specific to tours
export interface TourFilterValues {
    stars: number[];
    tourTypes: string[];
    transportationTypes: string[];
    priceRange: [number, number];
    duration: number | null; // in days, null means any
}

interface TourFilterPanelProps {
    filters: TourFilterValues;
    setFilters: React.Dispatch<React.SetStateAction<TourFilterValues>>;
    minPrice: number;
    maxPrice: number;
    activeFilterCount: number;
    resetFilters: () => void;
    onClose?: () => void;
    showApplyButton?: boolean;
    onApply?: () => void;
    title?: string;
    className?: string;
    isMobileView?: boolean;
}

const TourFilterPanel: React.FC<TourFilterPanelProps> = ({
    filters,
    setFilters,
    minPrice,
    maxPrice,
    activeFilterCount,
    resetFilters,
    showApplyButton = false,
    onApply,
    className = '',
    title = 'Bộ lọc tìm kiếm',
    isMobileView = false,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);

    // Close the panel when clicking outside (mobile only)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                panelRef.current &&
                !panelRef.current.contains(event.target as Node) &&
                window.innerWidth < 1024
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Updated star filter handler for individual selection
    const handleStarFilter = (star: number) => {
        setFilters(prevFilters => {
            if (prevFilters.stars.includes(star)) {
                return {
                    ...prevFilters,
                    stars: prevFilters.stars.filter(s => s !== star),
                };
            } else {
                return {
                    ...prevFilters,
                    stars: [...prevFilters.stars, star].sort(),
                };
            }
        });
    };

    // Get current star rating value (for the range filter)
    const getCurrentStarRating = () => {
        if (filters.stars.length === 0) return 3; // Default value
        return Math.min(...filters.stars); // Get the minimum selected value
    };

    // Handle tour type filter
    const handleTourTypeFilter = (type: string) => {
        setFilters(prevFilters => {
            if (prevFilters.tourTypes.includes(type)) {
                return {
                    ...prevFilters,
                    tourTypes: prevFilters.tourTypes.filter(t => t !== type),
                };
            } else {
                return {
                    ...prevFilters,
                    tourTypes: [...prevFilters.tourTypes, type],
                };
            }
        });
    };

    // Handle transportation type filter
    const handleTransportationTypeFilter = (type: string) => {
        setFilters(prevFilters => {
            if (prevFilters.transportationTypes.includes(type)) {
                return {
                    ...prevFilters,
                    transportationTypes: prevFilters.transportationTypes.filter(
                        t => t !== type
                    ),
                };
            } else {
                return {
                    ...prevFilters,
                    transportationTypes: [...prevFilters.transportationTypes, type],
                };
            }
        });
    };

    // Handle duration filter
    const handleDurationFilter = (days: number | null) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            duration: days,
        }));
    };

    // Handle price range filter
    const handlePriceRangeChange = (values: [number, number]) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            priceRange: values,
        }));
    };

    // Add reset price range functionality
    const resetPriceRange = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFilters(prevFilters => ({
            ...prevFilters,
            priceRange: [minPrice, maxPrice],
        }));
    };

    return (
        <div
            ref={panelRef}
            className={`bg-white ${isMobileView ? '' : 'rounded-lg shadow-md border border-gray-200'} ${className}`}
        >
            {/* Filter header with toggle for mobile - only show when not in mobile view */}
            {!isMobileView && (
                <div
                    className="flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer lg:cursor-default"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-center">
                        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
                        {activeFilterCount > 0 && (
                            <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                {activeFilterCount}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={e => {
                            e.stopPropagation();
                            resetFilters();
                        }}
                        className="text-sm text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                        Đặt lại
                    </button>
                </div>
            )}

            {/* Filter content - always expanded on mobile, toggles on desktop */}
            <div
                className={`overflow-hidden transition-all duration-300 ${isMobileView ? 'max-h-[2000px]' : // Always expanded in mobile view
                    isOpen ? 'max-h-[2000px]' : 'max-h-0 lg:max-h-[2000px]' // Toggle behavior for desktop
                    }`}
            >
                <div className="p-4 space-y-6 custom-scrollbar">
                    {/* Star rating filter - Updated to use the modified component */}
                    <div className="filter-section">
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Xếp hạng tour</h3>
                        <StarRangeFilter
                            selectedStars={filters.stars}
                            onChange={handleStarFilter}
                            maxStars={5}
                            minStars={1}
                        />
                    </div>

                    {/* Tour type filter - Updated to use button grid like HotelFilterPanel */}
                    <div className="filter-section">
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Loại tour</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {tourTypes.map(type => (
                                <button
                                    key={type}
                                    onClick={() => handleTourTypeFilter(type)}
                                    className={`flex items-center px-2.5 py-1.5 rounded-lg border text-xs ${filters.tourTypes.includes(type)
                                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Transportation type filter - Updated to use button grid like HotelFilterPanel */}
                    <div className="filter-section">
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Phương tiện di chuyển</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {transportationTypes.map(type => (
                                <button
                                    key={type}
                                    onClick={() => handleTransportationTypeFilter(type)}
                                    className={`flex items-center px-2.5 py-1.5 rounded-lg border text-xs ${filters.transportationTypes.includes(type)
                                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Duration filter - Improved compact design */}
                    <div className="filter-section">
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Thời gian tour</h3>
                        <div className="inline-flex flex-wrap items-center gap-1.5 border border-gray-200 rounded-lg p-1 bg-gray-50">
                            {[
                                { label: 'Tất cả', value: null },
                                { label: '1 ngày', value: 1 },
                                { label: '2-3', value: 2 },
                                { label: '4-7', value: 4 },
                                { label: '7+', value: 7 },
                            ].map(option => (
                                <button
                                    key={option.label}
                                    onClick={() => handleDurationFilter(option.value)}
                                    className={`px-2 py-1 text-xs font-medium rounded ${filters.duration === option.value
                                        ? 'bg-blue-600 text-white shadow-sm'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Price range filter - Updated reset button style */}
                    <div className="filter-section">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-sm font-medium text-gray-700">Khoảng giá</h3>
                            <button
                                onClick={resetPriceRange}
                                className="text-sm text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                                title="Đặt lại khoảng giá"
                            >
                                Đặt lại
                            </button>
                        </div>
                        <div className="px-2">
                            <PriceRangeSlider
                                min={minPrice}
                                max={maxPrice}
                                value={filters.priceRange}
                                onChange={handlePriceRangeChange}
                            />
                            <div className="flex justify-between text-sm mt-1">
                                <span>{formatCurrency(filters.priceRange[0])}</span>
                                <span>{formatCurrency(filters.priceRange[1])}</span>
                            </div>
                        </div>
                    </div>

                    {/* Apply button if needed */}
                    {showApplyButton && onApply && (
                        <div className="mt-4">
                            <button
                                onClick={onApply}
                                className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg"
                            >
                                Áp dụng
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TourFilterPanel;
