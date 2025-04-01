import React, { useState, useEffect } from "react";
import NextImage from "next/image";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PhotoIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

interface EnhancedImageGalleryProps {
  images: string[];
  title: string;
}

const EnhancedImageGallery: React.FC<EnhancedImageGalleryProps> = ({
  images,
  title,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showFullGallery, setShowFullGallery] = useState(false);

  // Preload image
  useEffect(() => {
    const img = new Image();
    img.onload = () => setIsLoaded(true);
    img.src = images[currentImageIndex];
  }, [currentImageIndex, images]);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const selectImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  // Determine optimal layout based on image count
  const getGalleryLayout = () => {
    if (images.length <= 1) {
      return (
        <div className="h-[400px] relative">
          <NextImage
            src={images[0]}
            alt={title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            priority
          />
        </div>
      );
    }

    if (images.length <= 3) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-[400px]">
          {/* Main image */}
          <div className="md:col-span-1 h-full relative">
            <NextImage
              src={images[currentImageIndex]}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover rounded-l-lg"
              priority
            />
          </div>

          {/* Thumbnails column */}
          <div className="hidden md:grid grid-rows-2 gap-2 h-full">
            {images
              .filter((_, index) => index !== currentImageIndex)
              .slice(0, 2)
              .map((image, index) => (
                <div
                  key={index}
                  className="relative cursor-pointer h-full"
                  onClick={() => selectImage(images.indexOf(image))}
                >
                  <NextImage
                    src={image}
                    alt={`${title} - Image ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
          </div>
        </div>
      );
    }

    // For 4+ images
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 h-[400px]">
        {/* Main image */}
        <div className="md:col-span-2 h-full relative">
          <NextImage
            src={images[currentImageIndex]}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 66vw"
            className="object-cover rounded-l-lg"
            priority
          />
        </div>

        {/* Thumbnails column */}
        <div className="hidden md:grid grid-rows-3 gap-2 h-full">
          {images
            .filter((_, index) => index !== currentImageIndex)
            .slice(0, 3)
            .map((image, index) => (
              <div
                key={index}
                className="relative cursor-pointer h-full"
                onClick={() => selectImage(images.indexOf(image))}
              >
                <NextImage
                  src={image}
                  alt={`${title} - Image ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
                {index === 2 && images.length > 4 && (
                  <div
                    className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowFullGallery(true);
                    }}
                  >
                    <div className="text-white text-center">
                      <PhotoIcon className="h-6 w-6 mx-auto mb-1" />
                      <span>+{images.length - 4} ảnh</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {/* Gallery layout */}
      <div className="relative">
        {getGalleryLayout()}

        {/* Navigation controls - always visible on mobile, visible on hover for desktop */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white z-10 md:opacity-70 md:hover:opacity-100"
          aria-label="Previous image"
        >
          <ChevronLeftIcon className="h-5 w-5 text-gray-800" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white z-10 md:opacity-70 md:hover:opacity-100"
          aria-label="Next image"
        >
          <ChevronRightIcon className="h-5 w-5 text-gray-800" />
        </button>

        {/* View all photos button */}
        <button
          onClick={() => setShowFullGallery(true)}
          className="absolute right-4 bottom-4 bg-white rounded-full px-4 py-2 text-sm font-medium shadow-md flex items-center md:opacity-70 md:hover:opacity-100"
        >
          <PhotoIcon className="h-4 w-4 mr-1" />
          Xem tất cả ảnh
        </button>
      </div>

      {/* Full Gallery Modal */}
      {showFullGallery && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col">
          <div className="flex justify-between items-center p-4 text-white">
            <h3 className="text-xl font-medium">{title} - Bộ sưu tập ảnh</h3>
            <button
              onClick={() => setShowFullGallery(false)}
              className="p-2 rounded-full hover:bg-gray-800"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-grow flex items-center justify-center p-4">
            <div className="relative h-[70vh] w-full max-w-4xl">
              <NextImage
                src={images[currentImageIndex]}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="p-4">
            <div className="flex justify-between items-center mb-2">
              <button
                onClick={prevImage}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              <span className="text-white">
                {currentImageIndex + 1} / {images.length}
              </span>
              <button
                onClick={nextImage}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <ChevronRightIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`h-16 cursor-pointer relative ${
                    currentImageIndex === index
                      ? "ring-2 ring-blue-500"
                      : "opacity-70"
                  }`}
                  onClick={() => selectImage(index)}
                >
                  <NextImage
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 20vw, (max-width: 1024px) 12vw, 10vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedImageGallery;
