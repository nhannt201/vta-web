'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    StarIcon,
    MapPinIcon,
    CalendarIcon,
    UserGroupIcon,
    EyeIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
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

    // Calculate discounted price
    const discountedPrice = tour.discount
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
            className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300"
        >
            {/* Tour image and promoted badge */}
            <div className="relative h-48 w-full">
                <Image
                    src={tour.images[0]}
                    alt={tour.title}
                    fill
                    className="object-cover"
                />
                {tour.isPromoted && (
                    <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
                        Nổi bật
                    </div>
                )}
                {tour.discount > 0 && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                        -{tour.discount}%
                    </div>
                )}
            </div>

            {/* Tour content */}
            <div className="p-4 flex flex-col flex-grow">
                {/* Tour title and rating */}
                <Link href={`/tour-du-lich/${tour.slug[0]}`}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 hover:text-blue-600 transition-colors line-clamp-2">
                        {tour.title}
                    </h3>
                </Link>

                {/* Tour rating */}
                <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) =>
                            i < tour.starRating ? (
                                <StarIconSolid key={i} className="h-4 w-4" />
                            ) : (
                                <StarIcon key={i} className="h-4 w-4" />
                            )
                        )}
                    </div>
                    <span className="text-xs text-gray-600 ml-1">
                        {tour.starRating}/5
                    </span>
                </div>

                {/* Tour details */}
                <div className="space-y-1.5 mb-3">
                    {/* Location */}
                    <div className="flex items-center text-sm text-gray-600">
                        <MapPinIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span className="line-clamp-1">{tour.location}</span>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center text-sm text-gray-600">
                        <CalendarIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span>{formatDuration()}</span>
                    </div>

                    {/* Departure */}
                    <div className="flex items-center text-sm text-gray-600">
                        <UserGroupIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span>
                            Từ {departureLocationText} • {tour.groupSize.min}-
                            {tour.groupSize.max} khách
                        </span>
                    </div>
                </div>

                {/* Tour highlights */}
                <div className="mb-3 flex-grow">
                    <p className="text-xs text-gray-500 line-clamp-2">
                        {tour.highlights.slice(0, 2).join(' • ')}
                    </p>
                </div>

                {/* Price and action buttons */}
                <div className="mt-auto">
                    {/* Price */}
                    <div className="flex items-baseline mb-2">
                        {discountedPrice ? (
                            <>
                                <span className="text-lg font-bold text-blue-600 mr-2">
                                    {formatCurrency(discountedPrice)}
                                </span>
                                <span className="text-sm text-gray-500 line-through">
                                    {formatCurrency(tour.price)}
                                </span>
                            </>
                        ) : (
                            <span className="text-lg font-bold text-blue-600">
                                {formatCurrency(tour.price)}
                            </span>
                        )}
                        <span className="text-xs text-gray-500 ml-1">/người</span>
                    </div>

                    {/* Action buttons */}
                    <div className="flex space-x-2">
                        <button
                            onClick={() => onQuickView(tour)}
                            className="flex-1 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-sm py-1.5 px-2 rounded flex items-center justify-center"
                        >
                            <EyeIcon className="h-4 w-4 mr-1" />
                            <span>Xem nhanh</span>
                        </button>

                        <Link
                            href={`/tour-du-lich/${tour.slug[0]}`}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-1.5 px-2 rounded flex items-center justify-center"
                        >
                            Đặt ngay
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TourCard;
