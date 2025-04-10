'use client';
import React, { useRef, useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import {
    XMarkIcon,
    ArrowLeftIcon,
    ArrowRightIcon,
    StarIcon,
    MapPinIcon,
    UserGroupIcon,
    CalendarDaysIcon,
    TruckIcon,
    CurrencyDollarIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import Image from 'next/image';
import Link from 'next/link';
import { TourContent } from '@/types/content';
import { formatCurrency } from '@/utils/formatCurrency';

interface TourPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    tour: TourContent | null;
    tours: TourContent[];
    onPrevious: () => void;
    onNext: () => void;
}

const TourPreviewModal: React.FC<TourPreviewModalProps> = ({
    isOpen,
    onClose,
    tour,
    tours,
    onPrevious,
    onNext,
}) => {
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Reset current image index when tour changes
    useEffect(() => {
        setCurrentImageIndex(0);
    }, [tour]);

    if (!tour) return null;

    // Calculate discounted price
    const discountedPrice = tour.discount
        ? tour.price * (1 - tour.discount / 100)
        : null;

    // Format tour duration
    const formatDuration = () => {
        if (tour.duration.days === 1) return '1 ngày';
        return `${tour.duration.days} ngày ${tour.duration.nights} đêm`;
    };

    // Navigate between images
    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev < tour.images.length - 1 ? prev + 1 : 0
        );
    };

    const previousImage = () => {
        setCurrentImageIndex((prev) =>
            prev > 0 ? prev - 1 : tour.images.length - 1
        );
    };

    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            width="large"
            title="Chi tiết tour"
            contentClassName="p-4"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Image gallery with navigation */}
                <div className="relative h-60 sm:h-72 md:h-80 w-full rounded-lg overflow-hidden">
                    <Image
                        src={tour.images[currentImageIndex]}
                        alt={tour.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    {/* Image navigation controls */}
                    <div className="absolute inset-0 flex items-center justify-between px-2">
                        <button
                            onClick={previousImage}
                            className="bg-white/70 hover:bg-white/90 p-1 rounded-full shadow"
                            aria-label="Previous image"
                        >
                            <ArrowLeftIcon className="h-5 w-5 text-gray-800" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="bg-white/70 hover:bg-white/90 p-1 rounded-full shadow"
                            aria-label="Next image"
                        >
                            <ArrowRightIcon className="h-5 w-5 text-gray-800" />
                        </button>
                    </div>

                    {/* Image counter */}
                    <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-xs text-white">
                        {currentImageIndex + 1} / {tour.images.length}
                    </div>

                    {/* Promotion badge if discounted */}
                    {tour.discount && (
                        <div className="absolute top-2 left-2 bg-red-600 text-white py-1 px-2 rounded-md text-xs font-medium">
                            Giảm {tour.discount}%
                        </div>
                    )}
                </div>

                {/* Tour information */}
                <div className="flex flex-col h-full">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {tour.title}
                    </h4>

                    {/* Rating */}
                    <div className="flex items-center mb-3">
                        <div className="flex text-yellow-400 mr-1">
                            {[...Array(5)].map((_, i) =>
                                i < tour.starRating ? (
                                    <StarIconSolid key={i} className="h-4 w-4" />
                                ) : (
                                    <StarIcon key={i} className="h-4 w-4" />
                                )
                            )}
                        </div>
                        <span className="text-xs text-gray-600">
                            {tour.starRating}/5
                        </span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center text-sm text-gray-600 mb-3">
                        <MapPinIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span>{tour.location}</span>
                    </div>

                    {/* Key tour info */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                            <CalendarDaysIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                            <span>{formatDuration()}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <UserGroupIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                            <span>
                                {tour.groupSize.min}-{tour.groupSize.max} khách
                            </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <TruckIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                            <span>{tour.transportationType.join(', ')}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <CurrencyDollarIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                            <span>
                                {tour.priceIncludes.length} dịch vụ bao gồm
                            </span>
                        </div>
                    </div>

                    {/* Tour description */}
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {tour.description}
                    </p>

                    {/* Price information */}
                    <div className="mt-auto">
                        <div className="flex items-baseline mb-2">
                            {discountedPrice && (
                                <>
                                    <span className="text-lg font-bold text-blue-600 mr-2">
                                        {formatCurrency(discountedPrice)}
                                    </span>
                                    <span className="text-sm text-gray-500 line-through">
                                        {formatCurrency(tour.price)}
                                    </span>
                                </>
                            )}
                            {!discountedPrice && (
                                <span className="text-lg font-bold text-blue-600">
                                    {formatCurrency(tour.price)}
                                </span>
                            )}
                            <span className="text-xs text-gray-500 ml-1">
                                /người
                            </span>
                        </div>

                        {/* Call to action buttons */}
                        <div className="flex space-x-2">
                            <Link
                                href={`/tour-du-lich/${tour.slug[0]}`}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-center text-sm"
                            >
                                Xem chi tiết
                            </Link>
                            <Link
                                href={`/tour-du-lich/${tour.slug[0]}?book=true`}
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-center text-sm"
                            >
                                Đặt ngay
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tour highlights */}
            <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Điểm nổi bật
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                    {tour.highlights.slice(0, 4).map((highlight, index) => (
                        <li
                            key={index}
                            className="text-xs text-gray-600 flex items-start"
                        >
                            <span className="text-blue-500 mr-1">•</span>
                            <span>{highlight}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Modal navigation - Previous/Next */}
            <div className="mt-4 flex justify-between">
                <button
                    onClick={onPrevious}
                    className="inline-flex items-center text-sm text-gray-700 hover:text-blue-600"
                >
                    <ArrowLeftIcon className="h-4 w-4 mr-1" />
                    Tour trước
                </button>
                <button
                    onClick={onNext}
                    className="inline-flex items-center text-sm text-gray-700 hover:text-blue-600"
                >
                    Tour sau
                    <ArrowRightIcon className="h-4 w-4 ml-1" />
                </button>
            </div>
        </CenterModal>
    );
};

export default TourPreviewModal;
