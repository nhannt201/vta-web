import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface CarouselNavigationProps {
  onScrollLeft: () => void;
  onScrollRight: () => void;
  className?: string;
  buttonClassName?: string;
}

const CarouselNavigation: React.FC<CarouselNavigationProps> = ({
  onScrollLeft,
  onScrollRight,
  className = "flex items-center gap-2",
  buttonClassName = "p-2 rounded-full bg-white text-blue-600 hover:bg-blue-50 transition-colors",
}) => {
  return (
    <div className={className}>
      <button 
        onClick={onScrollLeft}
        className={buttonClassName}
        aria-label="Xem trước"
      >
        <ChevronLeftIcon className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button 
        onClick={onScrollRight}
        className={buttonClassName}
        aria-label="Xem tiếp"
      >
        <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
    </div>
  );
};

export default CarouselNavigation;
