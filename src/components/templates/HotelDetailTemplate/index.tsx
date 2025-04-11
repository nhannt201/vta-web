'use client';
import React, { useEffect, JSX, Suspense } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { HotelContent } from '@/types/content';
import ImageGalleryViewer from '@/components/molecules/ImageGalleryViewer';
import RoomList from './RoomList';
import HotelPolicies from './HotelPolicies';
import NearbyPlaces from './NearbyPlaces';
import BookingFormSkeleton from './BookingFormSkeleton';
import ExploreStaysSkeleton from './ExploreStaysSkeleton';
import {
  StarIcon,
  MapPinIcon,
  TagIcon,
  // WifiIcon,
  // TvIcon,
  HomeModernIcon,
  // SparklesIcon,
  ShareIcon,
} from '@heroicons/react/24/solid';
import { format, addDays, isValid, parseISO } from 'date-fns';


const BookingForm = React.lazy(() => import('./BookingForm'));
const ExploreStays = React.lazy(() => import('./ExploreStays'));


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
  checkInDate: format(new Date(), 'yyyy-MM-dd'),
  checkOutDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
  roomCount: 1,
  guestCount: 1,
};

function HotelDetailTemplate({ content }: HotelDetailTemplateProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // State for image gallery - collect all unique images
  const allImages = Array.from(
    new Set([content.rooms[0].image, ...content.rooms.map(room => room.image)]),
  );

  // Initialize booking parameters from URL query params - critical to load before anything else
  useEffect(() => {
    // Improved date validation and parsing
    const validateDateString = (dateStr: string | null): boolean => {
      if (typeof dateStr !== 'string') return false;

      // Try to parse the date - ensure it works with YYYY-MM-DD format
      try {
        const parsedDate = parseISO(dateStr);
        return isValid(parsedDate);
      } catch {
        return false;
      }
    };

    // Improved invalid parameter check - only redirect if parameters exist but are invalid
    const hasInvalidParams =
      (searchParams.get('checkIn') &&
        !validateDateString(searchParams.get('checkIn'))) ||
      (searchParams.get('checkOut') &&
        !validateDateString(searchParams.get('checkOut'))) ||
      (searchParams.get('rooms') &&
        isNaN(parseInt(searchParams.get('rooms')!))) ||
      (searchParams.get('guests') &&
        isNaN(parseInt(searchParams.get('guests')!)));

    // Only redirect if explicitly invalid parameters are provided
    if (hasInvalidParams) {
      console.log('Fixing invalid URL parameters');

      // Create new URLSearchParams object to build the updated query string
      const updatedParams = new URLSearchParams();

      // Go through all existing params and copy them
      searchParams.forEach((value, key) => {
        updatedParams.set(key, value);
      });

      // Fix the invalid parameters
      if (searchParams.get('checkIn') && !validateDateString(searchParams.get('checkIn'))) {
        updatedParams.set('checkIn', DEFAULT_SEARCH_PARAMS.checkInDate);
      }

      if (searchParams.get('checkOut') && !validateDateString(searchParams.get('checkOut'))) {
        updatedParams.set('checkOut', DEFAULT_SEARCH_PARAMS.checkOutDate);
      }

      if (searchParams.get('rooms') && isNaN(parseInt(searchParams.get('rooms')!))) {
        updatedParams.set('rooms', DEFAULT_SEARCH_PARAMS.roomCount.toString());
      }

      if (searchParams.get('guests') && isNaN(parseInt(searchParams.get('guests')!))) {
        updatedParams.set('guests', DEFAULT_SEARCH_PARAMS.guestCount.toString());
      }

      // Replace the URL with the fixed parameters
      router.replace(`${pathname}?${updatedParams.toString()}`);
    }
  }, [searchParams, router, pathname]);

  const shareHotel = () => {
    if (navigator.share) {
      navigator
        .share({
          title: content.title,
          text: content.description,
          url: window.location.href,
        })
        .catch(error => console.log('Error sharing', error));
    } else {
      // Fallback để copy link vào clipboard
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => alert('Đã sao chép link vào clipboard'))
        .catch(error => console.log('Error copying link', error));
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Gallery - Full width at top - Using ImageGalleryViewer instead of EnhancedImageGallery */}
        <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-md">
          <ImageGalleryViewer images={allImages} title={content.title} />
        </div>

        {/* Two-column layout for content and booking form */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 relative">
          {/* Left column: Hotel information */}
          <div className="w-full lg:w-2/3">
            {/* Hotel overview - with title, stars, tags and location */}
            <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                {/* Hotel info section */}
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pr-2">
                      {content.title}
                    </h1>

                    {/* Share button - positioned cleanly at top right, more touch-friendly */}
                    <button
                      onClick={shareHotel}
                      className="ml-2 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex-shrink-0 touch-manipulation"
                      title="Chia sẻ"
                      aria-label="Chia sẻ"
                    >
                      <ShareIcon className="h-5 w-5 text-gray-600" />
                    </button>
                  </div>

                  {/* Star rating */}
                  <div className="flex items-center mb-2 sm:mb-3">
                    {[...Array(content.starHotel)].map((_, i) => (
                      <StarIcon key={i} className="h-4 w-4 text-yellow-400" />
                    ))}
                    <span className="text-gray-500 text-xs sm:text-sm ml-2">
                      {content.starHotel} sao
                    </span>
                  </div>

                  {/* Location */}
                  <p className="flex items-center text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
                    <MapPinIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-1 text-red-500 flex-shrink-0" />
                    <span className="line-clamp-2">{content.location}</span>
                  </p>
                </div>
              </div>

              {/* Keywords as tags */}
              {content.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                  {content.keywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                    >
                      <TagIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-0.5 sm:mr-1 text-gray-500" />
                      {keyword}
                    </span>
                  ))}
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 sm:pt-5">
                <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Tổng quan</h2>
                {/* Sử dụng dangerouslySetInnerHTML để hỗ trợ nội dung HTML sau này */}
                <div
                  className="prose prose-sm max-w-none text-gray-700 text-sm sm:text-base"
                  dangerouslySetInnerHTML={{ __html: content.description }}
                />
              </div>
            </div>

            {/* Amenities in separate card - improved UI with better mobile support */}
            <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-5 flex items-center">
                <HomeModernIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-1.5 sm:mr-2" />
                Tiện ích khách sạn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
                {content.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center py-1">
                    <div className="h-7 w-7 sm:h-8 sm:w-8 bg-gray-50 rounded-full flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0">
                      <StarIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-600" />
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Places */}
            <NearbyPlaces
              nearbyPlaces={content.nearbyPlaces || []}
              coordinates={content.coordinates}
            />

            {/* Room list - Không truyền searchParams từ cha xuống nữa */}
            <RoomList
              rooms={content.rooms}
              hotelName={content.title}
            />

            {/* Policies section */}
            <HotelPolicies />
          </div>

          {/* Right column: Booking form - Updated with Suspense and Skeleton */}
          <div className="w-full lg:w-1/3">
            <div className="lg:sticky lg:top-24">
              <Suspense fallback={<BookingFormSkeleton />}>
                <BookingForm
                  priceRange={content.priceRange}
                  roomData={content.rooms}
                />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Explore by types of stays - Updated with Suspense and Skeleton */}
        <Suspense fallback={<ExploreStaysSkeleton />}>
          <ExploreStays />
        </Suspense>
      </div>
    </div>
  );
}

export default HotelDetailTemplate;