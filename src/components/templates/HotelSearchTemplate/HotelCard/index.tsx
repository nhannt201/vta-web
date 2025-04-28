'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import {
  UserIcon as UserIconOutline,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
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

  // Get the first available room (for image, pricing, etc.)
  const firstRoom =
    hotel.rooms && hotel.rooms.length > 0 ? hotel.rooms[0] : null;

  // Calculate discounted price based on the room's discount, not hotel's discount
  const roomDiscount = firstRoom?.discount || 0;
  const basePrice = hotel.priceRange.min;
  const discountedPrice =
    roomDiscount > 0 ? basePrice * (1 - roomDiscount / 100) : basePrice;

  // Get the first available room image or use a placeholder
  const mainImage = firstRoom?.image || null; // Changed to null instead of placeholder path

  // Create detail URL with query params
  const detailUrl = `/${formatSlugPath(hotel.slug)}?${createQueryString({
    checkIn: checkIn as string,
    checkOut: checkOut as string,
    rooms: rooms as string,
    guests: guests as string,
  })}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
      onClick={() => onQuickView(hotel)}
    >
      {/* Image section with location overlay and star rating */}
      <div className="relative h-48 w-full bg-gray-200">
        {mainImage && (
          <Image
            src={mainImage}
            alt={hotel.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        )}

        {/* Location overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
          <div className="flex items-center text-white">
            <MapPinIcon className="h-4 w-4 mr-1 flex-shrink-0" />
            <span className="text-sm truncate">{hotel.location}</span>
          </div>
        </div>

        {/* Star rating - top right - updated with rounded corners matching button */}
        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center">
          <div className="flex text-yellow-400">
            <StarIcon className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs text-white ml-1 font-medium">
            {hotel.starHotel}/5
          </span>
        </div>

        {/* Discount tag - updated with rounded corners matching button */}
        {roomDiscount > 0 && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-lg">
            -{roomDiscount}%
          </div>
        )}
      </div>

      {/* Content section */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Hotel title - removed hover color effect */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {hotel.title}
        </h3>

        {/* Hotel details - only guest capacity */}
        <div className="mb-4 flex-grow">
          <div className="flex items-center text-sm text-gray-600">
            <UserIconOutline className="h-4 w-4 mr-1 flex-shrink-0" />
            <span>
              {guestCapacityRange.min === guestCapacityRange.max
                ? `${guestCapacityRange.max} khách/phòng`
                : `${guestCapacityRange.min} - ${guestCapacityRange.max} khách/phòng`}
            </span>
          </div>
        </div>

        {/* Price with responsive design for narrow widths */}
        <div className="mb-3">
          <div className="flex flex-col">
            <div className="flex items-center">
              <span className="text-lg font-bold text-blue-600">
                {formatCurrency(discountedPrice)}
              </span>
              <span className="text-xs text-gray-500 ml-1">/ đêm</span>
            </div>

            {roomDiscount > 0 && (
              <span className="text-sm text-gray-500 line-through">
                {formatCurrency(basePrice)}
              </span>
            )}
          </div>
        </div>

        {/* Action button - full width */}
        <Link
          href={detailUrl}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 text-sm rounded-lg flex items-center justify-center transition-colors shadow-sm w-full"
          onClick={e => e.stopPropagation()} // Prevent triggering the card's onClick
        >
          Xem chi tiết
        </Link>
      </div>
    </motion.div>
  );
};

export default HotelCard;
