'use client';
import React from 'react';
import TourCardSkeleton from '../TourCardSkeleton';

interface TourListSkeletonProps {
    count?: number;
}

const TourListSkeleton: React.FC<TourListSkeletonProps> = ({ count = 6 }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: count }).map((_, index) => (
                <TourCardSkeleton key={index} />
            ))}
        </div>
    );
};

export default TourListSkeleton;
