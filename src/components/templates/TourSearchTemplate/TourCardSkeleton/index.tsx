'use client';
import React from 'react';

const TourCardSkeleton: React.FC = () => {
    return (
        <div className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 animate-pulse">
            {/* Tour image skeleton with overlays */}
            <div className="relative h-48 w-full bg-gray-200">
                {/* Location overlay skeleton */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-3">
                    <div className="flex items-center">
                        <div className="h-4 w-4 bg-gray-300 rounded-full mr-1 flex-shrink-0"></div>
                        <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                    </div>
                </div>

                {/* Rating skeleton - top right */}
                <div className="absolute top-2 right-2 bg-gray-300 px-2 py-1 rounded-lg flex items-center w-14 h-6">
                </div>

                {/* Discount tag skeleton - top left */}
                <div className="absolute top-2 left-2 bg-gray-300 w-10 h-6 rounded-lg">
                </div>
            </div>

            {/* Content section */}
            <div className="p-4 flex flex-col flex-grow">
                {/* Tour title skeleton */}
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>

                {/* Tour details skeleton */}
                <div className="mb-4 flex-grow space-y-1.5">
                    {/* Duration */}
                    <div className="flex items-center">
                        <div className="h-4 w-4 bg-gray-200 rounded-full mr-1 flex-shrink-0"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>

                    {/* Departure & Group size */}
                    <div className="flex items-center">
                        <div className="h-4 w-4 bg-gray-200 rounded-full mr-1 flex-shrink-0"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                </div>

                {/* Price skeleton */}
                <div className="mb-3">
                    <div className="flex items-baseline">
                        <div className="h-6 bg-gray-200 rounded w-24 mr-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </div>
                </div>

                {/* Action button skeleton */}
                <div className="h-10 bg-gray-200 rounded-lg w-full"></div>
            </div>
        </div>
    );
};

export default TourCardSkeleton;
