'use client';
import React, { useState } from 'react';
import {
    AdjustmentsHorizontalIcon,
    MagnifyingGlassIcon,
    PhoneIcon
} from '@heroicons/react/24/outline';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { FlightSearchParams } from './index';
import FlightFilterPanel from './FlightFilterPanel';
import SearchFlight from './SearchFlight';
import { Airline, Aircraft, GeoCode } from '@/types/flight';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/shallow';

interface MobileFlightBottomNavProps {
    allAirlines: string[];
    searchParams: FlightSearchParams;
    setSearchParams: React.Dispatch<React.SetStateAction<FlightSearchParams>>;
    airlines: Airline[];
    listAircraft?: Aircraft[];  // Made optional since it's not used in the component
    geoCodeList?: GeoCode[];    // Made optional since it's not used in the component
}

const MobileFlightBottomNav: React.FC<MobileFlightBottomNavProps> = ({
    allAirlines,
    searchParams,
    setSearchParams,
    airlines
}) => {
    // Get filter state from store
    const { activeFilterCount } = useFlightFilterStore(useShallow(state => ({
        activeFilterCount: state.activeFilterCount
    })));

    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

    const handleCall = () => {
        window.location.href = 'tel:+84888888888';
    };

    return (
        <>
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
                <div className="grid grid-cols-3 h-14">
                    <button
                        onClick={() => setIsFilterModalOpen(true)}
                        className="flex flex-col items-center justify-center space-y-1 relative"
                    >
                        <AdjustmentsHorizontalIcon className="h-6 w-6 text-gray-600" />
                        <span className="text-xs text-gray-600">Lọc</span>
                        {activeFilterCount > 0 && (
                            <span className="absolute top-0 right-1/3 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {activeFilterCount}
                            </span>
                        )}
                    </button>
                    <button
                        onClick={() => setIsSearchModalOpen(true)}
                        className="flex flex-col items-center justify-center space-y-1"
                    >
                        <MagnifyingGlassIcon className="h-6 w-6 text-gray-600" />
                        <span className="text-xs text-gray-600">Tìm kiếm</span>
                    </button>
                    <button
                        onClick={handleCall}
                        className="flex flex-col items-center justify-center space-y-1"
                    >
                        <PhoneIcon className="h-6 w-6 text-gray-600" />
                        <span className="text-xs text-gray-600">Gọi hỗ trợ</span>
                    </button>
                </div>
            </div>

            {/* Filter modal for mobile */}
            <SlideUpModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                title="Bộ lọc tìm kiếm"
                showCloseButton={true}
                height="tall"
                showDragHandle={true}
            >
                <div className="pb-4">
                    <FlightFilterPanel
                        allAirlines={allAirlines}
                        airlines={airlines}
                        isMobileView={true}
                    />
                </div>
            </SlideUpModal>

            {/* Search modal for mobile */}
            <SlideUpModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
                title="Tìm chuyến bay"
                showCloseButton={true}
                height="tall"
                showDragHandle={true}
            >
                <div className="pb-4">
                    <SearchFlight
                        searchParams={searchParams}
                        setSearchParams={setSearchParams}
                    />
                </div>
            </SlideUpModal>
        </>
    );
};

export default MobileFlightBottomNav;
