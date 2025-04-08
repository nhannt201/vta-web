import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

interface CarouselNavigationProps {
  onScrollLeft?: () => void;
  onScrollRight?: () => void;
  carouselRef?: React.RefObject<HTMLDivElement>;
  className?: string;
  buttonClassName?: string;
}

const CarouselNavigation = ({
  onScrollLeft,
  onScrollRight,
  carouselRef,
  className = "",
  buttonClassName = "",
}: CarouselNavigationProps) => {
  // Default scroll handlers if not provided
  const handleScrollLeft =
    onScrollLeft ||
    (() => {
      if (carouselRef?.current) {
        let scrollDistance = -340;
        if (window.innerWidth < 640) scrollDistance = -270;
        if (window.innerWidth < 400) scrollDistance = -230;
        carouselRef.current.scrollBy({
          left: scrollDistance,
          behavior: "smooth",
        });
      }
    });

  const handleScrollRight =
    onScrollRight ||
    (() => {
      if (carouselRef?.current) {
        let scrollDistance = 340;
        if (window.innerWidth < 640) scrollDistance = 270;
        if (window.innerWidth < 400) scrollDistance = 230;
        carouselRef.current.scrollBy({
          left: scrollDistance,
          behavior: "smooth",
        });
      }
    });

  return (
    <div className={`flex items-center space-x-1 sm:space-x-2 ${className}`}>
      <button
        onClick={handleScrollLeft}
        className={`flex items-center justify-center w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-full shadow-sm bg-white hover:bg-gray-100 transition-colors ${buttonClassName}`}
        aria-label="Scroll left"
      >
        <ChevronLeftIcon className="w-4 h-4 xs:w-5 xs:h-5" />
      </button>
      <button
        onClick={handleScrollRight}
        className={`flex items-center justify-center w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-full shadow-sm bg-white hover:bg-gray-100 transition-colors ${buttonClassName}`}
        aria-label="Scroll right"
      >
        <ChevronRightIcon className="w-4 h-4 xs:w-5 xs:h-5" />
      </button>
    </div>
  );
};

export default CarouselNavigation;
