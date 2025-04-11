'use client';
import React from 'react';
import { HotelContent } from '@/types/content';
import dynamic from 'next/dynamic';
import HotelCardSkeleton from '../HotelCardSkeleton';

interface HotelListProps {
    hotels: HotelContent[];
    onQuickView: (hotel: HotelContent) => void;
}

// Dynamic imports with loading states using the built-in Next.js dynamic loading
const HotelCard = dynamic(() => import('../HotelCard'), {
    ssr: false,
    loading: () => <HotelCardSkeleton />
});

const HotelList: React.FC<HotelListProps> = ({ hotels, onQuickView }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {hotels.map(hotel => (
                <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    onQuickView={onQuickView}
                />
            ))}
        </div>
    );
};

export default HotelList;
