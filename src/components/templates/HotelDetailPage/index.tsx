import React, { useState, useEffect, JSX } from "react";
import { useRouter } from "next/router";
import { HotelContent } from "@/types/content";
import EnhancedImageGallery from "./EnhancedImageGallery";
import BookingForm from "./BookingForm";
import RoomList from "./RoomList";
import HotelPolicies from "./HotelPolicies";
import NearbyPlaces from "./NearbyPlaces";
import ExploreStays from "./ExploreStays";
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
  const router = useRouter();
  const {
    checkIn,
    checkOut,
    rooms: roomsQuery,
    guests: guestsQuery,
  } = router.query;

  // State for image gallery - collect all unique images
  const allImages = Array.from(
    new Set([
      content.rooms[0].image,
      ...content.rooms.map((room) => room.image),
    ])
  );

  // State for booking
  const [checkInDate, setCheckInDate] = useState<string>(
    (checkIn as string) || ""
  );
  const [checkOutDate, setCheckOutDate] = useState<string>(
    (checkOut as string) || ""
  );
  const [roomCount, setRoomCount] = useState(Number(roomsQuery) || 1);
  const [guestCount, setGuestCount] = useState(Number(guestsQuery) || 1);

  // Tracking previous values to detect changes
  const [prevParams, setPrevParams] = useState({
    checkIn: (checkIn as string) || "",
    checkOut: (checkOut as string) || "",
    rooms: Number(roomsQuery) || 1,
    guests: Number(guestsQuery) || 1,
  });

  // Effect to handle URL query parameters
  useEffect(() => {
    // Only update if query params have changed from their current values
    const newCheckIn = (checkIn as string) || "";
    const newCheckOut = (checkOut as string) || "";
    const newRoomCount = Number(roomsQuery) || 1;
    const newGuestCount = Number(guestsQuery) || 1;

    // Ensure values are within valid ranges
    const validatedRoomCount = Math.min(Math.max(newRoomCount, 1), 5);
    let validatedGuestCount = Math.min(Math.max(newGuestCount, 1), 10);

    // Ensure guest count is at least equal to room count
    if (validatedGuestCount < validatedRoomCount) {
      validatedGuestCount = validatedRoomCount;
    }

    // Update states if different from current values
    if (newCheckIn !== checkInDate) setCheckInDate(newCheckIn);
    if (newCheckOut !== checkOutDate) setCheckOutDate(newCheckOut);
    if (validatedRoomCount !== roomCount) setRoomCount(validatedRoomCount);
    if (validatedGuestCount !== guestCount) setGuestCount(validatedGuestCount);

    // Ensure check-in and check-out dates are never the same day
    if (newCheckIn && newCheckOut && newCheckIn === newCheckOut) {
      const nextDay = new Date(newCheckIn);
      nextDay.setDate(nextDay.getDate() + 1);
      const nextDayStr = nextDay.toISOString().split("T")[0];
      setCheckOutDate(nextDayStr);

      // Update URL to reflect the change
      setTimeout(() => {
        const currentPath = router.asPath.split("?")[0];
        const query = new URLSearchParams();
        query.set("checkIn", newCheckIn);
        query.set("checkOut", nextDayStr);
        if (validatedRoomCount !== 1)
          query.set("rooms", validatedRoomCount.toString());
        if (validatedGuestCount !== 1)
          query.set("guests", validatedGuestCount.toString());

        const queryString = query.toString();
        const newUrl = `${currentPath}${queryString ? `?${queryString}` : ""}`;
        router.replace(newUrl, undefined, { shallow: true });
      }, 0);
    }

    // Track previous params for detecting changes
    setPrevParams({
      checkIn: newCheckIn,
      checkOut: newCheckOut,
      rooms: validatedRoomCount,
      guests: validatedGuestCount,
    });
  }, [checkIn, checkOut, roomsQuery, guestsQuery]);

  // Update URL when booking params change and are not empty
  useEffect(() => {
    // Skip update if nothing has changed
    if (
      checkInDate === prevParams.checkIn &&
      checkOutDate === prevParams.checkOut &&
      roomCount === prevParams.rooms &&
      guestCount === prevParams.guests
    ) {
      return;
    }

    const currentPath = router.asPath.split("?")[0];
    const query = new URLSearchParams();
    let hasParams = false;

    if (checkInDate) {
      query.set("checkIn", checkInDate);
      hasParams = true;
    }
    if (checkOutDate) {
      query.set("checkOut", checkOutDate);
      hasParams = true;
    }
    if (roomCount !== 1) {
      query.set("rooms", roomCount.toString());
      hasParams = true;
    }
    if (guestCount !== 1) {
      query.set("guests", guestCount.toString());
      hasParams = true;
    }

    // Only update URL if we have params to add
    if (hasParams) {
      const queryString = query.toString();
      const newUrl = `${currentPath}${queryString ? `?${queryString}` : ""}`;

      // Replace the URL without refreshing the page
      router.replace(newUrl, undefined, { shallow: true });
    }

    // Update previous params
    setPrevParams({
      checkIn: checkInDate,
      checkOut: checkOutDate,
      rooms: roomCount,
      guests: guestCount,
    });
  }, [checkInDate, checkOutDate, roomCount, guestCount, router, prevParams]);

  // Custom setters that update state
  const handleCheckInDateChange = (date: string) => {
    setCheckInDate(date);
  };

  const handleCheckOutDateChange = (date: string) => {
    setCheckOutDate(date);
  };

  const handleRoomCountChange = (count: number) => {
    setRoomCount(count);
  };

  const handleGuestCountChange = (count: number) => {
    setGuestCount(count);
  };

  // Tính toán số khách tối đa cho mỗi phòng từ các loại phòng có sẵn
  const maxGuestsPerRoom = Math.min(
    ...content.rooms.map((room) => room.maxGuests)
  );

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

            {/* Room list */}
            <RoomList
              rooms={content.rooms}
              hotelName={content.title}
              checkInDate={checkInDate}
              checkOutDate={checkOutDate}
              roomCount={roomCount}
              guestCount={guestCount}
            />

            {/* Policies section */}
            <HotelPolicies />
          </div>

          {/* Right column: Booking form - sticky on scroll */}
          <div className="w-full lg:w-1/3">
            <div className="lg:sticky lg:top-24">
              <BookingForm
                priceRange={content.priceRange}
                checkInDate={checkInDate}
                setCheckInDate={handleCheckInDateChange}
                checkOutDate={checkOutDate}
                setCheckOutDate={handleCheckOutDateChange}
                roomCount={roomCount}
                setRoomCount={handleRoomCountChange}
                guestCount={guestCount}
                setGuestCount={handleGuestCountChange}
                maxGuestsPerRoom={maxGuestsPerRoom}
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
