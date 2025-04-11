'use client';
import React from 'react';
import TourCardSkeleton from '../TourCardSkeleton';

interface TourListSkeletonProps {
    count?: number;
}

const TourListSkeleton: React.FC<TourListSkeletonProps> = ({ count = 8 }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, index) => (
                <TourCardSkeleton key={index} />
            ))}
        </div>
    );
};

export default TourListSkeleton;
