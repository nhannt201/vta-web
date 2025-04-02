import React, { useState, useEffect } from "react";
import {
  AdjustmentsHorizontalIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import SlideUpModal from "@/components/atoms/Modal/SlideUpModal";
import { formatCurrency } from "@/utils/formatCurrency";
import PriceRangeSlider from "@/components/atoms/PriceRangeSlider";
import AmenitiesFilter from "@/components/atoms/AmenitiesFilter";

// Define proper interfaces for filter values
export interface FilterValues {
  stars: number[];
  priceRange: [number, number]; // Tuple for min and max price
  amenities: string[];
}

interface FilterPanelProps {
  // From HotelSearchTemplate
  filters: FilterValues;
  setFilters: (filters: FilterValues) => void;
  allAmenities: string[];
  minPrice: number;
  maxPrice: number;
  activeFilterCount: number;
  resetFilters: () => void;
  onClose?: () => void;
  isMobile?: boolean;

  // Optional className for styling
  className?: string;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  setFilters,
  allAmenities,
  minPrice,
  maxPrice,
  activeFilterCount,
  resetFilters,
  onClose,
  isMobile = false,
  className = "",
}) => {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [showFixedPanel, setShowFixedPanel] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      const isMobileSize = window.innerWidth <= 1024;
      setShowFixedPanel(isMobileSize);
    };

    // Initial check
    checkScreenSize();

    // Listen for resize events
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  // Handle modal closing
  const handleApplyAndClose = () => {
    setIsFilterModalOpen(false);
    if (onClose) onClose();
  };

  // Toggle star filter
  const toggleStar = (star: number) => {
    const newStars = filters.stars.includes(star)
      ? filters.stars.filter((s) => s !== star)
      : [...filters.stars, star];

    setFilters({ ...filters, stars: newStars });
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

  // Filter section component (used in both desktop and mobile)
  const FilterContent = () => (
    <div className="space-y-6">
      {/* Star Rating Filter */}
      <div className="filter-section">
        <h3 className="text-lg font-medium mb-3">Hạng sao</h3>
        <div className="flex flex-wrap gap-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <button
              key={star}
              onClick={() => toggleStar(star)}
              className={`flex items-center px-3 py-2 rounded-lg border ${
                filters.stars.includes(star)
                  ? "bg-blue-50 border-blue-500 text-blue-700"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="mr-1">{star}</span>
              <StarIcon className="h-4 w-4 text-yellow-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="filter-section">
        <h3 className="text-lg font-medium mb-3">Khoảng giá</h3>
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

      {/* Amenities Filter - Now a separate component */}
      <div className="filter-section">
        <h3 className="text-lg font-medium mb-3">Tiện nghi</h3>
        <AmenitiesFilter
          selectedAmenities={filters.amenities}
          availableAmenities={allAmenities}
          onChange={handleAmenitiesChange}
        />
      </div>
    </div>
  );

  // Reset Filters Button - Moved to a fixed position
  const ResetFiltersButton = () => {
    if (activeFilterCount === 0) return null;

    return (
      <div className="mt-6 pt-3 border-t">
        <button
          onClick={resetFilters}
          className="w-full flex items-center justify-center text-sm text-red-600 hover:text-red-800 bg-red-50 py-2 rounded-lg"
        >
          <XMarkIcon className="h-4 w-4 mr-1" />
          Xóa tất cả bộ lọc
        </button>
      </div>
    );
  };

  // Mobile filter bar at bottom of screen
  const MobileFilterBar = () => (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg px-4 py-3">
      <button
        onClick={() => setIsFilterModalOpen(true)}
        className="flex items-center justify-center w-full py-2 bg-blue-600 text-white rounded-lg"
      >
        <AdjustmentsHorizontalIcon className="h-5 w-5 mr-2" />
        <span>Bộ lọc</span>
        {activeFilterCount > 0 && (
          <span className="ml-2 bg-white text-blue-600 text-xs font-medium px-2 py-0.5 rounded-full">
            {activeFilterCount}
          </span>
        )}
      </button>
    </div>
  );

  // Render desktop or mobile version
  return (
    <>
      {/* Desktop panel - only show if not on mobile */}
      {!showFixedPanel && !isMobile && (
        <div
          className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`}
        >
          <FilterContent />
          <ResetFiltersButton />
        </div>
      )}

      {/* Mobile filter bar and modal */}
      {(showFixedPanel || isMobile) && (
        <>
          <MobileFilterBar />
          <SlideUpModal
            isOpen={isFilterModalOpen}
            onClose={handleApplyAndClose}
            title="Bộ lọc tìm kiếm"
            height="tall"
          >
            <div className="px-4 py-2">
              <FilterContent />
              <ResetFiltersButton />
            </div>

            {/* Apply button for mobile */}
            <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t mt-4">
              <button
                onClick={handleApplyAndClose}
                className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg"
              >
                Áp dụng
              </button>
            </div>
          </SlideUpModal>
        </>
      )}
    </>
  );
};

export default FilterPanel;
