'use client';
import React from 'react';

const HotelCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 animate-pulse h-full flex flex-col">
      {/* Image section with location overlay */}
      <div className="relative h-48">
        <div className="w-full h-full bg-gray-200"></div>

        {/* Location overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-500/30 to-transparent p-3">
          <div className="flex items-center">
            <div className="h-4 w-4 bg-gray-300 rounded-full mr-1 flex-shrink-0"></div>
            <div className="h-4 bg-gray-300 rounded w-24"></div>
          </div>
        </div>

        {/* Discount tag - randomly shown */}
        {Math.random() > 0.5 && (
          <div className="absolute top-3 left-3 bg-gray-300 w-12 h-6 rounded-md"></div>
        )}
      </div>

      {/* Content section */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Hotel title and star rating */}
        <div className="flex justify-between items-start mb-2">
          <div className="h-5 bg-gray-200 rounded w-3/5"></div>
          <div className="flex items-center">
            <div className="h-4 w-4 bg-gray-300 rounded mr-1"></div>
            <div className="h-4 bg-gray-300 rounded w-6"></div>
          </div>
        </div>

        {/* Guest capacity range */}
        <div className="flex items-center mb-3">
          <div className="h-4 w-4 bg-gray-300 rounded mr-1 flex-shrink-0"></div>
          <div className="h-4 bg-gray-200 rounded w-28"></div>
        </div>

        {/* Spacer to match HotelCard layout */}
        <div className="flex-grow"></div>

        {/* Price section */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
          <div>
            {/* Discounted price - randomly shown */}
            {Math.random() > 0.5 && (
              <div className="h-3 bg-gray-200 rounded w-16 block mb-1"></div>
            )}
            <div className="inline-flex items-center">
              <div className="h-5 bg-gray-300 rounded w-20"></div>
              <div className="h-3 bg-gray-200 rounded w-10 ml-1"></div>
            </div>
          </div>

          {/* Details button */}
          <div className="h-8 bg-gray-300 rounded-lg w-24"></div>
        </div>
      </div>
    </div>
  );
};

export default HotelCardSkeleton;
