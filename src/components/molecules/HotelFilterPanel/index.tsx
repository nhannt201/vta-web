'use client';
import React, { useState, useEffect, useRef } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import { formatCurrency } from '@/utils/formatCurrency';
import PriceRangeSlider from '@/components/atoms/PriceRangeSlider';
import AmenitiesFilter from '@/components/atoms/AmenitiesFilter';
import StarRangeFilter from '@/components/atoms/StarRangeFilter';
import { SetStateAction, Dispatch } from 'react';
import { accommodationTypes, AccommodationType } from '@/config/site';

// Define proper interfaces for filter values
export interface FilterValues {
  stars: number[];
  priceRange: [number, number]; // Tuple for min and max price
  amenities: string[];
  accommodationTypes: string[]; // New property for accommodation types
  type: string; // Changed to match HotelSearchTemplate state
}

interface HotelFilterPanelProps {
  // From HotelSearchTemplate
  filters: FilterValues;
  setFilters:
  | Dispatch<SetStateAction<FilterValues>>
  | ((filters: FilterValues) => void);
  allAmenities: string[];
  availableAccommodationTypes?: AccommodationType[]; // Optional prop to override default types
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

const HotelFilterPanel: React.FC<HotelFilterPanelProps> = ({
  filters,
  setFilters,
  allAmenities,
  availableAccommodationTypes = accommodationTypes, // Use global types as default
  minPrice,
  maxPrice,
  activeFilterCount = 0,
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

  // Handle star filter now uses individual selection
  const handleStarFilter = (star: number) => {
    const newStars = filters.stars.includes(star)
      ? filters.stars.filter(s => s !== star)
      : [...filters.stars, star];

    setFilters({ ...filters, stars: newStars });
  };

  // Toggle accommodation type filter
  const toggleAccommodationType = (typeId: string) => {
    const newTypes = filters.accommodationTypes.includes(typeId)
      ? filters.accommodationTypes.filter(t => t !== typeId)
      : [...filters.accommodationTypes, typeId];

    setFilters({ ...filters, accommodationTypes: newTypes });
  };

  // Handle amenities changes
  const handleAmenitiesChange = (newAmenities: string[]) => {
    setFilters({ ...filters, amenities: newAmenities });
  };

  // Handle price range changes
  const handlePriceChange = (newRange: [number, number]) => {
    setFilters({
      ...filters,
      priceRange: newRange,
    });
  };

  // Reset price range
  const resetPriceRange = () => {
    setFilters({
      ...filters,
      priceRange: [minPrice, maxPrice],
    });
  };

  return (
    <div
      ref={panelRef}
      className={`bg-white rounded-lg shadow-md border border-gray-200 ${className}`}
    >
      {/* Filter header with toggle for mobile */}
      {!isMobileView && (<div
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
        <div className="p-4 space-y-6">
          {/* Accommodation Type Filter */}
          <div className="filter-section">
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Loại hình lưu trú
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {availableAccommodationTypes.map(type => (
                <button
                  key={type.id}
                  onClick={() => toggleAccommodationType(type.id)}
                  className={`flex items-center px-2.5 py-1.5 rounded-lg border text-xs ${filters.accommodationTypes.includes(type.id)
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  {type.name}
                </button>
              ))}
            </div>
          </div>

          {/* Star Rating Filter - Updated to use the new component */}
          <div className="filter-section">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Hạng sao</h3>
            <StarRangeFilter
              selectedStars={filters.stars}
              onChange={handleStarFilter}
              maxStars={5}
              minStars={1}
            />
          </div>

          {/* Price Range Filter - Updated reset button style */}
          <div className="filter-section">
            <div className="flex justify-between items-center mb-2">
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
                onChange={handlePriceChange}
              />
              <div className="flex justify-between text-sm mt-1">
                <span>{formatCurrency(filters.priceRange[0])}</span>
                <span>{formatCurrency(filters.priceRange[1])}</span>
              </div>
            </div>
          </div>

          {/* Amenities Filter */}
          <div className="filter-section">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Tiện nghi</h3>
            <AmenitiesFilter
              selectedAmenities={filters.amenities}
              availableAmenities={allAmenities}
              onChange={handleAmenitiesChange}
            />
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

export default HotelFilterPanel;