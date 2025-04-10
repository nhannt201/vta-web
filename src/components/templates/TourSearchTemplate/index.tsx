'use client';
import React, { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline';
import { mockTourData } from '@/data/mock/tours';
import { TourContent } from '@/types/content';
import dynamic from 'next/dynamic';

// Import custom hooks
import useTourFiltering from './useTourFiltering';

// Import components
import ItemCountText from '@/components/atoms/ItemCountText';
import useModalStore from '@/store/useModalStore';

// Import skeleton components for fallback
import TourCardSkeleton from './TourCardSkeleton';
import TourFilterPanelSkeleton from './TourFilterPanelSkeleton';
import SearchTourSkeleton from './SearchTourSkeleton';
import ExploreToursSkeletion from './ExploreToursSkeletom';

// Lazy loaded components for client-side
const MobileTourBottomNav = lazy(() => import('./MobileTourBottomNav'));

// Dynamic imports with loading states
const TourCard = dynamic(() => import('./TourCard'), {
    ssr: false,
    loading: () => <TourCardSkeleton />
});

const TourFilterPanel = dynamic(() => import('./TourFilterPanel'), {
    ssr: false,
    loading: () => <TourFilterPanelSkeleton />
});

const SearchTour = dynamic(() => import('./SearchTour'), {
    ssr: false,
    loading: () => <SearchTourSkeleton />
});

// Modal import without loading state
const TourPreviewModal = dynamic(() => import('./TourPreviewModal'), {
    ssr: false
});

const ExploreTours = dynamic(() => import('./ExploreTours'), {
    ssr: false,
    loading: () => <ExploreToursSkeletion />
});

const TourSearchTemplate = () => {
    const { setModalOpen, setButtonsPosition } = useModalStore();

    // Modal state
    const [previewTour, setPreviewTour] = useState<TourContent | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mobile view detection
    const [isMobileView, setIsMobileView] = useState(false);
    // Performance optimization: prevent layout shifts with initial status
    const [isClient, setIsClient] = useState(false);

    // Get all tours
    const tours = useMemo(() =>
        mockTourData.filter(item => item.contentType === 'tour') as TourContent[],
        []);

    // Calculate price range for filters
    const minPrice = useMemo(() =>
        Math.min(...tours.map(tour => tour.price * (1 - (tour.discount || 0) / 100))),
        [tours]);

    const maxPrice = useMemo(() =>
        Math.max(...tours.map(tour => tour.price)),
        [tours]);

    // Initialize tour filtering hooks
    const {
        filters,
        setFilters,
        appliedSearchTerm,
        setAppliedSearchTerm,
        activeFilterCount,
        resetFilters,
        filterTours
    } = useTourFiltering(minPrice, maxPrice, tours);

    // Filtered tours result
    const filteredTours = useMemo(() => filterTours(), [filterTours]);

    // Setup mobile view detection and client state
    useEffect(() => {
        setIsClient(true);
        const checkScreenSize = () => {
            const isMobile = window.innerWidth <= 1024;
            setIsMobileView(isMobile);
            setButtonsPosition(isMobile ? 'top' : 'bottom');
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, [setButtonsPosition]);

    // Simply initialize filters based on min/max price
    useEffect(() => {
        setFilters(prev => ({
            ...prev,
            priceRange: [minPrice, maxPrice]
        }));
    }, [minPrice, maxPrice, setFilters]);

    // Handle opening quick view modal
    const handleQuickView = useCallback((tour: TourContent) => {
        setPreviewTour(tour);
        setIsModalOpen(true);
        setModalOpen(true);
    }, [setModalOpen]);

    // Navigate to previous/next tour in preview modal
    const handlePreviousTour = useCallback(() => {
        if (!previewTour) return;

        const currentIndex = filteredTours.findIndex(t => t.id === previewTour.id);
        if (currentIndex > 0) {
            setPreviewTour(filteredTours[currentIndex - 1]);
        }
    }, [previewTour, filteredTours]);

    const handleNextTour = useCallback(() => {
        if (!previewTour) return;

        const currentIndex = filteredTours.findIndex(t => t.id === previewTour.id);
        if (currentIndex < filteredTours.length - 1) {
            setPreviewTour(filteredTours[currentIndex + 1]);
        }
    }, [previewTour, filteredTours]);

    // Handle resetting filters
    const handleResetFilters = useCallback(() => {
        resetFilters();
        setAppliedSearchTerm('');
    }, [resetFilters, setAppliedSearchTerm]);

    // Handle modal close
    const handleModalClose = useCallback(() => {
        setIsModalOpen(false);
        setModalOpen(false);
    }, [setModalOpen]);

    // Empty tour results component
    const EmptyTourResults = () => (
        <div className="bg-white rounded-xl p-8 text-center shadow-md">
            <div className="max-w-md mx-auto">
                <ArchiveBoxXMarkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Không tìm thấy tour du lịch phù hợp
                </h3>
                <p className="text-gray-500 mb-6">
                    Không có tour du lịch nào phù hợp với tiêu chí tìm kiếm của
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
    );

    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Only render UI components that depend on client state when we're on client */}
                {isClient && !isMobileView && (
                    <div className="mb-8 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <SearchTour
                            tours={tours}
                            minPrice={minPrice}
                            maxPrice={maxPrice}
                        />
                    </div>
                )}

                <div className="lg:flex gap-6">
                    {/* Filter sidebar - hidden on mobile */}
                    {isClient && !isMobileView && (
                        <div className="lg:w-1/4 mb-6 lg:mb-0">
                            <TourFilterPanel
                                filters={filters}
                                setFilters={setFilters}
                                minPrice={minPrice}
                                maxPrice={maxPrice}
                                activeFilterCount={activeFilterCount}
                                resetFilters={handleResetFilters}
                            />
                        </div>
                    )}

                    {/* Tour list */}
                    <div className={isMobileView ? 'w-full' : 'lg:w-3/4'}>
                        <div className="bg-white pb-4">
                            <div className="flex justify-between items-center">
                                <ItemCountText
                                    count={filteredTours.length}
                                    searchTerm={appliedSearchTerm}
                                    activeFilterCount={activeFilterCount}
                                    itemNoun="tour du lịch"
                                />
                            </div>
                        </div>

                        {filteredTours.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredTours.map(tour => (
                                    <TourCard
                                        key={tour.id}
                                        tour={tour}
                                        onQuickView={handleQuickView}
                                    />
                                ))}
                            </div>
                        ) : (
                            <EmptyTourResults />
                        )}
                    </div>
                </div>

                {/* Explore Tours Section - load only when client has mounted */}
                {isClient && (
                    <div className="mt-12">
                        <ExploreTours />
                    </div>
                )}
            </div>

            {/* Tour Preview Modal - Only load when needed */}
            {isModalOpen && (
                <TourPreviewModal
                    isOpen={isModalOpen}
                    onClose={handleModalClose}
                    tour={previewTour}
                    tours={filteredTours}
                    onPrevious={handlePreviousTour}
                    onNext={handleNextTour}
                />
            )}

            {/* Mobile Bottom Navigation - only visible on mobile screens */}
            {isClient && isMobileView && (
                <Suspense fallback={<div className="fixed bottom-0 left-0 right-0 h-14 bg-gray-100"></div>}>
                    <MobileTourBottomNav
                        filters={filters}
                        setFilters={setFilters}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        activeFilterCount={activeFilterCount}
                        resetFilters={handleResetFilters}
                    />
                </Suspense>
            )}
        </div>
    );
};

export default TourSearchTemplate;