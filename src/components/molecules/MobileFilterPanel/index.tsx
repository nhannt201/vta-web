import React from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import FilterPanel, { FilterValues } from "@/components/molecules/FilterPanel";
import { Dispatch, SetStateAction } from "react";

interface MobileFilterPanelProps {
  filters: FilterValues;
  setFilters: Dispatch<SetStateAction<FilterValues>>;
  allAmenities: string[];
  minPrice: number;
  maxPrice: number;
  activeFilterCount: number;
  resetFilters: () => void;
  onClose: () => void;
}

const MobileFilterPanel: React.FC<MobileFilterPanelProps> = ({
  filters,
  setFilters,
  allAmenities,
  minPrice,
  maxPrice,
  activeFilterCount,
  resetFilters,
  onClose,
}) => {
  // Handle applying filters and closing
  const handleApplyFilters = () => {
    onClose();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Filter content */}
      <div className="flex-grow overflow-y-auto p-4">
        <FilterPanel
          filters={filters}
          setFilters={setFilters}
          allAmenities={allAmenities}
          minPrice={minPrice}
          maxPrice={maxPrice}
          activeFilterCount={activeFilterCount}
          resetFilters={resetFilters}
          showResetButton={false}
          className="border-0 p-0 rounded-none"
          isMobileView={true}
        />
      </div>

      {/* Bottom action buttons */}
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <div className="flex gap-3">
          <button
            onClick={resetFilters}
            className="flex-1 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg"
          >
            <div className="flex items-center justify-center">
              <XMarkIcon className="h-5 w-5 mr-1" />
              Xóa bộ lọc
            </div>
          </button>
          <button
            onClick={handleApplyFilters}
            className="flex-1 py-3 bg-blue-600 text-white font-medium rounded-lg"
          >
            Áp dụng
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileFilterPanel;
