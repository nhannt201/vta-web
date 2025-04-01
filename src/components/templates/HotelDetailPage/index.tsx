import React, { useState, useEffect, JSX } from "react";
import { HotelContent } from "@/types/content";
import EnhancedImageGallery from "./EnhancedImageGallery";
import BookingForm from "./BookingForm";
import RoomList from "./RoomList";
import HotelPolicies from "./HotelPolicies";
import NearbyPlaces from "./NearbyPlaces";
import ExploreStays from "./ExploreStays";
import {
  loadHotelSearchParams,
  updateHotelSearchParams,
} from "@/utils/storageUtils";
import {
  StarIcon,
  MapPinIcon,
  TagIcon,
  WifiIcon,
  TvIcon,
  HomeModernIcon,
  SparklesIcon,
  HeartIcon,
  ShareIcon,
} from "@heroicons/react/24/solid";

// Map các amenity vào icon phù hợp
const getAmenityIcon = (amenity: string) => {
  const iconMap: Record<string, JSX.Element> = {
    "Wifi miễn phí": (
      <WifiIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
    ),
    "Hồ bơi": (
      <SparklesIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
    ),
    "TV màn hình phẳng": (
      <TvIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
    ),
    "Điều hòa": (
      <HomeModernIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
    ),
    // Các amenity khác sẽ sử dụng icon mặc định
  };

  return (
    iconMap[amenity] || (
      <StarIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
    )
  );
};

interface HotelDetailPageProps {
  content: HotelContent;
}

function HotelDetailPage({ content }: HotelDetailPageProps) {
  // State for image gallery - collect all unique images
  const allImages = Array.from(
    new Set([
      content.rooms[0].image,
      ...content.rooms.map((room) => room.image),
    ])
  );

  // Initialize booking parameters from localStorage - critical to load before anything else
  useEffect(() => {
    // Load from localStorage and set defaults if needed
    const storedParams = loadHotelSearchParams();

    if (!storedParams) {
      // No localStorage data - set and save defaults
      const today = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      const todayStr = today.toISOString().split("T")[0];
      const tomorrowStr = tomorrow.toISOString().split("T")[0];

      // Save default values to localStorage
      updateHotelSearchParams({
        checkInDate: todayStr,
        checkOutDate: tomorrowStr,
        roomCount: 1,
        guestCount: 1,
      });
    }
  }, []);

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

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Gallery - Full width at top */}
        <div className="mb-6 rounded-xl overflow-hidden shadow-md">
          <EnhancedImageGallery images={allImages} title={content.title} />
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

            {/* Amenities in separate card */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <HomeModernIcon className="h-5 w-5 text-green-500 mr-2" />
                Tiện ích khách sạn
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3">
                {content.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center">
                    {getAmenityIcon(amenity)}
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Places - Moved from booking form */}
            <NearbyPlaces
              nearbyPlaces={content.nearbyPlaces || []}
              coordinates={content.coordinates}
            />

            {/* Room list - Updated to only use the roomData prop */}
            <RoomList rooms={content.rooms} hotelName={content.title} />

            {/* Policies section */}
            <HotelPolicies />
          </div>

          {/* Right column: Booking form - Updated to only use the priceRange and roomData props */}
          <div className="w-full lg:w-1/3">
            <div className="lg:sticky lg:top-24">
              <BookingForm
                priceRange={content.priceRange}
                roomData={content.rooms}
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

export default HotelDetailPage;
