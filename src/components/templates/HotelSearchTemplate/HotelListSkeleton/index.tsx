'use client';
import React from 'react';
import HotelCardSkeleton from '../HotelCardSkeleton';

interface HotelListSkeletonProps {
    count?: number;
}

const HotelListSkeleton: React.FC<HotelListSkeletonProps> = ({ count = 6 }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: count }).map((_, index) => (
                <HotelCardSkeleton key={index} />
            ))}
        </div>
    );
};

export default HotelListSkeleton;
