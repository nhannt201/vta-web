'use client';
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import {
    AdjustmentsHorizontalIcon,
    MagnifyingGlassIcon,
    PhoneIcon,
} from '@heroicons/react/24/outline';

import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import LocationInput from '@/components/molecules/LocationInput';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import TravelersSelect from '@/components/molecules/SearchForm/TravelersSelect';
import Button from '@/components/atoms/Button';
import { formStyles } from '@/styles/formStyles';
import useModalStore from '@/store/useModalStore';
import MobileTourFilterPanel from '@/components/molecules/MobileTourFilterPanel';
import { TourFilterValues } from '../TourFilterPanel';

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

    // Get modal states from store
    const setModalOpen = useModalStore(state => state.setModalOpen);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    // Update modal state when modals open/close
    useEffect(() => {
        setModalOpen(isSearchModalOpen || isFilterModalOpen);
    }, [setModalOpen, isFilterModalOpen, isSearchModalOpen]);

    // Hide fixed buttons when this component is mounted
    useEffect(() => {
        // Hide fixed buttons when this component is mounted
        setShowFixedButtons(false);

        return () => {
            // Reset when unmounted
            setShowFixedButtons(true);
        };
    }, [setShowFixedButtons]);

    // Handle contact button click - show the fixed buttons menu
    const handleContactClick = () => {
        useModalStore.getState().openContactMenu();
    };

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
            {/* Bottom navigation bar - Updated to match MobileHotelBottomNav style */}
            <div
                className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-lg z-40"
                style={{ height: '64px' }}
            >
                <div className="grid grid-cols-3 divide-x divide-gray-700 h-full">
                    {/* Search Button */}
                    <button
                        onClick={() => setIsSearchModalOpen(true)}
                        className="flex flex-col items-center justify-center py-1 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                    >
                        <MagnifyingGlassIcon className="h-5 w-5 mb-1 text-white" />
                        <span className="font-medium text-xs">Tìm kiếm</span>
                    </button>

                    {/* Filter Button */}
                    <button
                        onClick={() => setIsFilterModalOpen(true)}
                        className="flex flex-col items-center justify-center py-1 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors relative"
                    >
                        <div className="relative">
                            <AdjustmentsHorizontalIcon className="h-5 w-5 mb-1 text-white" />
                            {activeFilterCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center text-[10px]">
                                    {activeFilterCount}
                                </span>
                            )}
                        </div>
                        <span className="font-medium text-xs">Bộ lọc</span>
                    </button>

                    {/* Contact Button */}
                    <button
                        onClick={handleContactClick}
                        className="flex flex-col items-center justify-center py-1 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                    >
                        <PhoneIcon className="h-5 w-5 mb-1 text-white" />
                        <span className="font-medium text-xs">Liên hệ</span>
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

            {/* Filter Modal - Fixed extra text */}
            <SlideUpModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                title="Bộ lọc tìm kiếm"
                height="tall"
            >
                <MobileTourFilterPanel
                    filters={filters}
                    setFilters={setFilters}
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    activeFilterCount={activeFilterCount}
                    resetFilters={resetFilters}
                    onClose={() => setIsFilterModalOpen(false)}
                />
            </SlideUpModal>
        </>
    );
};

export default MobileTourBottomNav;
