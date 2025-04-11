'use client';
import React from 'react';
import { TourContent } from '@/types/content';
import dynamic from 'next/dynamic';
import TourCardSkeleton from '../TourCardSkeleton';

interface TourListProps {
    tours: TourContent[];
    onQuickView: (tour: TourContent) => void;
}

// Dynamic imports with loading states
const TourCard = dynamic(() => import('../TourCard'), {
    ssr: false,
    loading: () => <TourCardSkeleton />
});

const TourList: React.FC<TourListProps> = ({ tours, onQuickView }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tours.map(tour => (
                <TourCard
                    key={tour.id}
                    tour={tour}
                    onQuickView={onQuickView}
                />
            ))}
        </div>
    );
};

export default TourList;
