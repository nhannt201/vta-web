'use client';
import React, { useState } from 'react';
import { format } from 'date-fns';
import {
    AdjustmentsHorizontalIcon,
    MagnifyingGlassIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';

import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import TourFilterPanel, { TourFilterValues } from '../TourFilterPanel';
import LocationInput from '@/components/molecules/LocationInput';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import TravelersSelect from '@/components/molecules/SearchForm/TravelersSelect';
import Button from '@/components/atoms/Button';
import { formStyles } from '@/styles/formStyles';
import { tourTypes, transportationTypes } from '../TourFilterPanel';

interface MobileTourBottomNavProps {
    onSearch: (e: React.FormEvent) => void;
    initialSearchValues: {
        searchTerm: string;
        startDate: Date;
        endDate: Date;
        travelers: number;
    };
    filters: TourFilterValues;
    setFilters: React.Dispatch<React.SetStateAction<TourFilterValues>>;
    minPrice: number;
    maxPrice: number;
    activeFilterCount: number;
    resetFilters: () => void;
}

const MobileTourBottomNav: React.FC<MobileTourBottomNavProps> = ({
    onSearch,
    initialSearchValues,
    filters,
    setFilters,
    minPrice,
    maxPrice,
    activeFilterCount,
    resetFilters,
}) => {
    // States for search and filter modals
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

    // Local state for search form
    const [searchTerm, setSearchTerm] = useState(initialSearchValues.searchTerm);
    const [startDate, setStartDate] = useState(initialSearchValues.startDate);
    const [endDate, setEndDate] = useState(initialSearchValues.endDate);
    const [travelers, setTravelers] = useState(initialSearchValues.travelers);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    // Handle date change
    const handleDateChange = (start: Date, end?: Date) => {
        setStartDate(start);
        if (end) {
            setEndDate(end);
        }
    };

    // Toggle dropdown
    const toggleDropdown = (dropdown: string) => {
        if (openDropdown === dropdown) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(dropdown);
        }
    };

    // Handle search form submission
    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Update the parent's searchParams state with the local state values
        const searchEvent = {
            preventDefault: () => { },
            target: {
                searchTerm: { value: searchTerm },
                startDate: { value: format(startDate, 'yyyy-MM-dd') },
                endDate: { value: format(endDate, 'yyyy-MM-dd') },
                travelers: { value: travelers.toString() },
            },
        } as unknown as React.FormEvent;

        onSearch(searchEvent);
        setIsSearchModalOpen(false);
    };

    return (
        <>
            {/* Bottom navigation bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 shadow-lg">
                <div className="flex justify-evenly">
                    <button
                        onClick={() => setIsSearchModalOpen(true)}
                        className="flex flex-col items-center justify-center py-3 flex-1"
                    >
                        <MagnifyingGlassIcon className="h-6 w-6 text-blue-600" />
                        <span className="text-xs text-gray-600 mt-1">Tìm kiếm</span>
                    </button>

                    <button
                        onClick={() => setIsFilterModalOpen(true)}
                        className="flex flex-col items-center justify-center py-3 flex-1 relative"
                    >
                        <AdjustmentsHorizontalIcon className="h-6 w-6 text-blue-600" />
                        <span className="text-xs text-gray-600 mt-1">Bộ lọc</span>
                        {activeFilterCount > 0 && (
                            <span className="absolute top-1.5 right-1/3 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                {activeFilterCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Search modal */}
            <SlideUpModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
                title="Tìm kiếm tour"
                height="tall"
            >
                <div className="p-4">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex flex-col space-y-4"
                    >
                        {/* Tour destination input */}
                        <div>
                            <LocationInput
                                id="mobile-tour-destination"
                                value={searchTerm}
                                onChange={setSearchTerm}
                                placeholder="Bạn muốn du lịch đến đâu?"
                                labelText="Điểm đến"
                            />
                        </div>

                        {/* Date picker */}
                        <div className="relative">
                            <DateRangePicker
                                mode="range"
                                startDate={startDate}
                                endDate={endDate}
                                onChange={handleDateChange}
                                minDate={new Date()}
                                startPlaceholder="Ngày bắt đầu"
                                endPlaceholder="Ngày kết thúc"
                            />
                        </div>

                        {/* Travelers */}
                        <div className="relative">
                            <TravelersSelect
                                travelers={travelers}
                                onChange={setTravelers}
                                label="Du khách"
                                isMobileView={true}
                                isOpen={openDropdown === 'travelers'}
                                onToggle={() => toggleDropdown('travelers')}
                                maxTravelers={20}
                            />
                        </div>

                        {/* Submit button */}
                        <div className="pt-2">
                            <Button
                                type="submit"
                                fullWidth
                                className={formStyles.searchButton}
                            >
                                <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                                Tìm kiếm
                            </Button>
                        </div>
                    </form>
                </div>
            </SlideUpModal>

            {/* Filter modal */}
            <SlideUpModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                title="Bộ lọc tìm kiếm"
                height="tall"
            >
                <div className="p-4 pb-safe-area-inset">
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={() => {
                                resetFilters();
                                setIsFilterModalOpen(false);
                            }}
                            className="text-sm text-blue-600"
                        >
                            Đặt lại
                        </button>
                    </div>

                    <TourFilterPanel
                        filters={filters}
                        setFilters={setFilters}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        activeFilterCount={activeFilterCount}
                        resetFilters={resetFilters}
                    />

                    {/* Apply button at bottom */}
                    <div className="sticky bottom-0 left-0 right-0 bg-white pt-3 pb-4 mt-4 border-t border-gray-200">
                        <Button
                            onClick={() => setIsFilterModalOpen(false)}
                            fullWidth
                            className={formStyles.searchButton}
                        >
                            Áp dụng
                        </Button>
                    </div>
                </div>
            </SlideUpModal>
        </>
    );
};

export default MobileTourBottomNav;
