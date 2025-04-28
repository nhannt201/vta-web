// 'use client';
// import React, { useState, useEffect, Suspense, useMemo, useCallback, lazy } from 'react';
// import { ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline';

// // Import custom hooks
// import useHotelSearchParams from './useHotelSearchParams';
// import useHotelFiltering from './useHotelFiltering';

// // Import data and types
// import { mockHotelData } from '@/data/mock/hotels';
// import { HotelContent } from '@/types/content';
// import { accommodationTypes } from '@/config/site';
// import useModalStore from '@/store/useModalStore';

// // Import non-dynamic components
// import ItemCountText from '@/components/atoms/ItemCountText';

// // Import skeleton components for fallback
// import SearchHotelSkeleton from './SearchHotelSkeleton';
// import HotelFilterPanelSkeleton from './HotelFilterPanelSkeleton';
// import HotelListSkeleton from './HotelListSkeleton';
// import MobileHotelBottomNav from './MobileHotelBottomNav';
// import HotelPreviewModal from './HotelPreviewModal';

// // Lazy load components instead of using dynamic imports
// const ExploreStays = lazy(() => import('@/components/templates/HotelDetailTemplate/ExploreStays'));
// const HotelFilterPanel = lazy(() => import('./HotelFilterPanel'));
// const SearchHotel = lazy(() => import('./SearchHotel'));
// const HotelList = lazy(() => import('./HotelList'));

// // Main component
// const HotelSearchTemplate = () => {
//   const { setModalOpen, setButtonsPosition } = useModalStore();
//   const { parseSearchParams } = useHotelSearchParams();

//   // Get all hotels data
//   const hotels = useMemo(() =>
//     mockHotelData.filter(item => item.contentType === 'hotel') as HotelContent[],
//     []);

//   // Calculate price range for filters
//   const minPrice = useMemo(() => Math.min(...hotels.map(h => h.priceRange.min)), [hotels]);
//   const maxPrice = useMemo(() => Math.max(...hotels.map(h => h.priceRange.max)), [hotels]);

//   // Extract all unique amenities for filters
//   const allAmenities = useMemo(() =>
//     Array.from(new Set(hotels.flatMap(hotel => hotel.amenities))).sort(),
//     [hotels]);

//   // Initialize hotel filtering hooks
//   const {
//     filters,
//     setFilters,
//     appliedSearchTerm,
//     setAppliedSearchTerm,
//     setSearchParamsState,
//     setAppliedSearchParams,
//     activeFilterCount,
//     resetFilters,
//     filterHotels,
//   } = useHotelFiltering(minPrice, maxPrice);

//   // Modal and preview state
//   const [previewHotel, setPreviewHotel] = useState<HotelContent | null>(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   // Mobile view detection
//   const [isMobileView, setIsMobileView] = useState(false);
//   // Performance optimization: prevent layout shifts with initial status
//   const [isClient, setIsClient] = useState(false);

//   // Filtered hotels result
//   const filteredHotels = useMemo(() => filterHotels(hotels), [filterHotels, hotels]);

//   // Initialize from URL search parameters
//   useEffect(() => {
//     const { parsedParams } = parseSearchParams();

//     // Set initial search term and filters
//     setAppliedSearchTerm(parsedParams.searchTerm);

//     setFilters(prev => ({
//       ...prev,
//       priceRange: [minPrice, maxPrice],
//       type: parsedParams.type
//     }));

//     // Set search parameters
//     const initialSearchParams = {
//       checkInDate: parsedParams.checkInDate,
//       checkOutDate: parsedParams.checkOutDate,
//       roomCount: parsedParams.roomCount,
//       guestCount: parsedParams.guestCount,
//     };

//     setSearchParamsState(initialSearchParams);
//     setAppliedSearchParams(initialSearchParams);
//   }, [parseSearchParams, minPrice, maxPrice, setFilters, setAppliedSearchTerm, setSearchParamsState, setAppliedSearchParams]);

//   // Check for mobile view - run once on client
//   useEffect(() => {
//     setIsClient(true);
//     const checkScreenSize = () => {
//       const isMobile = window.innerWidth <= 1024;
//       setIsMobileView(isMobile);
//       setButtonsPosition(isMobile ? 'top' : 'bottom');
//     };

//     checkScreenSize();
//     window.addEventListener('resize', checkScreenSize);
//     return () => window.removeEventListener('resize', checkScreenSize);
//   }, [setButtonsPosition]);

//   // Handle opening quick view modal
//   const handleQuickView = useCallback((hotel: HotelContent) => {
//     setPreviewHotel(hotel);
//     setIsModalOpen(true);
//     setModalOpen(true);
//   }, [setModalOpen]);

//   // Navigate to previous/next hotel in preview modal
//   const handlePreviousHotel = useCallback(() => {
//     if (!previewHotel) return;

//     const currentIndex = filteredHotels.findIndex(h => h.id === previewHotel.id);
//     if (currentIndex > 0) {
//       setPreviewHotel(filteredHotels[currentIndex - 1]);
//     }
//   }, [previewHotel, filteredHotels]);

