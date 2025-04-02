import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XMarkIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";
import { createPortal } from "react-dom";

interface EnhancedImageGalleryProps {
  images: string[];
  title: string;
}

const EnhancedImageGallery: React.FC<EnhancedImageGalleryProps> = ({
  images,
  title,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Check client-side mounting status and device type
  useEffect(() => {
    setMounted(true);

    const checkDeviceType = () => {
      setIsMobile(window.innerWidth < 640);
      setIsTablet(window.innerWidth >= 640 && window.innerWidth < 1024);
    };

    checkDeviceType();
    window.addEventListener("resize", checkDeviceType);

    return () => window.removeEventListener("resize", checkDeviceType);
  }, []);

  // Filter images to remove duplicates
  const uniqueImages = [...new Set(images)];

  // Helper function to navigate through gallery
  const navigateGallery = useCallback(
    (direction: number) => {
      const newIndex =
        (currentIndex + direction + uniqueImages.length) % uniqueImages.length;
      setCurrentIndex(newIndex);
    },
    [currentIndex, uniqueImages.length]
  );

  // Handle fullscreen toggle - prevent body scroll when in fullscreen
  const toggleFullscreen = () => {
    if (fullscreen) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
    setFullscreen(!fullscreen);
  };

  // Handle keyboard navigation in fullscreen mode
  useEffect(() => {
    if (!fullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFullscreen(false);
      } else if (e.key === "ArrowLeft") {
        navigateGallery(-1);
      } else if (e.key === "ArrowRight") {
        navigateGallery(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fullscreen, currentIndex, navigateGallery]);

  // Limit thumbnail images based on screen size
  const maxThumbnails = isMobile ? 2 : isTablet ? 3 : 5;
  const visibleThumbnails = uniqueImages.slice(0, maxThumbnails);
  const remainingCount = uniqueImages.length - maxThumbnails;

  // Early return if no images
  if (!uniqueImages.length) return null;

  // Render fullscreen gallery
  const renderFullscreenGallery = () => {
    if (!mounted || !fullscreen) return null;

    return createPortal(
      <div className="fixed inset-0 bg-black z-[9999] flex flex-col">
        {/* Header with navigation - improved for better accessibility */}
        <div className="px-4 py-3 flex justify-between items-center bg-black/80">
          <button
            onClick={toggleFullscreen}
            className="text-white p-2 rounded-full hover:bg-white/10"
            aria-label="Close fullscreen gallery"
          >
            <XMarkIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
          <div className="text-white text-xs sm:text-sm font-medium">
            {currentIndex + 1} / {uniqueImages.length}
          </div>
          <div className="w-8"></div> {/* Empty space for alignment */}
        </div>

        {/* Main image area */}
        <div className="flex-grow flex items-center justify-center relative">
          {/* Previous button */}
          <button
            onClick={() => navigateGallery(-1)}
            className="absolute left-2 sm:left-4 z-10 p-1 sm:p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
            aria-label="Previous image"
          >
            <ArrowLeftIcon className="h-4 w-4 sm:h-6 sm:w-6" />
          </button>

          {/* Current image with fade transition */}
          <div className="w-full h-full relative flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full max-w-4xl mx-auto flex items-center justify-center"
              >
                <div className="relative w-full h-full p-4 sm:p-8">
                  <Image
                    src={uniqueImages[currentIndex]}
                    alt={`${title} - image ${currentIndex + 1}`}
                    className="object-contain"
                    fill
                    sizes="100vw"
                    priority
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next button */}
          <button
            onClick={() => navigateGallery(1)}
            className="absolute right-2 sm:right-4 z-10 p-1 sm:p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
            aria-label="Next image"
          >
            <ArrowRightIcon className="h-4 w-4 sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Thumbnails navigation - responsive sizing and spacing */}
        <div className="h-14 sm:h-16 md:h-20 bg-black/80 flex items-center px-2 sm:px-4 overflow-x-auto hide-scrollbar">
          <div className="flex space-x-1 sm:space-x-2 md:space-x-3">
            {uniqueImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-10 sm:h-12 md:h-16 w-14 sm:w-16 md:w-24 flex-shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                  currentIndex === index
                    ? "border-white"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
                aria-label={`View image ${index + 1}`}
                aria-current={currentIndex === index ? "true" : "false"}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="object-cover"
                    fill
                    sizes="96px"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>,
      document.body
    );
  };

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
            sizes="(max-width: 768px) 100vw, 66vw"
            priority
          />

          {/* Fullscreen button - improved for mobile */}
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

        {/* Smaller thumbnails - responsive grid - only visible on medium+ screens */}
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
                sizes="33vw"
              />
            </div>
          ))}

          {/* Additional thumbnail that shows "More images" counter if needed */}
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
                sizes="33vw"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-sm sm:text-base font-medium">
                  +{remainingCount} ảnh
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Mobile thumbnails row - only visible on small screens */}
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
                sizes="50vw"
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
                sizes="50vw"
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

      {/* Render fullscreen gallery when active */}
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

export default EnhancedImageGallery;
