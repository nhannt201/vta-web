import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  CalendarDaysIcon,
  UserGroupIcon,
  ArchiveBoxXMarkIcon,
} from "@heroicons/react/24/outline";
import { mockHotelData } from "@/data/mock/hotels";
import { HotelContent } from "@/types/content";
import { format, addDays, isValid, parseISO } from "date-fns";
import HotelCard from "@/components/molecules/HotelCard";
import FilterPanel, { FilterValues } from "@/components/molecules/FilterPanel";
import ExploreStays from "@/components/templates/HotelDetailTemplate/ExploreStays";
import SearchHotel from "@/components/templates/HotelSearchTemplate/SearchHotel";
import HotelPreviewModal from "@/components/molecules/HotelPreviewModal";
import useModalStore from "@/store/useModalStore";
import MobileBottomNav from "@/components/molecules/MobileBottomNav";

// Default search parameters
const DEFAULT_SEARCH_PARAMS = {
  checkInDate: new Date(),
  checkOutDate: addDays(new Date(), 1),
  roomCount: 1,
  guestCount: 2,
};

// Component chính của trang tìm kiếm
const HotelSearchTemplate = () => {
  const router = useRouter();
  const { type, q, checkIn, checkOut, rooms, guests } = router.query;

  const setModalOpen = useModalStore((state) => state.setModalOpen);
  const setButtonsPosition = useModalStore((state) => state.setButtonsPosition);

  useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth <= 1024) {
        setButtonsPosition("top"); // Set buttons to bottom for mobile
      }
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, [setButtonsPosition]);

  // Current search parameters state (UI state)
  const [searchTerm, setSearchTerm] = useState("");

  // Applied search parameters (that affect results)
  const [appliedSearchTerm, setAppliedSearchTerm] = useState("");

  // Filters state - Update to match FilterValues interface
  const [filters, setFilters] = useState<FilterValues>({
    stars: [] as number[],
    amenities: [] as string[],
    priceRange: [0, 10000000] as [number, number],
    type: "",
  });

  const [loading, setLoading] = useState(true);

  // UI search params state (not yet applied)
  const [searchParams, setSearchParams] = useState({
    checkInDate: DEFAULT_SEARCH_PARAMS.checkInDate,
    checkOutDate: DEFAULT_SEARCH_PARAMS.checkOutDate,
    roomCount: DEFAULT_SEARCH_PARAMS.roomCount,
    guestCount: DEFAULT_SEARCH_PARAMS.guestCount,
  });

  // Applied search params (that affect results)
  const [appliedSearchParams, setAppliedSearchParams] = useState({
    checkInDate: DEFAULT_SEARCH_PARAMS.checkInDate,
    checkOutDate: DEFAULT_SEARCH_PARAMS.checkOutDate,
    roomCount: DEFAULT_SEARCH_PARAMS.roomCount,
    guestCount: DEFAULT_SEARCH_PARAMS.guestCount,
  });

  // Add state for modal
  const [previewHotel, setPreviewHotel] = useState<HotelContent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Add state for mobile view
  const [isMobileView, setIsMobileView] = useState(false);

  // Add this effect to check for mobile view
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth <= 1024);
    };

    checkMobileView();
    window.addEventListener("resize", checkMobileView);

    return () => window.removeEventListener("resize", checkMobileView);
  }, []);

  // Get all hotels
  const hotels = mockHotelData.filter(
    (item) => item.contentType === "hotel"
  ) as HotelContent[];

  // Extract all unique amenities for filters
  const allAmenities = Array.from(
    new Set(hotels.flatMap((hotel) => hotel.amenities))
  ).sort();

  // Price range info
  const minPrice = Math.min(...hotels.map((hotel) => hotel.priceRange.min));
  const maxPrice = Math.max(...hotels.map((hotel) => hotel.priceRange.max));

  // Initialize filters and search params from URL query parameters
  useEffect(() => {
    if (!router.isReady) return;

    setLoading(true);

    // Set initial search term from URL query
    const initialSearchTerm = typeof q === "string" ? q : "";
    setSearchTerm(initialSearchTerm);
    setAppliedSearchTerm(initialSearchTerm);

    // Set initial filter type from URL
    setFilters((prev) => ({
      ...prev,
      priceRange: [minPrice, maxPrice],
      type: typeof type === "string" ? type : "",
    }));

    // Initialize dates, room count and guest count from URL query parameters
    const parsedCheckIn =
      typeof checkIn === "string" && isValid(parseISO(checkIn))
        ? parseISO(checkIn)
        : DEFAULT_SEARCH_PARAMS.checkInDate;

    const parsedCheckOut =
      typeof checkOut === "string" && isValid(parseISO(checkOut))
        ? parseISO(checkOut)
        : DEFAULT_SEARCH_PARAMS.checkOutDate;

    const parsedRooms =
      typeof rooms === "string" && !isNaN(parseInt(rooms))
        ? parseInt(rooms)
        : DEFAULT_SEARCH_PARAMS.roomCount;

    const parsedGuests =
      typeof guests === "string" && !isNaN(parseInt(guests))
        ? parseInt(guests)
        : DEFAULT_SEARCH_PARAMS.guestCount;

    const initialSearchParams = {
      checkInDate: parsedCheckIn,
      checkOutDate: parsedCheckOut,
      roomCount: parsedRooms,
      guestCount: parsedGuests,
    };

    setSearchParams(initialSearchParams);
    setAppliedSearchParams(initialSearchParams);

    // Update URL if params were invalid (only if we're completely ready)
    if (
      router.isReady &&
      (!checkIn ||
        !checkOut ||
        !rooms ||
        !guests ||
        !isValid(parseISO(String(checkIn))) ||
        !isValid(parseISO(String(checkOut))) ||
        isNaN(parseInt(String(rooms))) ||
        isNaN(parseInt(String(guests))))
    ) {
      router.replace(
        {
          pathname: router.pathname,
          query: {
            ...router.query,
            q: initialSearchTerm || undefined,
            checkIn: format(parsedCheckIn, "yyyy-MM-dd"),
            checkOut: format(parsedCheckOut, "yyyy-MM-dd"),
            rooms: parsedRooms,
            guests: parsedGuests,
          },
        },
        undefined,
        { shallow: true }
      );
    }

    // Fake loading for UX purposes
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, [
    router.isReady,
    type,
    minPrice,
    maxPrice,
    q,
    checkIn,
    checkOut,
    rooms,
    guests,
    router,
  ]);

  // Handle search - apply search parameters to get results
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    // Apply the current UI search term and params to filter the results
    setAppliedSearchTerm(searchTerm);
    setAppliedSearchParams(searchParams);

    // Show loading indicator for better UX
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 300);
  };

  // Filtering logic with room availability check - uses applied search params
  const getFilteredHotels = () => {
    return hotels.filter((hotel) => {
      // Search term filtering - uses applied search term
      if (appliedSearchTerm) {
        const searchTerms = appliedSearchTerm
          .toLowerCase()
          .split(",")
          .map((t) => t.trim());
        const matchesSearch = searchTerms.some((term) => {
          return (
            hotel.keywords.some((k) => k.toLowerCase().includes(term)) ||
            hotel.location.toLowerCase().includes(term) ||
            hotel.title.toLowerCase().includes(term) ||
            hotel.description.toLowerCase().includes(term)
          );
        });

        if (!matchesSearch) return false;
      }

      // Star rating filter
      if (
        filters.stars.length > 0 &&
        !filters.stars.includes(hotel.starHotel)
      ) {
        return false;
      }

      // Amenities filter
      if (
        filters.amenities.length > 0 &&
        !filters.amenities.every((a) => hotel.amenities.includes(a))
      ) {
        return false;
      }

      // Price range filter
      if (
        hotel.priceRange.min > filters.priceRange[1] ||
        hotel.priceRange.max < filters.priceRange[0]
      ) {
        return false;
      }

      // Type filter
      if (filters.type && !hotel.keywords.includes(filters.type)) {
        return false;
      }

      // Check for available rooms based on request - uses applied search params
      const hasEnoughRooms = hotel.rooms.some((room) => {
        return (
          room.maxGuests * appliedSearchParams.roomCount >=
          appliedSearchParams.guestCount
        );
      });

      return hasEnoughRooms;
    });
  };

  // Sort hotels
  // const getSortedHotels = () => {
  //   const filtered = getFilteredHotels();
  //   return [...filtered].sort((a, b) => {
  //     // Calculate price with discount
  //     const getEffectivePrice = (hotel: HotelContent) => {
  //       const basePrice = hotel.priceRange.min;
  //       return hotel.discount
  //         ? basePrice * (1 - hotel.discount / 100)
  //         : basePrice;
  //     };

  //     const priceA = getEffectivePrice(a);
  //     const priceB = getEffectivePrice(b);

  //     return filters.sortByPrice === "asc" ? priceA - priceB : priceB - priceA;
  //   });
  // };

  const filteredAndSortedHotels = getFilteredHotels();

  // Handle opening the preview modal
  const handleQuickView = (hotel: HotelContent) => {
    setPreviewHotel(hotel);
    setIsModalOpen(true);
  };

  // Navigate to previous hotel in filtered results
  const handlePreviousHotel = () => {
    if (!previewHotel) return;

    const currentIndex = filteredAndSortedHotels.findIndex(
      (h) => h.id === previewHotel.id
    );
    if (currentIndex > 0) {
      setPreviewHotel(filteredAndSortedHotels[currentIndex - 1]);
    }
  };

  // Navigate to next hotel in filtered results
  const handleNextHotel = () => {
    if (!previewHotel) return;

    const currentIndex = filteredAndSortedHotels.findIndex(
      (h) => h.id === previewHotel.id
    );
    if (currentIndex < filteredAndSortedHotels.length - 1) {
      setPreviewHotel(filteredAndSortedHotels[currentIndex + 1]);
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setFilters({
      stars: [],
      amenities: [],
      priceRange: [minPrice, maxPrice],
      type: "",
    });
    setSearchTerm("");
    setAppliedSearchTerm("");

    // Update URL to remove search filters
    router.replace(
      {
        pathname: router.pathname,
        query: {
          checkIn: format(appliedSearchParams.checkInDate, "yyyy-MM-dd"),
          checkOut: format(appliedSearchParams.checkOutDate, "yyyy-MM-dd"),
          rooms: appliedSearchParams.roomCount,
          guests: appliedSearchParams.guestCount,
        },
      },
      undefined,
      { shallow: true }
    );
  };

  // Đếm số lượng filter đang áp dụng
  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.stars.length > 0) count++;
    if (filters.amenities.length > 0) count++;
    if (filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice)
      count++;
    if (filters.type) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  return (
    <div className="min-h-screen">
      <div className="container mx-auto py-6 px-4">
        {/* Search section - only show on non-mobile */}
        {!isMobileView && (
          <div className="mb-8 bg-white p-4 rounded-xl shadow-md">
            <SearchHotel
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              onSearch={handleSearch}
            />
          </div>
        )}

        <div className="lg:flex gap-6">
          {/* Filter sidebar - hidden on mobile */}
          {!isMobileView && (
            <div className="lg:w-1/4 mb-6 lg:mb-0">
              <FilterPanel
                filters={filters}
                setFilters={setFilters}
                allAmenities={allAmenities}
                minPrice={minPrice}
                maxPrice={maxPrice}
                activeFilterCount={activeFilterCount}
                resetFilters={resetFilters}
              />
            </div>
          )}

          {/* Hotel list */}
          <div className={isMobileView ? "w-full" : "lg:w-3/4"}>
            <div className="bg-white p-4 rounded-xl shadow-md mb-6">
              <div className="flex justify-between items-center">
                <h1 className="text-xl font-bold">
                  {appliedSearchTerm
                    ? `Chỗ ở tại "${appliedSearchTerm}"`
                    : "Kết quả tìm kiếm"}
                </h1>
                <div className="text-gray-600 text-sm">
                  Tìm thấy {filteredAndSortedHotels.length} khách sạn
                </div>
              </div>

              {/* Show applied search params, not UI search params */}
              {appliedSearchParams.checkInDate &&
                appliedSearchParams.checkOutDate && (
                  <div className="mt-2 text-sm text-gray-600 flex flex-wrap items-center">
                    <CalendarDaysIcon className="h-4 w-4 mr-1" />
                    <span>
                      {format(appliedSearchParams.checkInDate, "dd/MM/yyyy")}{" "}
                      đến{" "}
                      {format(appliedSearchParams.checkOutDate, "dd/MM/yyyy")}
                    </span>
                    <span className="mx-2">•</span>
                    <UserGroupIcon className="h-4 w-4 mr-1" />
                    <span>
                      {appliedSearchParams.roomCount} phòng,{" "}
                      {appliedSearchParams.guestCount} khách
                    </span>
                  </div>
                )}
            </div>

            {loading ? (
              // Loading skeleton
              <div className="space-y-6">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-lg overflow-hidden shadow-md animate-pulse"
                  >
                    <div className="w-full h-48 bg-gray-200" />
                    <div className="p-4">
                      <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
                      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
                      <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
                      <div className="flex gap-1 mb-3">
                        <div className="h-4 bg-gray-200 rounded w-16" />
                        <div className="h-4 bg-gray-200 rounded w-16" />
                        <div className="h-4 bg-gray-200 rounded w-16" />
                      </div>
                      <div className="h-px bg-gray-200 mb-3" />
                      <div className="flex justify-between">
                        <div className="h-6 bg-gray-200 rounded w-20" />
                        <div className="h-8 bg-gray-200 rounded w-24" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredAndSortedHotels.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedHotels.map((hotel) => (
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

        {/* Explore Stays Section - added more bottom margin */}
        <ExploreStays />
      </div>

      {/* Hotel Preview Modal */}
      <HotelPreviewModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setModalOpen(false);
        }}
        hotel={previewHotel}
        hotels={filteredAndSortedHotels}
        onPrevious={handlePreviousHotel}
        onNext={handleNextHotel}
      />

      {/* Mobile Bottom Navigation - only visible on mobile screens */}
      {isMobileView && (
        <MobileBottomNav
          onSearch={handleSearch}
          initialSearchValues={{
            searchTerm,
            checkInDate: searchParams.checkInDate,
            checkOutDate: searchParams.checkOutDate,
            roomCount: searchParams.roomCount,
            guestCount: searchParams.guestCount,
          }}
          filters={filters}
          setFilters={setFilters}
          allAmenities={allAmenities}
          minPrice={minPrice}
          maxPrice={maxPrice}
          activeFilterCount={activeFilterCount}
          resetFilters={resetFilters}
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
