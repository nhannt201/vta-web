'use client';
import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';



const FlightDatePriceHeaderSkeleton: React.FC = () => {
    const isMobile = useFlightBookingStore((state) => state.isMobileView);


    return (
        <div className="bg-blue-50 px-4 py-3 rounded-lg mb-4">
            <div className="flex items-center justify-between mb-2">
                <button
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                    disabled
                    aria-label="Previous day"
                >
                    <ChevronLeftIcon className="h-5 w-5" />
                </button>

                {/* Replace h3 with skeleton */}
                <div className="h-5 w-32 bg-gray-200 rounded animate-pulse"></div>

                <button
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                    disabled
                    aria-label="Next day"
                >
                    <ChevronRightIcon className="h-5 w-5" />
                </button>
            </div>            <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
                {[...Array(isMobile ? 3 : 7)].map((_, index) => (
                    <div
                        key={`skeleton-day-${index}`}
                        className="p-2 rounded-lg flex flex-col items-center justify-center bg-white"
                    >
                        {/* Day of week skeleton */}
                        <div className="h-3 w-8 bg-gray-200 rounded animate-pulse mb-1"></div>

                        {/* Date skeleton */}
                        <div className="h-4 w-10 bg-gray-200 rounded animate-pulse mb-1"></div>

                        {/* Price skeleton */}
                        <div className="h-4 w-12 bg-gray-200 rounded animate-pulse mt-1"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FlightDatePriceHeaderSkeleton;