//   const handleNextHotel = useCallback(() => {
//     if (!previewHotel) return;

//     const currentIndex = filteredHotels.findIndex(h => h.id === previewHotel.id);
//     if (currentIndex < filteredHotels.length - 1) {
//       setPreviewHotel(filteredHotels[currentIndex + 1]);
//     }
//   }, [previewHotel, filteredHotels]);

//   // Handle resetting filters
//   const handleResetFilters = useCallback(() => {
//     resetFilters();
//     setAppliedSearchTerm('');
//   }, [resetFilters, setAppliedSearchTerm]);

//   // Handle modal close
//   const handleModalClose = useCallback(() => {
//     setIsModalOpen(false);
//     setModalOpen(false);
//   }, [setModalOpen]);

//   // Empty hotel results component
//   const EmptyHotelResults = () => (
//     <div className="bg-white rounded-xl p-8 text-center shadow-md">
//       <div className="max-w-md mx-auto">
//         <ArchiveBoxXMarkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//         <h3 className="text-lg font-medium text-gray-900 mb-2">
//           Không tìm thấy khách sạn phù hợp
//         </h3>
//         <p className="text-gray-500 mb-6">
//           Không có khách sạn nào phù hợp với tiêu chí tìm kiếm của
//           bạn. Vui lòng thử lại với các tiêu chí khác.
//         </p>
//         <button
//           onClick={handleResetFilters}
//           className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//         >
//           Xóa bộ lọc
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen">
//       <div className="container mx-auto py-6 px-4">
//         {/* Only render UI components that depend on client state when we're on client */}
//         {isClient && !isMobileView && (
//           <div className="mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
//             <Suspense fallback={<SearchHotelSkeleton />}>
//               <SearchHotel
//                 minPrice={minPrice}
//                 maxPrice={maxPrice}
//               />
//             </Suspense>
//           </div>
//         )}

//         <div className="lg:flex gap-6">
//           {/* Filter sidebar - hidden on mobile */}
//           {isClient && !isMobileView && (
//             <div className="lg:w-1/4 mb-6 lg:mb-0">
//               <Suspense fallback={<HotelFilterPanelSkeleton />}>
//                 <HotelFilterPanel
//                   filters={filters}
//                   setFilters={setFilters}
//                   allAmenities={allAmenities}
//                   availableAccommodationTypes={accommodationTypes}
//                   minPrice={minPrice}
//                   maxPrice={maxPrice}
//                   activeFilterCount={activeFilterCount}
//                   resetFilters={handleResetFilters}
//                 />
//               </Suspense>
//             </div>
//           )}

//           {/* Hotel list */}
//           <div className={isMobileView ? 'w-full' : 'lg:w-3/4'}>
//             <div className="bg-white pb-4">
//               <div className="flex justify-between items-center">
//                 <ItemCountText
//                   count={filteredHotels.length}
//                   searchTerm={appliedSearchTerm}
//                   activeFilterCount={activeFilterCount}
//                   itemNoun="khách sạn"
//                 />
//               </div>
//             </div>

//             {isClient ? (
//               filteredHotels.length > 0 ? (
//                 <Suspense fallback={<HotelListSkeleton />}>
//                   <HotelList
//                     hotels={filteredHotels}
//                     onQuickView={handleQuickView}
//                   />
//                 </Suspense>
//               ) : (
//                 <EmptyHotelResults />
//               )
//             ) : (
//               <HotelListSkeleton />
//             )}
//           </div>
//         </div>

//         {/* Explore Stays Section - Lazy load */}
//         {isClient && (
//           <Suspense fallback={<div className="mt-12 animate-pulse">
//             <div className="h-10 bg-gray-200 rounded w-1/3 mb-6"></div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {[1, 2, 3].map(i => (
//                 <div key={i} className="bg-gray-100 h-64 rounded-lg"></div>
//               ))}
//             </div>
//           </div>}>
//             <div className="mt-12">
//               <ExploreStays />
//             </div>
//           </Suspense>
//         )}
//       </div>

//       {/* Hotel Preview Modal - Only render when needed */}
//       {isModalOpen && (
//         <HotelPreviewModal
//           isOpen={isModalOpen}
//           onClose={handleModalClose}
//           hotel={previewHotel}
//           hotels={filteredHotels}
//           onPrevious={handlePreviousHotel}
//           onNext={handleNextHotel}
//         />
//       )}

//       {/* Mobile Bottom Navigation - only visible on mobile screens */}
//       {isClient && isMobileView && (
//         <Suspense fallback={<div className="fixed bottom-0 left-0 right-0 h-14 bg-gray-100"></div>}>
//           <MobileHotelBottomNav
//             filters={filters}
//             setFilters={setFilters}
//             allAmenities={allAmenities}
//             availableAccommodationTypes={accommodationTypes}
//             minPrice={minPrice}
//             maxPrice={maxPrice}
//             activeFilterCount={activeFilterCount}
//             resetFilters={handleResetFilters}
//           />
//         </Suspense>
//       )}
//     </div>
//   );
// };

// export default HotelSearchTemplate;
