'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline';
import { mockTourData } from '@/data/mock/tours';
import { TourContent } from '@/types/content';
import { format, addDays, isValid, parseISO } from 'date-fns';
import dynamic from 'next/dynamic';

// Import the ItemCountText component
import ItemCountText from '@/components/atoms/ItemCountText';

// Import non-dynamic components
import { TourFilterValues } from '@/components/molecules/TourFilterPanel';
import useModalStore from '@/store/useModalStore';

// Import skeleton components for fallback
import TourCardSkeleton from '@/components/molecules/TourCardSkeleton';
import TourFilterPanelSkeleton from '@/components/molecules/TourFilterPanelSkeleton';
import SearchTourSkeleton from '@/components/molecules/SearchTourSkeleton';
import ExploreToursSkeletion from '@/components/templates/TourSearchTemplate/ExploreToursSkeletom';

// Dynamic imports
const TourCard = dynamic(() => import('@/components/molecules/TourCard'), {
    ssr: true,
});

const TourFilterPanel = dynamic(() => import('@/components/molecules/TourFilterPanel'), {
    ssr: true,
});

const SearchTour = dynamic(() => import('@/components/templates/TourSearchTemplate/SearchTour'), {
    ssr: true,
});

const TourPreviewModal = dynamic(() => import('@/components/molecules/TourPreviewModal'), {
    ssr: true,
});

const MobileTourBottomNav = dynamic(() => import('@/components/molecules/MobileTourBottomNav'), {
    ssr: true,
});

const ExploreTours = dynamic(() => import('@/components/templates/TourSearchTemplate/ExploreTours'), {
    ssr: true,
});

// Default search parameters for tours
const DEFAULT_SEARCH_PARAMS = {
    startDate: new Date(),
    endDate: addDays(new Date(), 7), // Set default to 7 days for tours
    travelers: 2, // Default number of travelers
};

// New component to handle search params
import { useSearchParams } from 'next/navigation';

type SearchParamsData = {
    type: string | null;
    q: string | null;
    startDate: string | null;
    endDate: string | null;
    travelers: string | null;
};

type SearchParamsProviderProps = {
    onParamsReady: (params: SearchParamsData) => void;
};

const SearchParamsProvider: React.FC<SearchParamsProviderProps> = ({ onParamsReady }) => {
    const searchParams = useSearchParams();

    // Extract query parameters for tours
    const type = searchParams.get('type');
    const q = searchParams.get('q');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const travelers = searchParams.get('travelers');

    React.useEffect(() => {
        onParamsReady({
            type,
            q,
            startDate,
            endDate,
            travelers
        });
    }, [type, q, startDate, endDate, travelers, onParamsReady]);

    return null; // This component doesn't render anything
};

