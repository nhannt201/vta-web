'use client';
import React, { useState, useEffect, useRef } from 'react';
import {
    AdjustmentsHorizontalIcon,
    XMarkIcon,
    StarIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import PriceRangeSlider from '@/components/atoms/PriceRangeSlider';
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
}

const TourFilterPanel: React.FC<TourFilterPanelProps> = ({
    filters,
    setFilters,
    minPrice,
    maxPrice,
    activeFilterCount,
    resetFilters,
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

    // Handle star rating filter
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

    return (
        <div ref={panelRef} className="bg-white rounded-xl shadow-md border border-gray-200">
            {/* Filter header with toggle for mobile */}
            <div
                className="flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer lg:cursor-default"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center">
                    <AdjustmentsHorizontalIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <h2 className="text-lg font-medium">Bộ lọc tìm kiếm</h2>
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
                    className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
                >
                    Đặt lại
                </button>
            </div>

            {/* Filter content - toggles on mobile */}
            <div
                className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[2000px]' : 'max-h-0 lg:max-h-[2000px]'
                    }`}
            >
                <div className="p-4 space-y-6 custom-scrollbar">                    {/* Star rating filter */}
                    <div>
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Xếp hạng tour</h3>
                        <div className="flex flex-wrap gap-2">
                            {[5, 4, 3, 2].map(star => (
                                <button
                                    key={star}
                                    className={`flex items-center p-2 rounded-lg border ${filters.stars.includes(star)
                                        ? 'border-yellow-400 bg-yellow-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                        } transition-colors`}
                                    onClick={() => handleStarFilter(star)}
                                >
                                    <div className="flex text-yellow-400">
                                        {[...Array(star)].map((_, i) => (
                                            <StarIconSolid key={i} className="h-4 w-4" />
                                        ))}
                                        {[...Array(5 - star)].map((_, i) => (
                                            <StarIcon key={i} className="h-4 w-4" />
                                        ))}
                                    </div>
                                    <span className="ml-1 text-xs text-gray-600">{star}+</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tour type filter */}
                    <div>
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Loại tour</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {tourTypes.map(type => (
                                <div key={type} className="flex items-center">
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                            checked={filters.tourTypes.includes(type)}
                                            onChange={() => handleTourTypeFilter(type)}
                                        />
                                        <span className="ml-2 text-sm text-gray-700">{type}</span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Transportation type filter */}
                    <div>
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Phương tiện di chuyển</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {transportationTypes.map(type => (
                                <div key={type} className="flex items-center">
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                            checked={filters.transportationTypes.includes(type)}
                                            onChange={() => handleTransportationTypeFilter(type)}
                                        />
                                        <span className="ml-2 text-sm text-gray-700">{type}</span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Duration filter */}
                    <div>
                        <h3 className="text-sm font-medium mb-3 text-gray-700">Thời gian tour</h3>
                        <div className="space-y-2">
                            {[
                                { label: 'Tất cả', value: null },
                                { label: '1 ngày', value: 1 },
                                { label: '2-3 ngày', value: 2 },
                                { label: '4-7 ngày', value: 4 },
                                { label: '7+ ngày', value: 7 },
                            ].map(option => (
                                <div key={option.label} className="flex items-center">
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="radio"
                                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                            checked={filters.duration === option.value}
                                            onChange={() => handleDurationFilter(option.value)}
                                        />
                                        <span className="ml-2 text-sm text-gray-700">{option.label}</span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Price range filter */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-sm font-medium text-gray-700">Khoảng giá</h3>
                            <span className="text-xs text-gray-500">VNĐ</span>
                        </div>                        <PriceRangeSlider
                            min={minPrice}
                            max={maxPrice}
                            value={filters.priceRange}
                            onChange={handlePriceRangeChange}
                        />
                        <div className="flex justify-between mt-2">
                            <span className="text-xs font-medium text-gray-500">
                                {formatCurrency(filters.priceRange[0])}
                            </span>
                            <span className="text-xs font-medium text-gray-500">
                                {formatCurrency(filters.priceRange[1])}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TourFilterPanel;
