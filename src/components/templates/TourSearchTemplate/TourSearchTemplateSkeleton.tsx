'use client';
import React from 'react';
import SearchTourSkeleton from './SearchTourSkeleton';
import TourFilterPanelSkeleton from './TourFilterPanelSkeleton';
import TourListSkeleton from './TourListSkeleton';
import ExploreToursSkeletion from '../../organisms/ExploreToursSkeletom';

const TourSearchTemplateSkeleton: React.FC = () => {
    return (
        <div className="min-h-screen">
            <div className="container mx-auto py-6 px-4">
                {/* Search skeleton */}
                <div className="mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                    <SearchTourSkeleton />
                </div>

                <div className="lg:flex gap-6">
                    {/* Filter sidebar skeleton */}
                    <div className="lg:w-1/4 mb-6 lg:mb-0">
                        <TourFilterPanelSkeleton />
                    </div>

                    {/* Tour list skeleton */}
                    <div className="lg:w-3/4">
                        <div className="bg-white pb-4">
                            <div className="h-8 w-40 bg-gray-200 rounded-md mb-4"></div>
                        </div>
                        <TourListSkeleton />
                    </div>
                </div>

                {/* Explore Tours Section skeleton */}
                <div className="mt-12">
                    <ExploreToursSkeletion />
                </div>
            </div>
        </div>
    );
};

export default TourSearchTemplateSkeleton;
