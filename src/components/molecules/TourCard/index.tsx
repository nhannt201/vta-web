'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    MapPinIcon,
    CalendarIcon,
    UserGroupIcon,
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import { TourContent } from '@/types/content';
import { formatCurrency } from '@/utils/formatCurrency';

interface TourCardProps {
    tour: TourContent;
    onQuickView: (tour: TourContent) => void;
}

const TourCard: React.FC<TourCardProps> = ({ tour, onQuickView }) => {
    // Format tour duration
    const formatDuration = () => {
        if (tour.duration.days === 1) return '1 ngày';
        return `${tour.duration.days} ngày ${tour.duration.nights} đêm`;
    };

    // Calculate discounted price with null check
    const discountedPrice = tour.discount !== undefined && tour.discount > 0
        ? tour.price * (1 - tour.discount / 100)
        : null;

    // Format departure locations
    const departureLocationText =
        tour.departureLocations.length > 1
            ? `${tour.departureLocations[0]} & ${tour.departureLocations.length - 1} địa điểm khác`
            : tour.departureLocations[0];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => onQuickView(tour)}
        >
            {/* Tour image section with location overlay and star rating */}
            <div className="relative h-48 w-full bg-gray-200">
                <Image
                    src={tour.images[0]}
                    alt={tour.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Location overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <div className="flex items-center text-white">
                        <MapPinIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span className="text-sm truncate">{tour.location}</span>
                    </div>
                </div>

                {/* Star rating - top right */}
                <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center">
                    <div className="flex text-yellow-400">
                        <StarIcon className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs text-white ml-1 font-medium">
                        {tour.starRating}/5
                    </span>
                </div>

                {/* Discount tag - only show if discount exists and is greater than 0 */}
                {tour.discount !== undefined && tour.discount > 0 && (
                    <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-lg">
                        -{tour.discount}%
                    </div>
                )}
            </div>

            {/* Content section */}
            <div className="p-4 flex flex-col flex-grow">
                {/* Tour title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {tour.title}
                </h3>

                {/* Tour details */}
                <div className="mb-4 flex-grow space-y-1.5">
                    {/* Duration */}
                    <div className="flex items-center text-sm text-gray-600">
                        <CalendarIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span>{formatDuration()}</span>
                    </div>

                    {/* Departure & Group size */}
                    <div className="flex items-center text-sm text-gray-600">
                        <UserGroupIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span className="truncate">
                            {departureLocationText} • {tour.groupSize.min}-{tour.groupSize.max} khách
                        </span>
                    </div>
                </div>

                {/* Price with responsive design for narrow widths */}
                <div className="mb-3">
                    <div className="flex flex-wrap items-baseline">
                        <span className="text-lg font-bold text-blue-600 mr-2">
                            {formatCurrency(discountedPrice || tour.price)}
                        </span>

                        {discountedPrice && (
                            <span className="text-sm text-gray-500 line-through mr-1">
                                {formatCurrency(tour.price)}
                            </span>
                        )}
                        <span className="text-xs text-gray-500">/ người</span>
                    </div>
                </div>

                {/* Action button - full width */}
                <Link
                    href={`/tour-du-lich/${tour.slug[0]}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 text-sm rounded-lg flex items-center justify-center transition-colors shadow-sm w-full"
                    onClick={(e) => e.stopPropagation()} // Prevent triggering the card's onClick
                >
                    Xem chi tiết
                </Link>
            </div>
        </motion.div>
    );
};

export default TourCard;
