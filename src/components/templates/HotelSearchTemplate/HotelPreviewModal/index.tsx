'use client';
import React, { useMemo, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import ImageGalleryViewer from '@/components/molecules/ImageGalleryViewer';
import {
  StarIcon,
  MapPinIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '@/utils/formatCurrency';
import { createQueryString, formatSlugPath } from '@/utils/queryParamsUtils';
import { HotelContent } from '@/types/content';

interface HotelPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: HotelContent | null;
  hotels: HotelContent[];
  onPrevious: () => void;
  onNext: () => void;
}

const HotelPreviewModal: React.FC<HotelPreviewModalProps> = ({
  isOpen,
  onClose,
  hotel,
  hotels,
  onPrevious,
  onNext,
}) => {
  const searchParams = useSearchParams();

  // Extract query parameters
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const rooms = searchParams.get('rooms');
  const guests = searchParams.get('guests');

  const [isMobile, setIsMobile] = useState(false);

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

  // Get all room images
  const roomImages = useMemo(() => {
    if (!hotel || !hotel.rooms || hotel.rooms.length === 0) return [];
    return hotel.rooms.map(room => room.image).filter(Boolean);
  }, [hotel]);

  // Get the main display image
  const mainImage = useMemo(() => {
    return roomImages.length > 0 ? roomImages[0] : '/images/placeholder.jpg';
  }, [roomImages]);

  // Find current index and total count - moved before conditional return
  const currentIndex = useMemo(() => {
    if (!hotel || !hotels) return 0;
    return hotels.findIndex(h => h.id === hotel.id);
  }, [hotel, hotels]);

  const totalHotels = hotels.length;

  // Add keyboard navigation between hotels - moved before conditional return
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Only navigate if we're not in image viewer mode
      if (!viewerOpen) {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
          onPrevious();
        } else if (e.key === 'ArrowRight' && currentIndex < totalHotels - 1) {
          onNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, viewerOpen, currentIndex, totalHotels, onPrevious, onNext]);

  if (!hotel) return null;

  // Calculate discounted price - safely handle undefined discount
  const discountedPrice =
    hotel.discount && hotel.discount > 0
      ? hotel.priceRange.min * (1 - hotel.discount / 100)
      : hotel.priceRange.min;

  // Create query params for detail link using the utility
  const detailUrl = `/${formatSlugPath(hotel?.slug)}?${createQueryString({
    checkIn: checkIn as string,
    checkOut: checkOut as string,
    rooms: rooms as string,
    guests: guests as string,
  })}`;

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
                src={mainImage}
                alt={hotel.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 0vw"
              />
              {hotel.discount && hotel.discount > 0 && (
                <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-semibold">
                  -{hotel.discount}%
                </div>
              )}
            </div>

            {/* Image thumbnails for mobile */}
            {roomImages.length > 1 && (
              <div className="flex overflow-x-auto gap-2 mt-2 pb-2 px-4">
                {roomImages.slice(0, 6).map((image, index) => (
                  <div
                    key={index}
                    className="relative h-16 w-16 flex-shrink-0 rounded-md overflow-hidden cursor-pointer"
                    onClick={() => openImageViewer(index)}
                  >
                    <Image
                      src={image}
                      alt={`${hotel.title} - ảnh ${index + 1}`}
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
                    src={mainImage}
                    alt={hotel.title}
                    fill
                    className="object-cover hover:opacity-90 transition-opacity"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 50vw"
                  />
                  {hotel.discount && hotel.discount > 0 && (
                    <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-semibold">
                      -{hotel.discount}%
                    </div>
                  )}
                </div>

                {/* Thumbnail row from room images */}
                {roomImages.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {roomImages.slice(0, 4).map((image, index) => (
                      <div
                        key={index}
                        className="relative h-20 rounded-md overflow-hidden cursor-pointer"
                        onClick={() => openImageViewer(index)}
                      >
                        <Image
                          src={image}
                          alt={`${hotel.title} - ảnh ${index + 1}`}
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
              {/* Star rating - Updated to match TourPreviewModal style */}
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) =>
                  i < (hotel.starHotel || 0) ? (
                    <StarIconSolid
                      key={i}
                      className="h-5 w-5 text-yellow-400"
                    />
                  ) : (
                    <StarIcon key={i} className="h-5 w-5 text-gray-300" />
                  ),
                )}
                <span className="text-xs text-gray-600 ml-1">
                  {hotel.starHotel}/5
                </span>
              </div>

              <div className="flex items-center text-gray-600 mb-3">
                <MapPinIcon className="h-5 w-5 mr-1 flex-shrink-0 text-gray-500" />
                <span className="text-sm">{hotel.location}</span>
              </div>

              <div className="mb-4">
                <h3 className="text-sm font-medium mb-1">Mô tả:</h3>
                <p className="text-sm text-gray-700 line-clamp-3 md:line-clamp-none">
                  {hotel.description}
                </p>
              </div>

              {/* Room preview */}
              {hotel.rooms && hotel.rooms.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-1">
                    Loại phòng có sẵn:
                  </h3>
                  <div className="space-y-1">
                    {hotel.rooms.slice(0, 3).map(room => (
                      <div
                        key={room.id}
                        className="text-sm text-gray-700 flex items-center justify-between"
                      >
                        <div className="flex items-center">
                          <span className="mr-1">•</span> {room.name}
                        </div>
                        <div className="flex items-center text-gray-500 text-xs">
                          <UserIcon className="h-3.5 w-3.5 mr-1" />
                          <span>{room.maxGuests || 0} khách</span>
                        </div>
                      </div>
                    ))}
                    {hotel.rooms.length > 3 && (
                      <div className="text-sm text-blue-600">
                        +{hotel.rooms.length - 3} loại phòng khác
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-sm font-medium mb-1">Tiện nghi nổi bật:</h3>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                  {hotel.amenities.slice(0, isMobile ? 4 : 6).map(amenity => (
                    <div key={amenity} className="flex items-center text-sm">
                      <CheckCircleIcon className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-gray-700 truncate">{amenity}</span>
                    </div>
                  ))}
                  {hotel.amenities.length > (isMobile ? 4 : 6) && (
                    <div className="text-sm text-blue-600">
                      +{hotel.amenities.length - (isMobile ? 4 : 6)} tiện nghi
                      khác
                    </div>
                  )}
                </div>
              </div>

              {/* Check-in/check-out times */}
              {(hotel.checkInTime || hotel.checkOutTime) && (
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-1">Thời gian:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {hotel.checkInTime && (
                      <div className="text-sm text-gray-700">
                        <span className="font-medium">Nhận phòng:</span>{' '}
                        {hotel.checkInTime}
                      </div>
                    )}
                    {hotel.checkOutTime && (
                      <div className="text-sm text-gray-700">
                        <span className="font-medium">Trả phòng:</span>{' '}
                        {hotel.checkOutTime}
                      </div>
                    )}
                  </div>
                </div>
              )}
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
              {hotel.discount && hotel.discount > 0 && (
                <div className="flex items-center">
                  <span className="text-sm line-through text-gray-500 mr-2">
                    {formatCurrency(hotel.priceRange.min)}
                  </span>
                  <span className="text-xs px-1.5 py-0.5 bg-green-100 text-green-800 rounded-sm">
                    -{hotel.discount}%
                  </span>
                </div>
              )}
              <div className="flex items-center">
                <span className="text-xl font-semibold text-blue-600">
                  {formatCurrency(discountedPrice)}
                </span>
                <span className="text-sm text-gray-600 ml-1">/ đêm</span>
              </div>
            </div>

            {/* Updated to match the style in TourPreviewModal */}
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
              className={`flex items-center px-3 py-1.5 rounded ${
                currentIndex === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1" />
              Trước
            </button>

            <div className="text-sm text-gray-600">
              {currentIndex + 1} / {totalHotels}
            </div>

            <button
              onClick={onNext}
              disabled={currentIndex === totalHotels - 1}
              className={`flex items-center px-3 py-1.5 rounded ${
                currentIndex === totalHotels - 1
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
          title={hotel.title}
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
          title={hotel.title}
          width="large"
          contentClassName="p-0"
        >
          {/* Setting fixed height for desktop */}
          <div className="flex flex-col h-[600px] max-h-[85vh]">
            <ModalContent />
          </div>
        </CenterModal>
      )}

      {/* Use the enhanced image gallery viewer component */}
      {viewerOpen && (
        <ImageGalleryViewer
          images={roomImages}
          title={hotel.title}
          initialIndex={currentImageIndex}
          altText={hotel.title || 'Hotel image'}
          isFullscreenModal={true}
          onClose={() => setViewerOpen(false)}
          zIndex={80}
        />
      )}
    </>
  );
};

export default HotelPreviewModal;
