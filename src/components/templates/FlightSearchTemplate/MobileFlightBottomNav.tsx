'use client';
import React, { useState } from 'react';
import {
    AdjustmentsHorizontalIcon,
    MagnifyingGlassIcon,
    XMarkIcon
} from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import { FlightFilterValues } from './index';
import FlightFilterPanel from './FlightFilterPanel';
import SearchFlight from './SearchFlight';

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
}

const MobileFlightBottomNav: React.FC<MobileFlightBottomNavProps> = ({
    filters,
    setFilters,
    allAirlines,
    minPrice,
    maxPrice,
    activeFilterCount,
    resetFilters,
    searchTerm,
    setSearchTerm,
    searchParams,
    setSearchParams,
    applySearch
}) => {
    const [showFilters, setShowFilters] = useState(false);
    const [showSearch, setShowSearch] = useState(false);

    const handleFiltersClose = () => {
        setShowFilters(false);
    };

    const handleSearchClose = () => {
        setShowSearch(false);
    };

    return (
        <>
            {/* Fixed bottom navigation bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white shadow-md border-t border-gray-200 z-40">
                <div className="flex justify-between items-center h-14">
                    <button
                        onClick={() => setShowSearch(true)}
                        className="flex-1 h-full flex flex-col items-center justify-center"
                    >
                        <MagnifyingGlassIcon className="h-5 w-5 text-gray-600" />
                        <span className="text-xs mt-1 text-gray-600">Tìm kiếm</span>
                    </button>

                    <button
                        onClick={() => setShowFilters(true)}
                        className="flex-1 h-full flex flex-col items-center justify-center relative"
                    >
                        <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-600" />
                        <span className="text-xs mt-1 text-gray-600">Bộ lọc</span>
                        {activeFilterCount > 0 && (
                            <span className="absolute top-1 right-6 h-5 w-5 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">
                                {activeFilterCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Filter Panel */}
            <AnimatePresence>
                {showFilters && (
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 30 }}
                        className="fixed inset-0 bg-white z-50 flex flex-col"
                    >
                        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                            <h2 className="text-lg font-medium">Bộ lọc</h2>
                            <button
                                onClick={handleFiltersClose}
                                className="p-1 rounded-full hover:bg-gray-200"
                            >
                                <XMarkIcon className="h-6 w-6 text-gray-600" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4">
                            <FlightFilterPanel
                                filters={filters}
                                setFilters={setFilters}
                                allAirlines={allAirlines}
                                minPrice={minPrice}
                                maxPrice={maxPrice}
                                activeFilterCount={activeFilterCount}
                                resetFilters={resetFilters}
                            />
                        </div>

                        <div className="p-4 border-t border-gray-200">
                            <button
                                onClick={() => {
                                    handleFiltersClose();
                                }}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                            >
                                Áp dụng bộ lọc
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Search Panel */}
            <AnimatePresence>
                {showSearch && (
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 30 }}
                        className="fixed inset-0 bg-white z-50 flex flex-col"
                    >
                        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                            <h2 className="text-lg font-medium">Tìm chuyến bay</h2>
                            <button
                                onClick={handleSearchClose}
                                className="p-1 rounded-full hover:bg-gray-200"
                            >
                                <XMarkIcon className="h-6 w-6 text-gray-600" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4">
                            <SearchFlight
                                minPrice={minPrice}
                                maxPrice={maxPrice}
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                                searchParams={searchParams}
                                setSearchParams={setSearchParams}
                                applySearch={applySearch}
                            />
                        </div>

                        <div className="p-4 border-t border-gray-200">
                            <button
                                onClick={() => {
                                    applySearch();
                                    handleSearchClose();
                                }}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                            >
                                Tìm kiếm
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Extra padding for content not to be hidden under the bottom nav */}
            <div className="h-14"></div>
        </>
    );
};

export default MobileFlightBottomNav;
