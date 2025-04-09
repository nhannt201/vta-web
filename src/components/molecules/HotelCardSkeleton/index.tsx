'use client';
import React from 'react';

interface HotelCardSkeletonProps {
  // Optional props for customization
  className?: string;
}

const HotelCardSkeleton: React.FC<HotelCardSkeletonProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-md overflow-hidden animate-pulse ${className}`}
    >
      {/* Image skeleton with location overlay */}
      <div className="relative h-48">
        <div className="w-full h-full bg-gray-200" />
        {/* Location skeleton */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/20 to-transparent p-3">
          <div className="flex items-center">
            <div className="h-4 w-4 bg-gray-300 rounded-full mr-1" />
            <div className="h-4 bg-gray-300 rounded w-24" />
          </div>
        </div>

        {/* Discount tag skeleton - sometimes present */}
        {Math.random() > 0.5 && (
          <div className="absolute top-3 left-3 bg-gray-300 w-10 h-5 rounded-md" />
        )}
      </div>

      {/* Content section */}
      <div className="p-4">
        {/* Hotel title and star rating */}
        <div className="flex justify-between items-start mb-2">
          <div className="h-5 bg-gray-200 rounded w-3/5" />
          <div className="flex items-center">
            <div className="h-4 w-4 bg-gray-300 rounded mr-1" />
            <div className="h-4 bg-gray-300 rounded w-6" />
          </div>
        </div>

        {/* Guest capacity info */}
        <div className="flex items-center mb-3">
          <div className="h-4 w-4 bg-gray-300 rounded mr-1" />
          <div className="h-4 bg-gray-200 rounded w-28" />
        </div>

        {/* Price section */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
          <div>
            {/* Sometimes has a discounted price */}
            {Math.random() > 0.5 && (
              <div className="h-3 bg-gray-200 rounded w-16 mb-1" />
            )}
            <div className="h-5 bg-gray-300 rounded w-20" />
          </div>

          {/* Details button */}
          <div className="h-8 bg-gray-300 rounded-lg w-24" />
        </div>
      </div>
    </div>
  );
};

export default HotelCardSkeleton;
