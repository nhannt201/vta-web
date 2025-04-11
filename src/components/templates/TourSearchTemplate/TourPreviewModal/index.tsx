'use client';
import React, { useState, useEffect, useMemo } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import ImageGalleryViewer from '@/components/molecules/ImageGalleryViewer';
import {
    ArrowLeftIcon,
    ArrowRightIcon,
    StarIcon,
    MapPinIcon,
    UserGroupIcon,
    CalendarDaysIcon,
    TruckIcon,
    CurrencyDollarIcon,
    CheckCircleIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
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
    const [isMobile, setIsMobile] = useState(false);
    const searchParams = useSearchParams();

    // State for image viewer
    const [viewerOpen, setViewerOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Check screen size on mount and resize
    useEffect(() => {
        const checkScreenSize = () => setIsMobile(window.innerWidth <= 1024);
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, [isOpen, isMobile]);

    // Find current index and total count
    const currentIndex = useMemo(() => {
        if (!tour || !tours) return 0;
        return tours.findIndex(t => t.id === tour.id);
    }, [tour, tours]);

    const totalTours = tours.length;

    // Add keyboard navigation between tours
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            // Only navigate if we're not in image viewer mode
            if (!viewerOpen) {
                if (e.key === 'ArrowLeft' && currentIndex > 0) {
                    onPrevious();
                } else if (e.key === 'ArrowRight' && currentIndex < totalTours - 1) {
                    onNext();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, viewerOpen, currentIndex, totalTours, onPrevious, onNext]);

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

    // Create search params for the detail page URL
    const createDetailParams = () => {
        const params = new URLSearchParams();

        // Get current search parameters
        const startDate = searchParams.get('startDate');
        const endDate = searchParams.get('endDate');
        const adults = searchParams.get('adults');
        const children = searchParams.get('children');
        const infants = searchParams.get('infants');

        // Add them to the detail URL only if they exist
        if (startDate) params.set('departureDate', startDate);
        if (endDate) params.set('returnDate', endDate);
        if (adults) params.set('adults', adults);
        if (children && parseInt(children) > 0) params.set('children', children);
        if (infants && parseInt(infants) > 0) params.set('infants', infants);

        return params.toString();
    };

    // Get URL params string
    const detailParamsString = createDetailParams();
    const detailUrl = `/${tour.slug.join('/')}${detailParamsString ? `?${detailParamsString}` : ''}`;

    // Image viewer handler
    const openImageViewer = (index: number) => {
        setCurrentImageIndex(index);
        setViewerOpen(true);
    };

    // Content to be rendered inside the modal
    const ModalContent = () => (
        <>
            <div className="flex-1 overflow-auto">
                {/* Images gallery for mobile - full width */}
                {isMobile && (
                    <div className="w-full mb-4">
                        <div
                            className="relative h-64 w-full cursor-pointer"
                            onClick={() => openImageViewer(0)}
                        >
                            <Image
                                src={tour.images[0]}
                                alt={tour.title}
                                fill
                                className="object-cover"
                                priority
                                sizes="(max-width: 1024px) 100vw, 0vw"
                            />
                            {tour.discount && tour.discount > 0 && (
                                <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-semibold">
                                    -{tour.discount}%
                                </div>
                            )}
                        </div>

                        {/* Image thumbnails for mobile */}
                        {tour.images.length > 1 && (
                            <div className="flex overflow-x-auto gap-2 mt-2 pb-2 px-4">
                                {tour.images.slice(0, 6).map((image, index) => (
                                    <div
                                        key={index}
                                        className="relative h-16 w-16 flex-shrink-0 rounded-md overflow-hidden cursor-pointer"
                                        onClick={() => openImageViewer(index)}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${tour.title} - ảnh ${index + 1}`}
                                            fill
                                            className="object-cover hover:opacity-90 transition-opacity"
                                            sizes="(max-width: 1024px) 64px, 0vw"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div className={`px-4 md:px-6 ${isMobile ? 'pt-2' : 'py-6'}`}>
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Left side - Images (desktop only) */}
                        {!isMobile && (
                            <div className="w-full md:w-1/2">
                                <div
                                    className="relative h-72 rounded-lg overflow-hidden cursor-pointer"
                                    onClick={() => openImageViewer(0)}
                                >
                                    <Image
                                        src={tour.images[0]}
                                        alt={tour.title}
                                        fill
                                        className="object-cover hover:opacity-90 transition-opacity"
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 50vw"
                                    />
                                    {tour.discount && tour.discount > 0 && (
                                        <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-semibold">
                                            -{tour.discount}%
                                        </div>
                                    )}
                                </div>

                                {/* Thumbnail row from tour images */}
                                {tour.images.length > 1 && (
                                    <div className="grid grid-cols-4 gap-2 mt-2">
                                        {tour.images.slice(1, 5).map((image, index) => (
                                            <div
                                                key={index}
                                                className="relative h-20 rounded-md overflow-hidden cursor-pointer"
                                                onClick={() => openImageViewer(index + 1)}
                                            >
                                                <Image
                                                    src={image}
                                                    alt={`${tour.title} - ảnh ${index + 2}`}
                                                    fill
                                                    className="object-cover hover:opacity-90 transition-opacity"
                                                    sizes="(max-width: 768px) 0vw, (max-width: 1024px) 0vw, 25vw"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Right side - Details */}
                        <div className={`w-full ${!isMobile ? 'md:w-1/2' : ''}`}>
                            {/* Star rating */}
                            <div className="flex items-center mb-2">
                                {[...Array(5)].map((_, i) =>
                                    i < tour.starRating ? (
                                        <StarIconSolid key={i} className="h-5 w-5 text-yellow-400" />
                                    ) : (
                                        <StarIcon key={i} className="h-5 w-5 text-gray-300" />
                                    )
                                )}
                                <span className="text-xs text-gray-600 ml-1">
                                    {tour.starRating}/5
                                </span>
                            </div>

                            <div className="flex items-center text-gray-600 mb-3">
                                <MapPinIcon className="h-5 w-5 mr-1 flex-shrink-0 text-gray-500" />
                                <span className="text-sm">{tour.location}</span>
                            </div>

                            <div className="mb-4">
                                <h3 className="text-sm font-medium mb-1">Mô tả:</h3>
                                <p className="text-sm text-gray-700 line-clamp-3 md:line-clamp-none">
                                    {tour.description}
                                </p>
                            </div>

                            {/* Key tour info */}
                            <div className="mb-4">
                                <h3 className="text-sm font-medium mb-1">Thông tin tour:</h3>
                                <div className="grid grid-cols-2 gap-x-2 gap-y-2">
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
                            </div>

                            {/* Tour highlights */}
                            <div className="mb-4">
                                <h3 className="text-sm font-medium mb-1">Điểm nổi bật:</h3>
                                <ul className="grid grid-cols-1 gap-y-1">
                                    {tour.highlights.slice(0, 3).map((highlight, index) => (
                                        <li
                                            key={index}
                                            className="text-sm text-gray-700 flex items-start"
                                        >
                                            <CheckCircleIcon className="h-4 w-4 text-blue-500 mr-1.5 flex-shrink-0 mt-0.5" />
                                            <span>{highlight}</span>
                                        </li>
                                    ))}
                                    {tour.highlights.length > 3 && (
                                        <li className="text-sm text-blue-600 pl-5.5">
                                            +{tour.highlights.length - 3} điểm nổi bật khác
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sticky footer with price and navigation */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 md:px-6 py-4">
                <div className="flex flex-col space-y-3">
                    {/* Price section */}
                    <div className="flex justify-between items-center">
                        <div>
                            {discountedPrice && (
                                <div className="flex items-center">
                                    <span className="text-sm line-through text-gray-500 mr-2">
                                        {formatCurrency(tour.price)}
                                    </span>
                                    <span className="text-xs px-1.5 py-0.5 bg-green-100 text-green-800 rounded-sm">
                                        -{tour.discount}%
                                    </span>
                                </div>
                            )}
                            <div className="flex items-center">
                                <span className="text-xl font-semibold text-blue-600">
                                    {formatCurrency(discountedPrice || tour.price)}
                                </span>
                                <span className="text-sm text-gray-600 ml-1">/ người</span>
                            </div>
                        </div>

                        {/* Updated link to include search params */}
                        <Link
                            href={detailUrl}
                            className="py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-center"
                        >
                            Xem chi tiết
                        </Link>
                    </div>

                    {/* Navigation for previous/next */}
                    <div className="flex justify-between items-center">
                        <button
                            onClick={onPrevious}
                            disabled={currentIndex === 0}
                            className={`flex items-center px-3 py-1.5 rounded ${currentIndex === 0
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-blue-600 hover:bg-blue-50'
                                }`}
                        >
                            <ArrowLeftIcon className="h-4 w-4 mr-1" />
                            Trước
                        </button>

                        <div className="text-sm text-gray-600">
                            {currentIndex + 1} / {totalTours}
                        </div>

                        <button
                            onClick={onNext}
                            disabled={currentIndex === totalTours - 1}
                            className={`flex items-center px-3 py-1.5 rounded ${currentIndex === totalTours - 1
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-blue-600 hover:bg-blue-50'
                                }`}
                        >
                            Tiếp
                            <ArrowRightIcon className="h-4 w-4 ml-1" />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );

    return (
        <>
            {isMobile ? (
                <SlideUpModal
                    isOpen={isOpen}
                    onClose={onClose}
                    title={tour.title}
                    height="tall"
                    contentClassName="p-0"
                >
                    <div className="flex flex-col h-full">
                        <ModalContent />
                    </div>
                </SlideUpModal>
            ) : (
                <CenterModal
                    isOpen={isOpen}
                    onClose={onClose}
                    title={tour.title}
                    width="large"
                    contentClassName="p-0"
                >
                    {/* Setting fixed height for desktop */}
                    <div className="flex flex-col h-[600px] max-h-[85vh]">
                        <ModalContent />
                    </div>
                </CenterModal>
            )}

            {/* Image gallery viewer */}
            {viewerOpen && (
                <ImageGalleryViewer
                    images={tour.images}
                    title={tour.title}
                    initialIndex={currentImageIndex}
                    altText={tour.title || 'Tour image'}
                    isFullscreenModal={true}
                    onClose={() => setViewerOpen(false)}
                    zIndex={80}
                />
            )}
        </>
    );
};

export default TourPreviewModal;
