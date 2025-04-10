'use client';
import React from 'react';
import TourFilterPanel, { TourFilterValues } from '@/components/templates/TourSearchTemplate/TourFilterPanel';

interface MobileTourFilterPanelProps {
    filters: TourFilterValues;
    setFilters: React.Dispatch<React.SetStateAction<TourFilterValues>>;
    minPrice: number;
    maxPrice: number;
    activeFilterCount: number;
    resetFilters: () => void;
    onClose: () => void;
}

const MobileTourFilterPanel: React.FC<MobileTourFilterPanelProps> = ({
    filters,
    setFilters,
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
                <TourFilterPanel
                    filters={filters}
                    setFilters={setFilters}
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    activeFilterCount={activeFilterCount}
                    resetFilters={resetFilters}
                    className="border-0 p-0 rounded-none shadow-none"
                    isMobileView={true}
                />
            </div>

            {/* Bottom action buttons */}
            <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
                <div className="flex gap-3">
                    <button
                        onClick={() => {
                            resetFilters();
                            onClose();
                        }}
                        className="flex-1 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg"
                    >
                        <div className="flex items-center justify-center">Xóa bộ lọc</div>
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

export default MobileTourFilterPanel;
