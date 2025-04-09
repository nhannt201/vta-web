'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { StarIcon, MapPinIcon, UserIcon } from '@heroicons/react/24/solid';
import { formatCurrency } from '@/utils/formatCurrency';
import { HotelContent } from '@/types/content';
import { createQueryString, formatSlugPath } from '@/utils/queryParamsUtils';

interface HotelCardProps {
  hotel: HotelContent;
  onQuickView: (hotel: HotelContent) => void;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel, onQuickView }) => {
  const searchParams = useSearchParams();

  // Extract query parameters
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const rooms = searchParams.get('rooms');
  const guests = searchParams.get('guests');

  // Calculate min and max guest capacity across all rooms
  const guestCapacityRange = React.useMemo(() => {
    if (!hotel.rooms || hotel.rooms.length === 0) return { min: 0, max: 0 };

    const capacities = hotel.rooms.map(room => room.maxGuests || 0);
    return {
      min: Math.min(...capacities),
      max: Math.max(...capacities),
    };
  }, [hotel.rooms]);

  // Calculate discounted price if applicable
  const discountedPrice =
    hotel.discount && hotel.discount > 0
      ? hotel.priceRange.min * (1 - hotel.discount / 100)
      : hotel.priceRange.min;

  // Get the first available room image as main image
  const mainImage =
    hotel.rooms && hotel.rooms.length > 0 && hotel.rooms[0].image
      ? hotel.rooms[0].image
      : '/images/placeholder.jpg';

  // Handle card click to open quick view
  const handleCardClick = (e: React.MouseEvent) => {
    // Only if the click is on the card itself, not on a button or link
    if (
      !(
        e.target instanceof HTMLAnchorElement ||
        e.target instanceof HTMLButtonElement ||
        (e.target instanceof HTMLElement &&
          (e.target.closest('a') || e.target.closest('button')))
      )
    ) {
      onQuickView(hotel);
    }
  };

  // Create detail URL with query params
  const detailUrl = `/${formatSlugPath(hotel.slug)}?${createQueryString({
    checkIn: checkIn as string,
    checkOut: checkOut as string,
    rooms: rooms as string,
    guests: guests as string,
  })}`;

  return (
    <div
      className="bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:shadow-lg cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Image section with location overlay */}
      <div className="relative h-48">
        <Image
          src={mainImage}
          alt={hotel.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Location overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
          <div className="flex items-center text-white">
            <MapPinIcon className="h-4 w-4 mr-1 flex-shrink-0" />
            <span className="text-sm truncate">{hotel.location}</span>
          </div>
        </div>

        {/* Discount tag if applicable */}
        {hotel.discount && hotel.discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-semibold">
            -{hotel.discount}%
          </div>
        )}
      </div>

      {/* Content section */}
      <div className="p-4">
        {/* Hotel info */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-gray-900 line-clamp-1">
            {hotel.title}
          </h3>
          <div className="flex items-center">
            <StarIcon className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-gray-700 ml-1">
              {hotel.starHotel}
            </span>
          </div>
        </div>

        {/* Guest capacity range */}
        <div className="flex items-center text-gray-600 mb-3">
          <UserIcon className="h-4 w-4 mr-1 flex-shrink-0 text-gray-500" />
          <span className="text-sm">
            {guestCapacityRange.min === guestCapacityRange.max
              ? `${guestCapacityRange.max} khách/phòng`
              : `${guestCapacityRange.min} - ${guestCapacityRange.max} khách/phòng`}
          </span>
        </div>

        {/* Price section */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
          <div>
            {hotel.discount && hotel.discount > 0 && (
              <span className="text-sm line-through text-gray-500 block">
                {formatCurrency(hotel.priceRange.min)}
              </span>
            )}
            <span className="text-lg font-semibold text-blue-600">
              {formatCurrency(discountedPrice)}
            </span>
            <span className="text-xs text-gray-600 ml-1">/ đêm</span>
          </div>

          {/* Details button - explicitly navigates to detail page */}
          <Link
            href={detailUrl}
            className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
