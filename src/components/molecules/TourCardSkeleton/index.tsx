'use client';
import React from 'react';

const TourCardSkeleton: React.FC = () => {
    return (
        <div className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 animate-pulse">
            {/* Tour image skeleton */}
            <div className="relative h-48 w-full bg-gray-200"></div>

            {/* Tour content */}
            <div className="p-4 flex flex-col flex-grow">
                {/* Tour title skeleton */}
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-1"></div>

                {/* Tour rating skeleton */}
                <div className="flex items-center mb-2">
                    <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="h-4 w-4 bg-gray-200 rounded"></div>
                        ))}
                    </div>
                    <div className="w-8 h-3 bg-gray-200 rounded ml-1"></div>
                </div>

                {/* Tour details skeleton */}
                <div className="space-y-1.5 mb-3">
                    {/* Location */}
                    <div className="flex items-center">
                        <div className="h-4 w-4 bg-gray-200 rounded-full mr-1 flex-shrink-0"></div>
                        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center">
                        <div className="h-4 w-4 bg-gray-200 rounded-full mr-1 flex-shrink-0"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>

                    {/* Departure */}
                    <div className="flex items-center">
                        <div className="h-4 w-4 bg-gray-200 rounded-full mr-1 flex-shrink-0"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                </div>

                {/* Tour highlights skeleton */}
                <div className="mb-3 flex-grow">
                    <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>

                {/* Price skeleton */}
                <div className="mt-auto">
                    <div className="flex items-baseline mb-2">
                        <div className="h-6 bg-gray-200 rounded w-24 mr-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </div>

                    {/* Action buttons skeleton */}
                    <div className="flex space-x-2">
                        <div className="flex-1 h-8 bg-gray-200 rounded"></div>
                        <div className="flex-1 h-8 bg-gray-300 rounded"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TourCardSkeleton;
