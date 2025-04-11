'use client';
import React, { useEffect, useRef, useState } from 'react';
import StarRangeFilter from '@/components/atoms/StarRangeFilter';
import FilterSection from '@/components/atoms/FilterSection';
import TagFilterGroup from '@/components/atoms/TagFilterGroup';
import PriceRangeFilter from '@/components/atoms/PriceRangeFilter';
import DurationFilter from '@/components/atoms/DurationFilter';

// Tour types and transportation types for filters
export const tourTypes = [
    'Văn hóa',
    'Thiên nhiên',
    'Phiêu lưu',
    'Bãi biển',
    'Du lịch sinh thái',
    'Tham quan',
    'Ẩm thực',
    'Sông nước',
    'Lịch sử',
];

export const transportationTypes = [
    'Xe buýt',
    'Thuyền',
    'Tàu hỏa',
    'Máy bay',
    'Xe máy',
    'Đi bộ',
];

// Duration options for tours
export const durationOptions = [
    { label: 'Tất cả', value: null },
    { label: '1 ngày', value: 1 },
    { label: '2-3', value: 2 },
    { label: '4-7', value: 4 },
    { label: '7+', value: 7 },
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
    const resetPriceRange = () => {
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
                className={`overflow-hidden transition-all duration-300 ${isMobileView
                    ? 'max-h-[2000px]'
                    : isOpen ? 'max-h-[2000px]' : 'max-h-0 lg:max-h-[2000px]'
                    }`}
            >
                <div className="p-4 space-y-4 custom-scrollbar">
                    {/* Tour type filter - Using reusable components */}
                    <FilterSection
                        title="Loại tour"
                        badgeCount={filters.tourTypes.length}
                    >
                        <TagFilterGroup
                            options={tourTypes}
                            selectedOptions={filters.tourTypes}
                            onChange={handleTourTypeFilter}
                        />
                    </FilterSection>

                    {/* Transportation type filter */}
                    <FilterSection
                        title="Phương tiện di chuyển"
                        badgeCount={filters.transportationTypes.length}
                    >
                        <TagFilterGroup
                            options={transportationTypes}
                            selectedOptions={filters.transportationTypes}
                            onChange={handleTransportationTypeFilter}
                        />
                    </FilterSection>

                    {/* Duration filter */}
                    <FilterSection
                        title="Thời gian tour"
                        badgeCount={filters.duration !== null ? 1 : 0}
                    >
                        <DurationFilter
                            options={durationOptions}
                            value={filters.duration}
                            onChange={handleDurationFilter}
                        />
                    </FilterSection>

                    {/* Star rating filter */}
                    <FilterSection
                        title="Xếp hạng tour"
                        badgeCount={filters.stars.length}
                    >
                        <StarRangeFilter
                            selectedStars={filters.stars}
                            onChange={handleStarFilter}
                            maxStars={5}
                            minStars={1}
                        />
                    </FilterSection>

                    {/* Price range filter */}
                    <FilterSection
                        title="Khoảng giá"
                        badgeCount={(filters.priceRange[0] !== minPrice ||
                            filters.priceRange[1] !== maxPrice) ? 1 : 0}
                    >
                        <PriceRangeFilter
                            value={filters.priceRange}
                            onChange={handlePriceRangeChange}
                            min={minPrice}
                            max={maxPrice}
                            onReset={resetPriceRange}
                        />
                    </FilterSection>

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
