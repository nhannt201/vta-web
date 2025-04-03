import React, { useState, useEffect, JSX } from "react";
import { useRouter } from "next/router";
import { HotelContent } from "@/types/content";
import ImageGalleryViewer from "@/components/molecules/ImageGalleryViewer";
import BookingForm from "./BookingForm";
import RoomList from "./RoomList";
import HotelPolicies from "./HotelPolicies";
import NearbyPlaces from "./NearbyPlaces";
import ExploreStays from "./ExploreStays";
import {
  StarIcon,
  MapPinIcon,
  TagIcon,
  // WifiIcon,
  // TvIcon,
  HomeModernIcon,
  // SparklesIcon,
  HeartIcon,
  ShareIcon,
} from "@heroicons/react/24/solid";
import { format, addDays, isValid, parseISO } from "date-fns";
import useModalStore from "@/store/useModalStore";

// Improved amenity icon mapping with better visual styling
const getAmenityIcon = (amenity: string) => {
  const iconMap: Record<string, JSX.Element> = {
    // "Wifi miễn phí": (
    //   <div className="h-8 w-8 bg-blue-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
    //     <WifiIcon className="h-4 w-4 text-blue-600" />
    //   </div>
    // ),
    // "Hồ bơi": (
    //   <div className="h-8 w-8 bg-cyan-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
    //     <SparklesIcon className="h-4 w-4 text-cyan-600" />
    //   </div>
    // ),
    // "TV màn hình phẳng": (
    //   <div className="h-8 w-8 bg-purple-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
    //     <TvIcon className="h-4 w-4 text-purple-600" />
    //   </div>
    // ),
    // "Điều hòa": (
    //   <div className="h-8 w-8 bg-green-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
    //     <HomeModernIcon className="h-4 w-4 text-green-600" />
    //   </div>
    // ),
    // Add more amenity icons as needed
  };

  return (
    iconMap[amenity] || (
      <div className="h-8 w-8 bg-gray-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
        <StarIcon className="h-4 w-4 text-gray-600" />
      </div>
    )
  );
};

interface HotelDetailTemplateProps {
  content: HotelContent;
}

// Default search params
const DEFAULT_SEARCH_PARAMS = {
  checkInDate: format(new Date(), "yyyy-MM-dd"),
  checkOutDate: format(addDays(new Date(), 1), "yyyy-MM-dd"),
  roomCount: 1,
  guestCount: 1,
};

