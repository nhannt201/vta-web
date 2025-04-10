'use client';
import React, { useState, useEffect, Suspense, useMemo, useCallback } from 'react';
import { ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline';
import dynamic from 'next/dynamic';

// Import custom hooks
import useHotelSearchParams from './useHotelSearchParams';
import useHotelFiltering from './useHotelFiltering';

// Import data and types
import { mockHotelData } from '@/data/mock/hotels';
import { HotelContent } from '@/types/content';
import { accommodationTypes } from '@/config/site';
import useModalStore from '@/store/useModalStore';

// Import non-dynamic components
import ExploreStays from '@/components/templates/HotelDetailTemplate/ExploreStays';
import ItemCountText from '@/components/atoms/ItemCountText';

// Import skeleton components for fallback
import HotelCardSkeleton from './HotelCardSkeleton';
import SearchHotelSkeleton from './SearchHotelSkeleton';
import HotelFilterPanelSkeleton from './HotelFilterPanelSkeleton';
import MobileHotelBottomNav from './MobileHotelBottomNav';

// Dynamic imports with skeletons
const HotelCard = dynamic(() => import('./HotelCard'), { ssr: false, loading: () => <HotelCardSkeleton /> });
const HotelFilterPanel = dynamic(() => import('./HotelFilterPanel'), { ssr: false, loading: () => <HotelFilterPanelSkeleton /> });
const SearchHotel = dynamic(() => import('./SearchHotel'), { ssr: false, loading: () => <SearchHotelSkeleton /> });
const HotelPreviewModal = dynamic(() => import('./HotelPreviewModal'), { ssr: false, loading: () => <HotelCardSkeleton /> });

// Main component
const HotelSearchTemplate = () => {
  const { setModalOpen, setButtonsPosition } = useModalStore();
  const { parseSearchParams } = useHotelSearchParams();

  // Get all hotels data
  const hotels = useMemo(() =>
    mockHotelData.filter(item => item.contentType === 'hotel') as HotelContent[],
    []);

  // Calculate price range for filters
  const minPrice = useMemo(() => Math.min(...hotels.map(h => h.priceRange.min)), [hotels]);
  const maxPrice = useMemo(() => Math.max(...hotels.map(h => h.priceRange.max)), [hotels]);

  // Extract all unique amenities for filters
  const allAmenities = useMemo(() =>
    Array.from(new Set(hotels.flatMap(hotel => hotel.amenities))).sort(),
    [hotels]);

  // Initialize hotel filtering hooks
  const {
    filters,
    setFilters,
    appliedSearchTerm,
    setAppliedSearchTerm,
    setSearchParamsState,
    setAppliedSearchParams,
    activeFilterCount,
    resetFilters,
    filterHotels,
  } = useHotelFiltering(minPrice, maxPrice);

  // Modal and preview state
  const [previewHotel, setPreviewHotel] = useState<HotelContent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mobile view detection
  const [isMobileView, setIsMobileView] = useState(false);

  // Filtered hotels result
  const filteredHotels = useMemo(() => filterHotels(hotels), [filterHotels, hotels]);

  // Initialize from URL search parameters
  useEffect(() => {
    const { parsedParams } = parseSearchParams();

    // Set initial search term and filters
    setAppliedSearchTerm(parsedParams.searchTerm);

    setFilters(prev => ({
      ...prev,
      priceRange: [minPrice, maxPrice],
      type: parsedParams.type
    }));

    // Set search parameters
    const initialSearchParams = {
      checkInDate: parsedParams.checkInDate,
      checkOutDate: parsedParams.checkOutDate,
      roomCount: parsedParams.roomCount,
      guestCount: parsedParams.guestCount,
    };

    setSearchParamsState(initialSearchParams);
    setAppliedSearchParams(initialSearchParams);
  }, [parseSearchParams, minPrice, maxPrice, setFilters, setAppliedSearchTerm, setSearchParamsState, setAppliedSearchParams]);

  // Check for mobile view
  useEffect(() => {
    const checkScreenSize = () => {
      const isMobile = window.innerWidth <= 1024;
      setIsMobileView(isMobile);
      setButtonsPosition(isMobile ? 'top' : 'bottom');
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, [setButtonsPosition]);

  // Handle search form submission - simplified, as most logic is now in SearchHotel
  const handleSearch = useCallback(() => {
    // No need for additional logic here as it's now in SearchHotel
  }, []);

  // Handle opening quick view modal
  const handleQuickView = useCallback((hotel: HotelContent) => {
    setPreviewHotel(hotel);
    setIsModalOpen(true);
  }, []);

  // Navigate to previous/next hotel in preview modal
  const handlePreviousHotel = useCallback(() => {
    if (!previewHotel) return;

    const currentIndex = filteredHotels.findIndex(h => h.id === previewHotel.id);
    if (currentIndex > 0) {
      setPreviewHotel(filteredHotels[currentIndex - 1]);
    }
  }, [previewHotel, filteredHotels]);

  const handleNextHotel = useCallback(() => {
    if (!previewHotel) return;

    const currentIndex = filteredHotels.findIndex(h => h.id === previewHotel.id);
    if (currentIndex < filteredHotels.length - 1) {
      setPreviewHotel(filteredHotels[currentIndex + 1]);
    }
  }, [previewHotel, filteredHotels]);

  // Handle resetting filters
  const handleResetFilters = useCallback(() => {
    resetFilters();
    setAppliedSearchTerm('');
  }, [resetFilters, setAppliedSearchTerm]);

  return (
    <div className="min-h-screen">
      <div className="container mx-auto py-6 px-4">
        {/* Search section - only show on non-mobile */}
        {!isMobileView && (
          <div className="mb-8 bg-white p-4 rounded-xl shadow-md border border-gray-200">
            {/* Pass minimal props to SearchHotel */}
            <SearchHotel
              minPrice={minPrice}
              maxPrice={maxPrice}
              onSearch={handleSearch}
            />
          </div>
        )}

        <div className="lg:flex gap-6">
          {/* Filter sidebar - hidden on mobile */}
          {!isMobileView && (
            <div className="lg:w-1/4 mb-6 lg:mb-0">

              <HotelFilterPanel
                filters={filters}
                setFilters={setFilters}
                allAmenities={allAmenities}
                availableAccommodationTypes={accommodationTypes}
                minPrice={minPrice}
                maxPrice={maxPrice}
                activeFilterCount={activeFilterCount}
                resetFilters={handleResetFilters}
              />

            </div>
          )}

          {/* Hotel list */}
          <div className={isMobileView ? 'w-full' : 'lg:w-3/4'}>
            <div className="bg-white pb-4">
              <div className="flex justify-between items-center">
                <ItemCountText
                  count={filteredHotels.length}
                  searchTerm={appliedSearchTerm}
                  activeFilterCount={activeFilterCount}
                  itemNoun="khách sạn"
                />
              </div>
            </div>

            {filteredHotels.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredHotels.map(hotel => (

                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    onQuickView={handleQuickView}
                  />

                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl p-8 text-center shadow-md">
                <div className="max-w-md mx-auto">
                  <ArchiveBoxXMarkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Không tìm thấy khách sạn phù hợp
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Không có khách sạn nào phù hợp với tiêu chí tìm kiếm của
                    bạn. Vui lòng thử lại với các tiêu chí khác.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Xóa bộ lọc
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Explore Stays Section */}
        <Suspense fallback={<div className="mt-12 animate-pulse">
          <div className="h-10 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-gray-100 h-64 rounded-lg"></div>
            ))}
          </div>
        </div>}>
          <ExploreStays />
        </Suspense>
      </div>

      {/* Hotel Preview Modal */}
      <Suspense fallback={null}>
        <HotelPreviewModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setModalOpen(false);
          }}
          hotel={previewHotel}
          hotels={filteredHotels}
          onPrevious={handlePreviousHotel}
          onNext={handleNextHotel}
        />
      </Suspense>

      {/* Mobile Bottom Navigation - only visible on mobile screens */}
      {isMobileView && (
        <MobileHotelBottomNav
          filters={filters}
          setFilters={setFilters}
          allAmenities={allAmenities}
          availableAccommodationTypes={accommodationTypes}
          minPrice={minPrice}
          maxPrice={maxPrice}
          activeFilterCount={activeFilterCount}
          resetFilters={handleResetFilters}
        />
      )}

      {/* Custom scrollbar styles */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #ddd;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #ccc;
        }
      `}</style>
    </div>
  );
};

export default HotelSearchTemplate;
