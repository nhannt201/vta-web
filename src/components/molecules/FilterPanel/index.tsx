import React from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import { formatCurrency } from "@/utils/formatCurrency";
import PriceRangeSlider from "@/components/atoms/PriceRangeSlider";
import AmenitiesFilter from "@/components/atoms/AmenitiesFilter";
import { SetStateAction, Dispatch } from "react";

// Define proper interfaces for filter values
export interface FilterValues {
  stars: number[];
  priceRange: [number, number]; // Tuple for min and max price
  amenities: string[];
  type: string; // Changed to match HotelSearchTemplate state
}

interface FilterPanelProps {
  // From HotelSearchTemplate
  filters: FilterValues;
  setFilters:
    | Dispatch<SetStateAction<FilterValues>>
    | ((filters: FilterValues) => void);
  allAmenities: string[];
  minPrice: number;
  maxPrice: number;
  activeFilterCount: number;
  resetFilters: () => void;
  onClose?: () => void;
  showResetButton?: boolean;
  showApplyButton?: boolean;
  onApply?: () => void;
  title?: string;
  className?: string;
  isMobileView?: boolean;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  setFilters,
  allAmenities,
  minPrice,
  maxPrice,
  activeFilterCount,
  resetFilters,
  showResetButton = true,
  showApplyButton = false,
  onApply,
  className = "",
  title = "Bộ lọc tìm kiếm",
  isMobileView = false,
}) => {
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

  // Reset price range
  const resetPriceRange = () => {
    setFilters({
      ...filters,
      priceRange: [minPrice, maxPrice],
    });
  };

  // Reset Filters Button
  const ResetFiltersButton = () => {
    if (activeFilterCount === 0 || !showResetButton) return null;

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

  console.log(isMobileView, "isMobileViewzz");

  return (
    <div
      className={`bg-white rounded-lg shadow-md border border-gray-200 p-4 ${className}`}
    >
      {/* Title section */}
      {!isMobileView && (
        <div className="mb-4 pb-3 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
          <p className="text-xs text-gray-600 mt-1">
            {activeFilterCount > 0 ? (
              <span className="inline-flex items-center">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">
                  {activeFilterCount}
                </span>
                bộ lọc đang được áp dụng
              </span>
            ) : (
              "Tùy chỉnh kết quả tìm kiếm theo nhu cầu của bạn"
            )}
          </p>
        </div>
      )}

      <div className="space-y-6">
        {/* Star Rating Filter */}
        <div className="filter-section">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Hạng sao</h3>
          <div className="flex flex-wrap gap-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => toggleStar(star)}
                className={`flex items-center px-2.5 py-1.5 rounded-lg border ${
                  filters.stars.includes(star)
                    ? "bg-blue-50 border-blue-500 text-blue-700"
                    : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="mr-1 text-xs">{star}</span>
                <StarIcon className="h-3 w-3 text-yellow-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="filter-section">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-medium text-gray-700">Khoảng giá</h3>
            <button
              onClick={resetPriceRange}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center cursor-pointer"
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
      </div>

      {/* Reset Filters Button */}
      <ResetFiltersButton />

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
  );
};

export default FilterPanel;
