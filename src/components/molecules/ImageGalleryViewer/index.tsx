import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import {
  XMarkIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";

interface ImageGalleryViewerProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  initialIndex?: number;
  altText?: string;
  zIndex?: number;
}

const ImageGalleryViewer: React.FC<ImageGalleryViewerProps> = ({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
  altText = "Image",
  zIndex = 70,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if on mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Update state if initialIndex changes
  useEffect(() => {
    if (initialIndex >= 0 && initialIndex < images.length) {
      setCurrentIndex(initialIndex);
    }
  }, [initialIndex, images.length]);

  // Handle SSR
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        nextImage();
      } else if (e.key === "ArrowLeft") {
        prevImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, nextImage, prevImage]);

  // Prevent body scrolling when viewer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Don't render anything on server or if not open
  if (!isMounted || !isOpen || images.length === 0) return null;

  const viewerContent = (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[70]"
      style={{ zIndex: zIndex }}
      onClick={onClose}
    >
      <div
        className="relative w-full h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={onClose}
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
              src={images[currentIndex]}
              alt={`${altText} ${currentIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
        </div>

        {/* Side navigation buttons - visible on all devices but styled differently */}
        {/* Left arrow (previous) */}
        <button
          className={`absolute left-2 md:left-6 top-1/2 transform -translate-y-1/2 
                    bg-black/40 text-white ${isMobile ? "p-3" : "p-4"} 
                    rounded-full hover:bg-white/30 transition-colors`}
          onClick={(e) => {
            e.stopPropagation();
            prevImage();
          }}
          aria-label="Previous image"
        >
          <ArrowLeftIcon className={`${isMobile ? "w-6 h-6" : "w-8 h-8"}`} />
        </button>

        {/* Right arrow (next) */}
        <button
          className={`absolute right-2 md:right-6 top-1/2 transform -translate-y-1/2 
                    bg-black/40 text-white ${isMobile ? "p-3" : "p-4"} 
                    rounded-full hover:bg-white/30 transition-colors`}
          onClick={(e) => {
            e.stopPropagation();
            nextImage();
          }}
          aria-label="Next image"
        >
          <ArrowRightIcon className={`${isMobile ? "w-6 h-6" : "w-8 h-8"}`} />
        </button>

        {/* Bottom navigation indicator */}
        <div className="absolute bottom-4 left-0 right-0 py-3 flex justify-center items-center">
          <div className="bg-black/60 px-4 py-2 rounded-full text-white text-sm font-medium">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(viewerContent, document.body);
};

export default ImageGalleryViewer;
