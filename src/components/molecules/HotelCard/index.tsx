import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import { StarIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";
import { HotelContent } from "@/types/content";
import Tags from "@/components/atoms/Tags";

interface HotelCardProps {
  hotel: HotelContent;
  className?: string;
  compact?: boolean;
}

const HotelCard: React.FC<HotelCardProps> = ({
  hotel,
  className = "",
  compact = false,
}) => {
  const router = useRouter();
  const { query } = router;

  // Get query parameters for search to include in link
  const searchParams = {
    checkIn: query.checkIn || undefined,
    checkOut: query.checkOut || undefined,
    rooms: query.rooms || undefined,
    guests: query.guests || undefined,
  };

  // Tính giá hiển thị (đã giảm giá nếu có)
  const originalPrice = hotel.priceRange.min;
  const discountedPrice = hotel.discount
    ? originalPrice * (1 - hotel.discount / 100)
    : originalPrice;
  const hasDiscount = hotel.discount && hotel.discount > 0;

  // Lấy ảnh từ phòng đầu tiên nếu có
  const imageUrl =
    hotel.rooms[0]?.image ||
    "https://via.placeholder.com/300x200?text=No+Image";

  // Build URL with query parameters - ensure we're only adding defined values
  const buildHotelUrl = () => {
    let url = `/${hotel.slug[0]}`;
    const queryParams = [];

    // Only add parameters that actually exist in the current URL
    if (searchParams.checkIn)
      queryParams.push(`checkIn=${searchParams.checkIn}`);
    if (searchParams.checkOut)
      queryParams.push(`checkOut=${searchParams.checkOut}`);
    if (searchParams.rooms) queryParams.push(`rooms=${searchParams.rooms}`);
    if (searchParams.guests) queryParams.push(`guests=${searchParams.guests}`);

    if (queryParams.length > 0) {
      url += `?${queryParams.join("&")}`;
    }

    return url;
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden group ${className}`}
    >
      <div className="flex flex-col h-full">
        {/* Image container with relative positioning for badges */}
        <div className="relative overflow-hidden h-48">
          <Image
            src={imageUrl}
            alt={hotel.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transform group-hover:scale-105 transition-transform duration-500`}
          />

          {/* Discount badge if available */}
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-0.5 rounded-md text-xs font-semibold shadow-sm">
              -{hotel.discount}%
            </div>
          )}

          {/* Location badge */}
          <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-md flex items-center backdrop-blur-sm">
            <MapPinIcon className="h-3 w-3 mr-1 text-red-400" />
            {hotel.location}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          {/* Hotel rating stars */}
          <div className="flex items-center mb-2">
            {[...Array(5)].map((_, i) => (
              <span key={i}>
                {i < hotel.starHotel ? (
                  <StarIconSolid className="h-4 w-4 text-yellow-400" />
                ) : (
                  <StarIcon className="h-4 w-4 text-gray-300" />
                )}
              </span>
            ))}

            {/* Extra badge for luxury or popular */}
            {hotel.starHotel >= 4 && (
              <span className="ml-2 bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded">
                {hotel.starHotel === 5 ? "Luxury" : "Premium"}
              </span>
            )}
          </div>

          {/* Hotel title */}
          <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 text-lg">
            {hotel.title}
          </h3>

          {/* Tags (keywords) */}
          <Tags
            tags={hotel.keywords.slice(0, 3)}
            colorScheme="blue"
            className="mb-3"
          />

          {/* Amenities */}
          {!compact && (
            <div className="flex flex-wrap gap-1 mb-3">
              {hotel.amenities.slice(0, 3).map((amenity, i) => (
                <span
                  key={i}
                  className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs"
                >
                  {amenity}
                </span>
              ))}
              {hotel.amenities.length > 3 && (
                <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">
                  +{hotel.amenities.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Spacer to push price/button to bottom */}
          <div className="flex-grow"></div>

          {/* Price section */}
          <div className="border-t border-gray-100 pt-3 mt-3">
            <div className="flex justify-between items-center mb-2">
              <div>
                <div className="flex items-baseline">
                  {hasDiscount && (
                    <span className="line-through text-gray-400 text-sm mr-2">
                      {originalPrice.toLocaleString()}₫
                    </span>
                  )}
                  <span className="text-xl font-bold text-blue-600">
                    {discountedPrice.toLocaleString()}₫
                  </span>
                  <span className="text-gray-500 text-sm ml-1">/đêm</span>
                  {hasDiscount && (
                    <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">
                      Tiết kiệm {hotel.discount}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">Giá cho 1 phòng, 1 đêm</p>
              </div>
            </div>

            {/* Separate row for button - prevents UI breaking */}
            <div className="flex justify-end">
              <Link
                href={buildHotelUrl()}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
              >
                Xem phòng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
