import React from "react";
import {
  FunnelIcon,
  ArchiveBoxXMarkIcon,
  StarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from "@heroicons/react/24/outline";
import PriceRangeSlider from "@/components/molecules/PriceRangeSlider";

interface FilterPanelProps {
  filters: {
    stars: number[];
    amenities: string[];
    priceRange: [number, number];
    sortByPrice: "asc" | "desc";
    type: string;
  };
  setFilters: React.Dispatch<
    React.SetStateAction<{
      stars: number[];
      amenities: string[];
      priceRange: [number, number];
      sortByPrice: "asc" | "desc";
      type: string;
    }>
  >;
  allAmenities: string[];
  minPrice: number;
  maxPrice: number;
  activeFilterCount: number;
  resetFilters: () => void;
  onClose?: () => void;
  isMobile?: boolean;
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
}) => {
  // Toggle star filter
  const toggleStarFilter = (star: number) => {
    setFilters((prev) => {
      const newStars = prev.stars.includes(star)
        ? prev.stars.filter((s) => s !== star)
        : [...prev.stars, star];
      return { ...prev, stars: newStars };
    });
  };

  // Toggle amenity filter
  const toggleAmenityFilter = (amenity: string) => {
    setFilters((prev) => {
      const newAmenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity];
      return { ...prev, amenities: newAmenities };
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold flex items-center">
          <FunnelIcon className="h-5 w-5 mr-2" />
          Bộ lọc
        </h2>

        {activeFilterCount > 0 && (
          <button
            className="text-sm text-blue-500 hover:underline flex items-center"
            onClick={resetFilters}
          >
            <ArchiveBoxXMarkIcon className="h-4 w-4 mr-1" />
            Xóa bộ lọc
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Star Rating Filter */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-700 mb-3 pb-2 border-b">
            Xếp hạng sao
          </h3>
          <div className="space-y-2 mt-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <div
                key={star}
                className="flex items-center cursor-pointer"
                onClick={() => toggleStarFilter(star)}
              >
                <input
                  type="checkbox"
                  id={`star-${star}`}
                  checked={filters.stars.includes(star)}
                  onChange={() => {}}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <label
                  htmlFor={`star-${star}`}
                  className="ml-2 text-sm text-gray-700 flex items-center cursor-pointer"
                >
                  {[...Array(star)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className="h-4 w-4 text-yellow-400 fill-current"
                    />
                  ))}
                  <span className="ml-1">{star === 5 ? "và cao hơn" : ""}</span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range using component */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <PriceRangeSlider
            min={minPrice}
            max={maxPrice}
            value={filters.priceRange}
            onChange={(newRange) =>
              setFilters((prev) => ({ ...prev, priceRange: newRange }))
            }
            step={100000}
          />
        </div>

        {/* Sort by price */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-700 mb-3 pb-2 border-b">
            Sắp xếp theo
          </h3>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              className={`px-3 py-1.5 border rounded-md text-sm flex items-center justify-center ${
                filters.sortByPrice === "asc"
                  ? "bg-blue-50 border-blue-300 text-blue-600"
                  : "bg-white"
              }`}
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  sortByPrice: "asc",
                }))
              }
            >
              <ArrowUpIcon className="h-4 w-4 mr-1" />
              Giá thấp nhất
            </button>
            <button
              className={`px-3 py-1.5 border rounded-md text-sm flex items-center justify-center ${
                filters.sortByPrice === "desc"
                  ? "bg-blue-50 border-blue-300 text-blue-600"
                  : "bg-white"
              }`}
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  sortByPrice: "desc",
                }))
              }
            >
              <ArrowDownIcon className="h-4 w-4 mr-1" />
              Giá cao nhất
            </button>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-700 mb-3 pb-2 border-b">
            Tiện nghi
          </h3>
          <div className="space-y-2 mt-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            {allAmenities.map((amenity) => (
              <div
                key={amenity}
                className="flex items-center cursor-pointer"
                onClick={() => toggleAmenityFilter(amenity)}
              >
                <input
                  type="checkbox"
                  id={`amenity-${amenity}`}
                  checked={filters.amenities.includes(amenity)}
                  onChange={() => {}}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <label
                  htmlFor={`amenity-${amenity}`}
                  className="ml-2 text-sm text-gray-700 cursor-pointer"
                >
                  {amenity}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile only: Close filters button */}
      {isMobile && (
        <div className="mt-6">
          <button
            onClick={onClose}
            className="w-full py-2 bg-gray-100 rounded-lg text-gray-600"
          >
            Đóng bộ lọc
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
