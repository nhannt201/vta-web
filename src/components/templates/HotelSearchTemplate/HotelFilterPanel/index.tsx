'use client';
import React, { useEffect, useRef, useState } from 'react';
import StarRangeFilter from '@/components/atoms/StarRangeFilter';
import AmenitiesFilter from '@/components/atoms/AmenitiesFilter';
import FilterSection from '@/components/atoms/FilterSection';
import TagFilterGroup from '@/components/atoms/TagFilterGroup';
import PriceRangeFilter from '@/components/atoms/PriceRangeFilter';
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
  const handleAccommodationType = (typeId: string) => {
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

  // Map accommodation types to the format needed for TagFilterGroup
  const accommodationTypeOptions = availableAccommodationTypes.map(
    type => type.name,
  );
  const selectedAccommodationTypes = availableAccommodationTypes
    .filter(type => filters.accommodationTypes.includes(type.id))
    .map(type => type.name);

  return (
    <div
      ref={panelRef}
      className={`bg-white rounded-lg shadow-md border border-gray-200 ${className}`}
    >
      {/* Filter header with toggle for mobile */}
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
        className={`overflow-hidden transition-all duration-300 ${
          isMobileView
            ? 'max-h-[2000px]'
            : isOpen
              ? 'max-h-[2000px]'
              : 'max-h-0 lg:max-h-[2000px]'
        }`}
      >
        <div className="p-4 space-y-4">
          {/* Accommodation Type Filter */}
          <FilterSection
            title="Loại hình lưu trú"
            badgeCount={filters.accommodationTypes.length}
          >
            <TagFilterGroup
              options={accommodationTypeOptions}
              selectedOptions={selectedAccommodationTypes}
              onChange={typeName => {
                const type = availableAccommodationTypes.find(
                  t => t.name === typeName,
                );
                if (type) handleAccommodationType(type.id);
              }}
            />
          </FilterSection>

          {/* Star Rating Filter */}
          <FilterSection title="Hạng sao" badgeCount={filters.stars.length}>
            <StarRangeFilter
              selectedStars={filters.stars}
              onChange={handleStarFilter}
              maxStars={5}
              minStars={1}
            />
          </FilterSection>

          {/* Price Range Filter */}
          <FilterSection
            title="Khoảng giá"
            badgeCount={
              filters.priceRange[0] !== minPrice ||
              filters.priceRange[1] !== maxPrice
                ? 1
                : 0
            }
          >
            <PriceRangeFilter
              value={filters.priceRange}
              onChange={handlePriceChange}
              min={minPrice}
              max={maxPrice}
              onReset={resetPriceRange}
            />
          </FilterSection>

          {/* Amenities Filter */}
          <FilterSection
            title="Tiện nghi"
            badgeCount={filters.amenities.length}
          >
            <AmenitiesFilter
              selectedAmenities={filters.amenities}
              availableAmenities={allAmenities}
              onChange={handleAmenitiesChange}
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

export default HotelFilterPanel;
