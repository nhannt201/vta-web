'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import {
  XMarkIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsPointingOutIcon,
} from '@heroicons/react/24/solid';

interface ImageGalleryViewerProps {
  images: string[];
  title: string;
  initialIndex?: number;
  altText?: string;
  zIndex?: number;
  isFullscreenModal?: boolean;
  onClose?: () => void;
}

const ImageGalleryViewer: React.FC<ImageGalleryViewerProps> = ({
  images,
  title,
  initialIndex = 0,
  altText,
  zIndex = 70,
  isFullscreenModal = false,
  onClose,
}) => {
  // States
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [fullscreen, setFullscreen] = useState(isFullscreenModal);

  // Filter images to remove duplicates
  const uniqueImages = [...new Set(images)];

  // Limit thumbnail images based on screen size
  const maxThumbnails = isMobile ? 2 : isTablet ? 3 : 5;
  const visibleThumbnails = uniqueImages.slice(0, maxThumbnails);
  const remainingCount = uniqueImages.length - maxThumbnails;

  // Check device type
  useEffect(() => {
    const checkDeviceType = () => {
      setIsMobile(window.innerWidth < 640);
      setIsTablet(window.innerWidth >= 640 && window.innerWidth < 1024);
    };

    checkDeviceType();
    window.addEventListener('resize', checkDeviceType);
    return () => window.removeEventListener('resize', checkDeviceType);
  }, []);

  // Update state if initialIndex changes
  useEffect(() => {
    if (initialIndex >= 0 && initialIndex < uniqueImages.length) {
      setCurrentIndex(initialIndex);
    }
  }, [initialIndex, uniqueImages.length]);

  // Handle SSR
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  // Navigation functions
  const nextImage = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % uniqueImages.length);
  }, [uniqueImages.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex(
      prev => (prev - 1 + uniqueImages.length) % uniqueImages.length,
    );
  }, [uniqueImages.length]);

  // Toggle fullscreen functionality
  const toggleFullscreen = useCallback(() => {
    const newState = !fullscreen;
    setFullscreen(newState);

    // If provided a custom close handler and we're closing
    if (!newState && onClose) {
      onClose();
    }
  }, [fullscreen, onClose]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!fullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        toggleFullscreen();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullscreen, nextImage, prevImage, toggleFullscreen]);

  // Prevent body scrolling when viewer is open
  useEffect(() => {
    if (fullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [fullscreen]);

  // Early return if no images
  if (!uniqueImages.length) return null;

  // Don't render fullscreen viewer on server or if not open
  if (fullscreen && (!isMounted || uniqueImages.length === 0)) return null;

  // Render fullscreen gallery
  const renderFullscreenGallery = () => {
    if (!isMounted || !fullscreen) return null;

    return createPortal(
      <div
        className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[70]"
        style={{ zIndex }}
      >
        <div className="relative w-full h-full flex flex-col">
          {/* Close button */}
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={toggleFullscreen}
              className="text-white bg-black/40 p-3 hover:bg-white/30 rounded-full transition-colors"
              aria-label="Close gallery"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Main image area */}
          <div className="flex-1 flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl h-[80vh]">
              <Image
                src={uniqueImages[currentIndex]}
                alt={`${altText || title} ${currentIndex + 1}`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 80vw, 70vw"
                priority
              />
            </div>
          </div>

          {/* Side navigation buttons */}
          <button
            className={`absolute left-2 md:left-6 top-1/2 transform -translate-y-1/2 
                      bg-black/40 text-white ${isMobile ? 'p-3' : 'p-4'} 
                      rounded-full hover:bg-white/30 transition-colors`}
            onClick={prevImage}
            aria-label="Previous image"
          >
            <ArrowLeftIcon className={`${isMobile ? 'w-6 h-6' : 'w-8 h-8'}`} />
          </button>

          <button
            className={`absolute right-2 md:right-6 top-1/2 transform -translate-y-1/2 
                      bg-black/40 text-white ${isMobile ? 'p-3' : 'p-4'} 
                      rounded-full hover:bg-white/30 transition-colors`}
            onClick={nextImage}
            aria-label="Next image"
          >
            <ArrowRightIcon className={`${isMobile ? 'w-6 h-6' : 'w-8 h-8'}`} />
          </button>

          {/* Bottom navigation indicator */}
          <div className="absolute bottom-4 left-0 right-0 py-3 flex justify-center items-center">
            <div className="bg-black/60 px-4 py-2 rounded-full text-white text-sm font-medium">
              {currentIndex + 1} / {uniqueImages.length}
            </div>
          </div>

          {/* Thumbnails row at bottom */}
          <div className="h-14 sm:h-16 md:h-20 bg-black/80 flex items-center px-2 sm:px-4 overflow-x-auto hide-scrollbar">
            <div className="flex space-x-1 sm:space-x-2 md:space-x-3">
              {uniqueImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-10 sm:h-12 md:h-16 w-14 sm:w-16 md:w-24 flex-shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                    currentIndex === index
                      ? 'border-white'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View image ${index + 1}`}
                  aria-current={currentIndex === index ? 'true' : 'false'}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 640px) 56px, (max-width: 768px) 64px, 96px"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>,
      document.body,
    );
  };

  // If it's specifically a modal, only render the fullscreen view
  if (isFullscreenModal) {
    return renderFullscreenGallery();
  }

  // Otherwise render the gallery with thumbnails
  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3">
        {/* Main featured image - larger */}
        <div className="md:col-span-2 relative h-56 sm:h-72 md:h-80 lg:h-96 rounded-lg overflow-hidden">
          <Image
            src={uniqueImages[0]}
            alt={title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 50vw"
            priority
          />

          {/* Fullscreen button */}
          <button
            onClick={toggleFullscreen}
            className="absolute bottom-3 right-3 bg-black/60 text-white rounded-lg px-2 py-1 text-xs sm:text-sm flex items-center hover:bg-black/80 transition-colors"
            aria-label="View in fullscreen"
          >
            <ArrowsPointingOutIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
            <span className="hidden xs:inline">Xem tất cả ảnh</span>
            <span className="xs:hidden">Xem ảnh</span>
          </button>
        </div>

        {/* Smaller thumbnails - for medium+ screens */}
        <div className="hidden md:grid grid-rows-2 gap-3">
          {visibleThumbnails.slice(1, 3).map((image, index) => (
            <div
              key={index}
              className="relative h-full rounded-lg overflow-hidden cursor-pointer"
              onClick={toggleFullscreen}
            >
              <Image
                src={image}
                alt={`${title} - image ${index + 2}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 0vw, (max-width: 1280px) 15vw, 12vw"
              />
            </div>
          ))}

          {/* Additional thumbnail with counter if needed */}
          {remainingCount > 0 && uniqueImages.length > maxThumbnails && (
            <div
              className="relative row-span-1 rounded-lg overflow-hidden cursor-pointer"
              onClick={toggleFullscreen}
            >
              <Image
                src={uniqueImages[maxThumbnails]}
                alt={`${title} - more images`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500 brightness-50"
                sizes="(max-width: 1024px) 0vw, (max-width: 1280px) 15vw, 12vw"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-sm sm:text-base font-medium">
                  +{remainingCount} ảnh
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Mobile thumbnails row */}
        <div className="flex md:hidden space-x-2 mt-2">
          {uniqueImages.slice(1, 3).map((image, index) => (
            <div
              key={index}
              className="relative h-28 flex-1 rounded-lg overflow-hidden cursor-pointer"
              onClick={toggleFullscreen}
            >
              <Image
                src={image}
                alt={`${title} - image ${index + 2}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 30vw, (max-width: 768px) 25vw, 0vw"
              />
            </div>
          ))}

          {/* Show more images thumbnail for mobile */}
          {uniqueImages.length > 3 && (
            <div
              className="relative h-28 flex-1 rounded-lg overflow-hidden cursor-pointer"
              onClick={toggleFullscreen}
            >
              <Image
                src={uniqueImages[3]}
                alt={`${title} - more images`}
                fill
                className="object-cover brightness-50"
                sizes="(max-width: 640px) 30vw, (max-width: 768px) 25vw, 0vw"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  +{uniqueImages.length - 3} ảnh
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Render fullscreen gallery when activated */}
      {renderFullscreenGallery()}

      {/* Custom scrollbar styling */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ImageGalleryViewer;
