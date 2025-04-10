'use client';
import React, { useEffect, useState } from 'react';
import {
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import MobileHotelSearchPanel from '@/components/molecules/MobileHotelSearchPanel';
import MobileHotelFilterPanel from '@/components/molecules/MobileHotelFilterPanel';
import { FilterValues } from '@/components/molecules/HotelFilterPanel';
import { Dispatch, SetStateAction } from 'react';
import useModalStore from '@/store/useModalStore';
import { AccommodationType } from '@/config/site';

interface MobileHotelBottomNavProps {
  onSearch: (e: React.FormEvent) => void;
  initialSearchValues: {
    searchTerm: string;
    checkInDate: Date;
    checkOutDate: Date;
    roomCount: number;
    guestCount: number;
  };
  filters: FilterValues;
  setFilters: Dispatch<SetStateAction<FilterValues>>;
  allAmenities: string[];
  availableAccommodationTypes?: AccommodationType[]; // Add this prop
  minPrice: number;
  maxPrice: number;
  activeFilterCount: number;
  resetFilters: () => void;
}

const MobileHotelBottomNav: React.FC<MobileHotelBottomNavProps> = ({
  onSearch,
  initialSearchValues,
  filters,
  setFilters,
  allAmenities,
  availableAccommodationTypes, // Use this prop
  minPrice,
  maxPrice,
  activeFilterCount,
  resetFilters,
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

  // Handle contact button click - show the fixed buttons menu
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
      </div>

      {/* Search Modal */}
      <SlideUpModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        title="Tìm kiếm khách sạn"
        height="tall"
      >
        <MobileHotelSearchPanel
          initialValues={initialSearchValues}
          onSearch={e => {
            onSearch(e);
            setIsSearchModalOpen(false);
          }}
        />
      </SlideUpModal>

      {/* Filter Modal */}
      <SlideUpModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Bộ lọc tìm kiếm"
        height="tall"
      >
        <MobileHotelFilterPanel
          filters={filters}
          setFilters={setFilters}
          allAmenities={allAmenities}
          availableAccommodationTypes={availableAccommodationTypes} // Pass the prop here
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

export default MobileHotelBottomNav;