const TourSearchTemplate = () => {
    const router = useRouter();
    const setModalOpen = useModalStore(state => state.setModalOpen);
    const setButtonsPosition = useModalStore(state => state.setButtonsPosition);

    // State to store search params data
    const [searchParamsData, setSearchParamsData] = useState<SearchParamsData | null>(null);

    useEffect(() => {
        const checkScreenSize = () => {
            if (window.innerWidth <= 1024) {
                setButtonsPosition('top'); // Set buttons to bottom for mobile
            }
        };
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, [setButtonsPosition]);

    // Current search parameters state (UI state)
    const [searchTerm, setSearchTerm] = useState('');

    // Applied search parameters (that affect results)
    const [appliedSearchTerm, setAppliedSearchTerm] = useState('');    // Filters state - Updated for tour-specific filters
    const [filters, setFilters] = useState<TourFilterValues>({
        stars: [] as number[],
        tourTypes: [] as string[],
        transportationTypes: [] as string[],
        priceRange: [0, 10000000] as [number, number],
        duration: null, // null means any duration
    });

    const [searchParamsState, setSearchParamsState] = useState({
        startDate: DEFAULT_SEARCH_PARAMS.startDate,
        endDate: DEFAULT_SEARCH_PARAMS.endDate,
        travelers: DEFAULT_SEARCH_PARAMS.travelers,
    });

    // Applied search params (that affect results)
    const [appliedSearchParams, setAppliedSearchParams] = useState({
        startDate: DEFAULT_SEARCH_PARAMS.startDate,
        endDate: DEFAULT_SEARCH_PARAMS.endDate,
        travelers: DEFAULT_SEARCH_PARAMS.travelers,
    });    // Add state for modal
    const [previewTour, setPreviewTour] = useState<TourContent | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Add state for mobile view
    const [isMobileView, setIsMobileView] = useState(false);

    // Add this effect to check for mobile view
    useEffect(() => {
        const checkMobileView = () => {
            setIsMobileView(window.innerWidth <= 1024);
        };

        checkMobileView();
        window.addEventListener('resize', checkMobileView);

        return () => window.removeEventListener('resize', checkMobileView);
    }, []);    // Get all tours
    const tours = mockTourData.filter(
        item => item.contentType === 'tour',
    ) as TourContent[];

    // Price range info - using tour prices directly instead of price ranges
    const minPrice = Math.min(...tours.map(tour => tour.price * (1 - (tour.discount || 0) / 100)));
    const maxPrice = Math.max(...tours.map(tour => tour.price));

    // Initialize filters and search params from URL query parameters
    useEffect(() => {
        if (!searchParamsData) return;

        // Set initial search term from URL query
        const initialSearchTerm = searchParamsData.q || '';
        setSearchTerm(initialSearchTerm);
        setAppliedSearchTerm(initialSearchTerm);

        // Set initial filter type from URL
        setFilters(prev => ({
            ...prev,
            priceRange: [minPrice, maxPrice],
            type: searchParamsData.type || '',
        }));        // Initialize dates and travelers from URL query parameters
        const parsedStartDate =
            searchParamsData.startDate && isValid(parseISO(searchParamsData.startDate))
                ? parseISO(searchParamsData.startDate)
                : DEFAULT_SEARCH_PARAMS.startDate;

        const parsedEndDate =
            searchParamsData.endDate && isValid(parseISO(searchParamsData.endDate))
                ? parseISO(searchParamsData.endDate)
                : DEFAULT_SEARCH_PARAMS.endDate;

        const parsedTravelers =
            searchParamsData.travelers && !isNaN(parseInt(searchParamsData.travelers))
                ? parseInt(searchParamsData.travelers)
                : DEFAULT_SEARCH_PARAMS.travelers;

        const initialSearchParams = {
            startDate: parsedStartDate,
            endDate: parsedEndDate,
            travelers: parsedTravelers,
        };

        setSearchParamsState(initialSearchParams);
        setAppliedSearchParams(initialSearchParams);        // Update URL if params were invalid
        if (
            (!searchParamsData.startDate ||
                !searchParamsData.endDate ||
                !searchParamsData.travelers ||
                !isValid(parseISO(String(searchParamsData.startDate))) ||
                !isValid(parseISO(String(searchParamsData.endDate))) ||
                isNaN(parseInt(String(searchParamsData.travelers))))
        ) {
            const params = new URLSearchParams();

            if (initialSearchTerm) {
                params.set('q', initialSearchTerm);
            }

            params.set('startDate', format(parsedStartDate, 'yyyy-MM-dd'));
            params.set('endDate', format(parsedEndDate, 'yyyy-MM-dd'));
            params.set('travelers', parsedTravelers.toString());

            router.replace(`/tour-du-lich?${params.toString()}`);
        }

        // No need for fake loading timeout
    }, [
        searchParamsData,
        minPrice,
        maxPrice,
        router,
    ]);

    // Handle search - apply search parameters to get results
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        // Apply the current UI search term and params to filter the results
        setAppliedSearchTerm(searchTerm);
        setAppliedSearchParams(searchParamsState);

        // Create URLSearchParams object for the query parameters
        const params = new URLSearchParams();

        if (searchTerm) {
            params.set('q', searchTerm);
        }

        params.set('startDate', format(searchParamsState.startDate, 'yyyy-MM-dd'));
        params.set('endDate', format(searchParamsState.endDate, 'yyyy-MM-dd'));
        params.set('travelers', searchParamsState.travelers.toString());

        // Update URL without reloading the page
        router.replace(`/tour-du-lich?${params.toString()}`, { scroll: false });

        // No need for fake loading timeout
    };

    // Đếm số lượng filter đang áp dụng
    const activeFilterCount = React.useMemo(() => {
        let count = 0;
        if (filters.stars.length > 0) count++;
        if (filters.tourTypes.length > 0) count++;
        if (filters.transportationTypes.length > 0) count++;
        if (filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice) count++;
        if (filters.duration !== null) count++;
        return count;
    }, [
        filters.stars,
        filters.tourTypes,
        filters.transportationTypes,
        filters.priceRange,
        filters.duration,
        minPrice,
        maxPrice
    ]);

    // Filtering logic for tours - use useMemo to prevent unnecessary recalculations
    const filteredTours = React.useMemo(() => {
        return tours.filter(tour => {
            // Search term filtering - uses applied search term
            if (appliedSearchTerm) {
                const searchTerms = appliedSearchTerm
                    .toLowerCase()
                    .split(',')
                    .map(t => t.trim());
                const matchesSearch = searchTerms.some(term => {
                    return (
                        tour.keywords.some(k => k.toLowerCase().includes(term)) ||
                        tour.location.toLowerCase().includes(term) ||
                        tour.title.toLowerCase().includes(term) ||
                        tour.description.toLowerCase().includes(term)) ||
                        tour.departureLocations.some(loc => loc.toLowerCase().includes(term))
                        ;
                });

                if (!matchesSearch) return false;
            }

            // Star rating filter (using starRating for tours instead of starHotel)
            if (
                filters.stars.length > 0 &&
                !filters.stars.includes(tour.starRating)
            ) {
                return false;
            }

            // Tour type filter
            if (
                filters.tourTypes.length > 0 &&
                !filters.tourTypes.some(type => tour.tourType.includes(type))
            ) {
                return false;
            }

            // Transportation type filter
            if (filters.transportationTypes.length > 0) {
                const matchingTransportTypes = tour.transportationType.filter(type =>
                    filters.transportationTypes.includes(type)
                );
                if (matchingTransportTypes.length === 0) {
                    return false;
                }
            }

            // Price range filter - account for discount
            const discountedPrice = tour.price * (1 - (tour.discount || 0) / 100);
            if (
                discountedPrice > filters.priceRange[1] ||
                discountedPrice < filters.priceRange[0]
            ) {
                return false;
            }

            // Duration filter
            if (filters.duration !== null) {
                if (filters.duration === 1 && tour.duration.days !== 1) {
                    return false;
                } else if (filters.duration === 2 && (tour.duration.days < 2 || tour.duration.days > 3)) {
                    return false;
                } else if (filters.duration === 4 && (tour.duration.days < 4 || tour.duration.days > 7)) {
                    return false;
                } else if (filters.duration === 7 && tour.duration.days < 7) {
                    return false;
                }
            }

            // Check if tour has enough capacity for travelers
            const hasEnoughCapacity = tour.tourCapacity >= appliedSearchParams.travelers;

            // Modify the date filtering logic to be less restrictive
            // Only apply date filtering if search is explicitly performed or filters are active
            const hasSearchFilters = appliedSearchTerm !== '' || activeFilterCount > 0;

            if (hasSearchFilters) {
                // Check if the tour's date range overlaps with the search date range
                const tourHasValidDates = tour.departureDates.some(depDate => {
                    const departureDate = new Date(depDate);
                    // Find the corresponding return date
                    const returnDateIndex = tour.departureDates.indexOf(depDate);
                    const returnDate = returnDateIndex >= 0 && returnDateIndex < tour.returnDates.length
                        ? new Date(tour.returnDates[returnDateIndex])
                        : null;

                    if (!returnDate) return false;

                    // Check if search dates overlap with tour dates
                    const searchStartDate = new Date(appliedSearchParams.startDate);
                    const searchEndDate = new Date(appliedSearchParams.endDate);

                    // Make the date range check less restrictive
                    return (
                        Math.abs(departureDate.getTime() - searchStartDate.getTime()) <= 14 * 24 * 60 * 60 * 1000 &&
                        Math.abs(returnDate.getTime() - searchEndDate.getTime()) <= 14 * 24 * 60 * 60 * 1000
                    );
                });

                return hasEnoughCapacity && tourHasValidDates;
            }

            // If no search term or filters, just check capacity
            return hasEnoughCapacity;
        });
    }, [
        tours,
        appliedSearchTerm,
        activeFilterCount,
        filters.stars,
        filters.tourTypes,
        filters.transportationTypes,
        filters.priceRange,
        filters.duration,
        appliedSearchParams.travelers,
        appliedSearchParams.startDate,
        appliedSearchParams.endDate
    ]);

    // Remove the getFilteredTours function and direct call

    // Handle opening the preview modal
    const handleQuickView = (tour: TourContent) => {
        setPreviewTour(tour);
        setIsModalOpen(true);
    };

    // Navigate to previous tour in filtered results
    const handlePreviousTour = () => {
        if (!previewTour) return;

        const currentIndex = filteredTours.findIndex(
            t => t.id === previewTour.id,
        );
        if (currentIndex > 0) {
            setPreviewTour(filteredTours[currentIndex - 1]);
        }
    };

    // Navigate to next tour in filtered results
    const handleNextTour = () => {
        if (!previewTour) return;

        const currentIndex = filteredTours.findIndex(
            t => t.id === previewTour.id,
        );
        if (currentIndex < filteredTours.length - 1) {
            setPreviewTour(filteredTours[currentIndex + 1]);
        }
    };    // Reset all filters
    const resetFilters = () => {
        setFilters({
            stars: [],
            tourTypes: [],
            transportationTypes: [],
            priceRange: [minPrice, maxPrice],
            duration: null,
        });
        setSearchTerm('');
        setAppliedSearchTerm('');

        // Update URL to remove search filters
        const params = new URLSearchParams();
        params.set('startDate', format(appliedSearchParams.startDate, 'yyyy-MM-dd'));
        params.set('endDate', format(appliedSearchParams.endDate, 'yyyy-MM-dd'));
        params.set('travelers', appliedSearchParams.travelers.toString());

        router.replace(`/tour-du-lich?${params.toString()}`);
    };

    return (
        <div className="min-h-screen">
            {/* Add Suspense boundary for SearchParamsProvider */}
            <Suspense fallback={null}>
                <SearchParamsProvider onParamsReady={setSearchParamsData} />
            </Suspense>

            <div className="container mx-auto py-6 px-4">
                {/* Search section - only show on non-mobile */}
                {!isMobileView && (
                    <div className="mb-8 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <Suspense fallback={<SearchTourSkeleton />}>
                            <SearchTour
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                                searchParams={searchParamsState}
                                setSearchParams={setSearchParamsState}
                                onSearch={handleSearch}
                            />
                        </Suspense>
                    </div>
                )}

                <div className="lg:flex gap-6">
                    {/* Filter sidebar - hidden on mobile */}
                    {!isMobileView && (
                        <div className="lg:w-1/4 mb-6 lg:mb-0">
                            <Suspense fallback={<TourFilterPanelSkeleton />}>
                                <TourFilterPanel
                                    filters={filters}
                                    setFilters={setFilters}
                                    minPrice={minPrice}
                                    maxPrice={maxPrice}
                                    activeFilterCount={activeFilterCount}
                                    resetFilters={resetFilters}
                                />
                            </Suspense>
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
                                    <Suspense key={tour.id} fallback={<TourCardSkeleton />}>
                                        <TourCard
                                            tour={tour}
                                            onQuickView={handleQuickView}
                                        />
                                    </Suspense>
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
                                        onClick={resetFilters}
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
                <Suspense fallback={<ExploreToursSkeletion />}>
                    <ExploreTours />
                </Suspense>
            </div>

            {/* Tour Preview Modal */}
            <Suspense fallback={null}>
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
            </Suspense>

            {/* Mobile Bottom Navigation - only visible on mobile screens */}
            {isMobileView && (
                <Suspense fallback={
                    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 animate-pulse">
                        <div className="h-12 bg-gray-200 rounded"></div>
                    </div>
                }>
                    <MobileTourBottomNav
                        onSearch={handleSearch}
                        initialSearchValues={{
                            searchTerm,
                            startDate: searchParamsState.startDate,
                            endDate: searchParamsState.endDate,
                            travelers: searchParamsState.travelers,
                        }}
                        filters={filters}
                        setFilters={setFilters}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        activeFilterCount={activeFilterCount}
                        resetFilters={resetFilters}
                    />
                </Suspense>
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
