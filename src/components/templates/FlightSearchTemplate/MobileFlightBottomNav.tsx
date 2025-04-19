'use client';
import React, { useState, useEffect } from 'react';
import {
    AdjustmentsHorizontalIcon,
    MagnifyingGlassIcon,
    PhoneIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion'; // Import motion from framer-motion
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { FlightSearchParams } from './index';
import FlightFilterPanel from './FlightFilterPanel';
import SearchFlight from './SearchFlight';
import { Airline } from '@/types/flight';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/shallow';
import useModalStore from '@/store/useModalStore';

interface MobileFlightBottomNavProps {
    searchParams: FlightSearchParams;
    airlines: Airline[];
}

const MobileFlightBottomNav: React.FC<MobileFlightBottomNavProps> = ({
    searchParams,
    airlines
}) => {
    // Get filter state from store
    const { activeFilterCount } = useFlightFilterStore(useShallow(state => ({
        activeFilterCount: state.activeFilterCount
    })));

    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

    const setModalOpen = useModalStore(state => state.setModalOpen);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    useEffect(() => {
        setModalOpen(isSearchModalOpen || isFilterModalOpen);
    }, [setModalOpen, isFilterModalOpen, isSearchModalOpen]);

    // Hide fixed buttons when this component is mounted
    useEffect(() => {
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

    return (
        <>
            {/* Mobile Bottom Nav */}
            <motion.div
                className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-lg z-40"
                style={{ height: '64px' }}
                initial={{ y: 100 }} // Start position below the screen
                animate={{ y: 0 }} // End position at normal position
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    duration: 0.4
                }}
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
            </motion.div>

            {/* Search Modal */}
            <SlideUpModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
                title="Tìm chuyến bay"
                showCloseButton={true}
                height="tall"
            >
                <div className="pb-4">
                    <SearchFlight
                        searchParams={searchParams}
                        onClose={() => setIsSearchModalOpen(false)}
                    />
                </div>
            </SlideUpModal>

            {/* Filter Modal */}
            <SlideUpModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                title="Bộ lọc tìm kiếm"
                showCloseButton={true}
                height="tall"
            >
                <div className="pb-4">
                    <FlightFilterPanel
                        airlines={airlines}
                        onClose={() => setIsFilterModalOpen(false)}
                    />
                </div>
            </SlideUpModal>
        </>
    );
};

export default MobileFlightBottomNav;
