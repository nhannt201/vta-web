'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline';
import { mockTourData } from '@/data/mock/tours';
import { TourContent } from '@/types/content';
import dynamic from 'next/dynamic';

// Import custom hooks
import useTourSearchParams from './useTourSearchParams';
import useTourFiltering from './useTourFiltering';

// Import components
import ItemCountText from '@/components/atoms/ItemCountText';
import useModalStore from '@/store/useModalStore';
import MobileTourBottomNav from '@/components/molecules/MobileTourBottomNav';

// Import skeleton components for fallback
import TourCardSkeleton from '@/components/molecules/TourCardSkeleton';
import TourFilterPanelSkeleton from '@/components/molecules/TourFilterPanelSkeleton';
import SearchTourSkeleton from '@/components/molecules/SearchTourSkeleton';
import ExploreToursSkeletion from './ExploreToursSkeletom';

// Dynamic imports with skeletons
const TourCard = dynamic(() => import('@/components/molecules/TourCard'), {
    ssr: false,
    loading: () => <TourCardSkeleton />
});

const TourFilterPanel = dynamic(() => import('@/components/molecules/TourFilterPanel'), {
    ssr: false,
    loading: () => <TourFilterPanelSkeleton />
});

const SearchTour = dynamic(() => import('./SearchTour'), {
    ssr: false,
    loading: () => <SearchTourSkeleton />
});

const TourPreviewModal = dynamic(() => import('@/components/molecules/TourPreviewModal'), {
    ssr: false
});

const ExploreTours = dynamic(() => import('./ExploreTours'), {
    ssr: false,
    loading: () => <ExploreToursSkeletion />
});

const TourSearchTemplate = () => {
    const { setModalOpen, setButtonsPosition } = useModalStore();
    const { parseSearchParams, updateSearchParamsUrl } = useTourSearchParams();

    // Modal state
    const [previewTour, setPreviewTour] = useState<TourContent | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mobile view detection
    const [isMobileView, setIsMobileView] = useState(false);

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
        searchTerm,
        setSearchTerm,
        appliedSearchTerm,
        setAppliedSearchTerm,
        searchParamsState,
        setSearchParamsState,
        appliedSearchParams,
        setAppliedSearchParams,
        activeFilterCount,
        resetFilters,
        filterTours,
        applySearch
    } = useTourFiltering(minPrice, maxPrice, tours);

    // Filtered tours result
    const filteredTours = useMemo(() => filterTours(), [filterTours]);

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

    // Initialize from URL search parameters
    useEffect(() => {
        const { parsedParams, searchParamsValid } = parseSearchParams();

        // Set initial search term and filters
        setSearchTerm(parsedParams.searchTerm);
        setAppliedSearchTerm(parsedParams.searchTerm);

        setFilters(prev => ({
            ...prev,
            priceRange: [minPrice, maxPrice]
        }));

        // Set search parameters
        const initialSearchParams = {
            startDate: parsedParams.startDate,
            endDate: parsedParams.endDate,
            travelers: parsedParams.travelers,
        };

        setSearchParamsState(initialSearchParams);
        setAppliedSearchParams(initialSearchParams);

        // Update URL if params were invalid
        if (!searchParamsValid) {
            updateSearchParamsUrl({
                q: parsedParams.searchTerm,
                ...initialSearchParams
            });
        }
    }, [
        parseSearchParams,
        updateSearchParamsUrl,
        minPrice,
        maxPrice,
        setSearchTerm,
        setAppliedSearchTerm,
        setFilters,
        setSearchParamsState,
        setAppliedSearchParams
    ]);

    // Handle search form submission
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        // If the event comes from the mobile search panel, it will have a target property
        // with searchTerm, startDate, endDate, and travelers
        if (e.target && 'searchTerm' in e.target) {
            const target = e.target as any;
            setSearchTerm(target.searchTerm.value || '');

            // Update search params state with values from the form
            setSearchParamsState({
                startDate: new Date(target.startDate.value),
                endDate: new Date(target.endDate.value),
                travelers: parseInt(target.travelers.value, 10),
            });
        }

        applySearch();

        // Update URL with new search parameters
        updateSearchParamsUrl({
            q: searchTerm,
            ...searchParamsState
        }, { scroll: false });
    };

    // Handle opening quick view modal
    const handleQuickView = (tour: TourContent) => {
        setPreviewTour(tour);
        setIsModalOpen(true);
    };

    // Navigate to previous/next tour in preview modal
    const handlePreviousTour = () => {
        if (!previewTour) return;

        const currentIndex = filteredTours.findIndex(t => t.id === previewTour.id);
        if (currentIndex > 0) {
            setPreviewTour(filteredTours[currentIndex - 1]);
        }
    };

    const handleNextTour = () => {
        if (!previewTour) return;

        const currentIndex = filteredTours.findIndex(t => t.id === previewTour.id);
        if (currentIndex < filteredTours.length - 1) {
            setPreviewTour(filteredTours[currentIndex + 1]);
        }
    };

    // Handle resetting filters
    const handleResetFilters = () => {
        resetFilters();
        setAppliedSearchTerm('');

        // Update URL to remove search filters
        updateSearchParamsUrl({
            ...appliedSearchParams
        });
    };

    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Search section - only show on non-mobile */}
                {!isMobileView && (
                    <div className="mb-8 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <SearchTour
                            searchTerm={searchTerm}
                            setSearchTerm={setSearchTerm}
                            searchParams={searchParamsState}
                            setSearchParams={setSearchParamsState}
                            onSearch={handleSearch}
                        />
                    </div>
                )}

                <div className="lg:flex gap-6">
                    {/* Filter sidebar - hidden on mobile */}
                    {!isMobileView && (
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
                        )}
                    </div>
                </div>

                {/* Explore Tours Section */}
                <ExploreTours />
            </div>

            {/* Tour Preview Modal */}
            <TourPreviewModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setModalOpen(false);
                }}
                tour={previewTour}
                tours={filteredTours}
                onPrevious={handlePreviousTour}
                onNext={handleNextTour}
            />

            {/* Mobile Bottom Navigation - only visible on mobile screens */}
            {isMobileView && (
                <MobileTourBottomNav
                    filters={filters}
                    setFilters={setFilters}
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

export default TourSearchTemplate;