function HotelDetailTemplate({ content }: HotelDetailTemplateProps) {
  const router = useRouter();
  const { query } = router;
  const setButtonsPosition = useModalStore((state) => state.setButtonsPosition);

  // Check screen size and set button position accordingly
  useEffect(() => {
    const checkScreenSize = () => {
      const isSmall = window.innerWidth <= 1024;
      setButtonsPosition(isSmall ? "top" : "bottom");
    };

    // Initial check
    checkScreenSize();

    // Listen for resize events
    window.addEventListener("resize", checkScreenSize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", checkScreenSize);
      setButtonsPosition("bottom"); // Reset to bottom when component unmounts
    };
  }, [setButtonsPosition]);

  // State for search parameters
  const [searchParams, setSearchParams] = useState({
    checkInDate: DEFAULT_SEARCH_PARAMS.checkInDate,
    checkOutDate: DEFAULT_SEARCH_PARAMS.checkOutDate,
    roomCount: DEFAULT_SEARCH_PARAMS.roomCount,
    guestCount: DEFAULT_SEARCH_PARAMS.guestCount,
  });

  // State for image gallery - collect all unique images
  const allImages = Array.from(
    new Set([
      content.rooms[0].image,
      ...content.rooms.map((room) => room.image),
    ])
  );

  // Initialize booking parameters from URL query params - critical to load before anything else
  useEffect(() => {
    if (!router.isReady) return;

    // Improved date validation and parsing
    const validateDateString = (
      dateStr: string | string[] | undefined
    ): boolean => {
      if (typeof dateStr !== "string") return false;

      // Try to parse the date - ensure it works with YYYY-MM-DD format
      try {
        const parsedDate = parseISO(dateStr);
        return isValid(parsedDate);
      } catch {
        return false;
      }
    };

    // Only set parameters that exist in the URL, otherwise use defaults
    const params = {
      checkInDate: validateDateString(query.checkIn)
        ? String(query.checkIn)
        : DEFAULT_SEARCH_PARAMS.checkInDate,
      checkOutDate: validateDateString(query.checkOut)
        ? String(query.checkOut)
        : DEFAULT_SEARCH_PARAMS.checkOutDate,
      roomCount:
        typeof query.rooms === "string" && !isNaN(parseInt(query.rooms))
          ? parseInt(query.rooms)
          : DEFAULT_SEARCH_PARAMS.roomCount,
      guestCount:
        typeof query.guests === "string" && !isNaN(parseInt(query.guests))
          ? parseInt(query.guests)
          : DEFAULT_SEARCH_PARAMS.guestCount,
    };

    // Check if params are different from what's already set to avoid unnecessary updates
    const isParamsDifferent =
      params.checkInDate !== searchParams.checkInDate ||
      params.checkOutDate !== searchParams.checkOutDate ||
      params.roomCount !== searchParams.roomCount ||
      params.guestCount !== searchParams.guestCount;

    if (isParamsDifferent) {
      setSearchParams(params);
    }

    // Improved invalid parameter check - only redirect if parameters exist but are invalid
    const hasInvalidParams =
      (query.checkIn &&
        typeof query.checkIn === "string" &&
        !validateDateString(query.checkIn)) ||
      (query.checkOut &&
        typeof query.checkOut === "string" &&
        !validateDateString(query.checkOut)) ||
      (query.rooms &&
        typeof query.rooms === "string" &&
        isNaN(parseInt(String(query.rooms)))) ||
      (query.guests &&
        typeof query.guests === "string" &&
        isNaN(parseInt(String(query.guests))));

    // Only redirect if explicitly invalid parameters are provided
    if (router.isReady && hasInvalidParams) {
      console.log("Fixing invalid URL parameters");
      router.replace(
        {
          pathname: router.pathname,
          query: {
            ...router.query,
            // Only include params that need to be fixed
            ...(query.checkIn &&
              !validateDateString(query.checkIn) && {
                checkIn: params.checkInDate,
              }),
            ...(query.checkOut &&
              !validateDateString(query.checkOut) && {
                checkOut: params.checkOutDate,
              }),
            ...(query.rooms &&
              isNaN(parseInt(String(query.rooms))) && {
                rooms: params.roomCount,
              }),
            ...(query.guests &&
              isNaN(parseInt(String(query.guests))) && {
                guests: params.guestCount,
              }),
          },
        },
        undefined,
        { shallow: true }
      );
    }
  }, [router.isReady, query, router, searchParams]);

  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const shareHotel = () => {
    if (navigator.share) {
      navigator
        .share({
          title: content.title,
          text: content.description,
          url: window.location.href,
        })
        .catch((error) => console.log("Error sharing", error));
    } else {
      // Fallback để copy link vào clipboard
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => alert("Đã sao chép link vào clipboard"))
        .catch((error) => console.log("Error copying link", error));
    }
  };

  // Handler for updating search params - only place that should update the URL
  const updateSearchParams = (newParams: Partial<typeof searchParams>) => {
    // Update local state
    const updatedParams = { ...searchParams, ...newParams };
    setSearchParams(updatedParams);

    // Update URL query parameters (shallow to avoid full page reload)
    const updatedQuery = {
      ...router.query,
      // Only include parameters that were actually changed
      ...(newParams.checkInDate && { checkIn: newParams.checkInDate }),
      ...(newParams.checkOutDate && { checkOut: newParams.checkOutDate }),
      ...(newParams.roomCount !== undefined && { rooms: newParams.roomCount }),
      ...(newParams.guestCount !== undefined && {
        guests: newParams.guestCount,
      }),
    };

    router.replace(
      {
        pathname: router.pathname,
        query: updatedQuery,
      },
      undefined,
      { shallow: true }
    );
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Gallery - Full width at top - Using ImageGalleryViewer instead of EnhancedImageGallery */}
        <div className="mb-6 rounded-xl overflow-hidden shadow-md">
          <ImageGalleryViewer images={allImages} title={content.title} />
        </div>

        {/* Two-column layout for content and booking form */}
        <div className="flex flex-col lg:flex-row gap-6 relative">
          {/* Left column: Hotel information */}
          <div className="w-full lg:w-2/3">
            {/* Hotel overview - with title, stars, tags and location */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-baseline mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mr-3">
                      {content.title}
                    </h1>
                    <div className="flex items-center">
                      {[...Array(content.starHotel)].map((_, i) => (
                        <StarIcon key={i} className="h-4 w-4 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="flex items-center text-gray-600 mb-4">
                    <MapPinIcon className="h-5 w-5 mr-1 text-red-500" />
                    {content.location}
                  </p>
                </div>

                {/* Buttons for favorite and share */}
                <div className="flex space-x-2">
                  <button
                    onClick={toggleFavorite}
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    title="Lưu vào danh sách yêu thích"
                  >
                    <HeartIcon
                      className={`h-5 w-5 ${
                        isFavorite ? "text-red-500" : "text-gray-400"
                      }`}
                    />
                  </button>
                  <button
                    onClick={shareHotel}
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    title="Chia sẻ"
                  >
                    <ShareIcon className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Keywords as tags */}
              {content.keywords.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {content.keywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                    >
                      <TagIcon className="h-3 w-3 mr-1 text-gray-500" />
                      {keyword}
                    </span>
                  ))}
                </div>
              )}

              <div className="border-t border-gray-100 pt-5">
                <h2 className="text-xl font-semibold mb-4">Tổng quan</h2>
                {/* Sử dụng dangerouslySetInnerHTML để hỗ trợ nội dung HTML sau này */}
                <div
                  className="prose prose-sm max-w-none text-gray-700"
                  dangerouslySetInnerHTML={{ __html: content.description }}
                />
              </div>
            </div>

            {/* Amenities in separate card - improved UI */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-5 flex items-center">
                <HomeModernIcon className="h-5 w-5  mr-2" />
                Tiện ích khách sạn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {content.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center py-1">
                    {getAmenityIcon(amenity)}
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Places */}
            <NearbyPlaces
              nearbyPlaces={content.nearbyPlaces || []}
              coordinates={content.coordinates}
            />

            {/* Room list - Remove onUpdateSearchParams prop */}
            <RoomList
              rooms={content.rooms}
              hotelName={content.title}
              searchParams={searchParams}
            />

            {/* Policies section */}
            <HotelPolicies />
          </div>

          {/* Right column: Booking form - Pass search params and update handler */}
          <div className="w-full lg:w-1/3">
            <div className="lg:sticky lg:top-24">
              <BookingForm
                priceRange={content.priceRange}
                roomData={content.rooms}
                searchParams={searchParams}
                onUpdateSearchParams={updateSearchParams}
              />
            </div>
          </div>
        </div>

        {/* Explore by types of stays */}
        <ExploreStays />
      </div>
    </div>
  );
}

export default HotelDetailTemplate;
