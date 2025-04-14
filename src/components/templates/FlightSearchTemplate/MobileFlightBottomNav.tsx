'use client';
import React, { useState, useEffect } from 'react';
import {
    AdjustmentsHorizontalIcon,
    MagnifyingGlassIcon,
    PhoneIcon
} from '@heroicons/react/24/outline';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import useModalStore from '@/store/useModalStore';
import { FlightFilterValues } from './index';
import FlightFilterPanel from './FlightFilterPanel';
import SearchFlight from './SearchFlight';
import { Airline, Aircraft, GeoCode } from '@/types/flight';

interface MobileFlightBottomNavProps {
    filters: FlightFilterValues;
    setFilters: React.Dispatch<React.SetStateAction<FlightFilterValues>>;
    allAirlines: string[];
    minPrice: number;
    maxPrice: number;
    activeFilterCount: number;
    resetFilters: () => void;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    searchParams: {
        origin: string;
        destination: string;
        departureDate: Date;
        returnDate?: Date;
        passengers: number;
        tripType: 'oneWay' | 'roundTrip';
    };
    setSearchParams: React.Dispatch<React.SetStateAction<{
        origin: string;
        destination: string;
        departureDate: Date;
        returnDate?: Date;
        passengers: number;
        tripType: 'oneWay' | 'roundTrip';
    }>>;
    applySearch: () => void;
    airlines?: Airline[]; // Airline information from API
    listAircraft?: Aircraft[]; // Aircraft information from API
    geoCodeList?: GeoCode[]; // GeoCode information from API
}

const MobileFlightBottomNav: React.FC<MobileFlightBottomNavProps> = ({
    filters,
    setFilters,
    allAirlines,
    minPrice,
    maxPrice,
    activeFilterCount,
    resetFilters,
    searchParams,
    setSearchParams,
    applySearch,
    airlines = [], // Add default empty array
}) => {
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

    const setModalOpen = useModalStore(state => state.setModalOpen);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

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
    const handleContactClick = () => {
        useModalStore.getState().openContactMenu();
    };

    return (
        <>
            {/* Mobile Bottom Nav */}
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
            </div>            {/* Search Modal */}            <SlideUpModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
                title="Tìm kiếm chuyến bay"
                height="tall"
            >
                <SearchFlight
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                    applySearch={() => {
                        applySearch();
                        setIsSearchModalOpen(false);
                    }}
                    isMobileView={true}
                />
            </SlideUpModal>            {/* Filter Modal */}
            <SlideUpModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                title="Bộ lọc tìm kiếm"
                height="tall"
            >
                <div className="flex flex-col h-full">
                    <div className="flex-1 overflow-y-auto pb-16">
                        <FlightFilterPanel
                            filters={filters}
                            setFilters={setFilters}
                            allAirlines={allAirlines}
                            airlines={airlines} // Pass airlines prop
                            minPrice={minPrice}
                            maxPrice={maxPrice}
                            activeFilterCount={activeFilterCount}
                            resetFilters={resetFilters}
                            isMobileView={true}
                        />
                    </div>

                    <div className="fixed bottom-0 left-0 right-0 p-4 flex gap-3 bg-white border-t border-gray-200 shadow-md">
                        <button
                            onClick={resetFilters}
                            className="flex-1 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                        >
                            Đặt lại
                        </button>
                        <button
                            onClick={() => setIsFilterModalOpen(false)}
                            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium transition-colors"
                        >
                            Áp dụng bộ lọc
                        </button>
                    </div>
                </div>
            </SlideUpModal>
        </>
    );
};

export default MobileFlightBottomNav;
