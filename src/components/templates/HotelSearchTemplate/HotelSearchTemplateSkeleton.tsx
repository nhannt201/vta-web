'use client';
import React from 'react';
import SearchHotelSkeleton from './SearchHotelSkeleton';
import HotelFilterPanelSkeleton from './HotelFilterPanelSkeleton';
import HotelListSkeleton from './HotelListSkeleton';

const HotelSearchTemplateSkeleton: React.FC = () => {
    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Search skeleton */}
                <div className="mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                    <SearchHotelSkeleton />
                </div>

                <div className="lg:flex gap-6">
                    {/* Filter sidebar skeleton */}
                    <div className="lg:w-1/4 mb-6 lg:mb-0">
                        <HotelFilterPanelSkeleton />
                    </div>

                    {/* Hotel list skeleton */}
                    <div className="lg:w-3/4">
                        <div className="bg-white pb-4">
                            <div className="h-8 w-40 bg-gray-200 rounded-md mb-4"></div>
                        </div>
                        <HotelListSkeleton />
                    </div>
                </div>

                {/* Explore Stays Section skeleton */}
                <div className="mt-12 animate-pulse">
                    <div className="h-10 bg-gray-200 rounded w-1/3 mb-6"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="bg-gray-100 h-64 rounded-lg"></div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelSearchTemplateSkeleton;
