import React, { Suspense } from 'react';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { Metadata } from 'next';
import DatacomFlightPlugin from '@/components/organisms/DatacomFlightPlugin';
import FlightSearchTemplateSkeleton from '@/components/templates/FlightSearchTemplate/FlightSearchTemplateSkeleton';

export const metadata: Metadata = {
    title: 'Đặt vé máy bay giá rẻ - Vietnam Tickets',
    description: 'Tìm kiếm và đặt vé máy bay giá rẻ với Vietnam Tickets. So sánh giá từ nhiều hãng hàng không, đặt vé nhanh chóng và an toàn.',
    keywords: 'vé máy bay, đặt vé máy bay, vé máy bay giá rẻ, Vietnam Tickets',
    openGraph: {
        title: 'Đặt vé máy bay giá rẻ - Vietnam Tickets',
        description: 'Tìm kiếm và đặt vé máy bay giá rẻ với Vietnam Tickets',
        type: 'website',
    },
};

export default function FlightPage() {
    return (
        <Suspense fallback={<FlightSearchTemplateSkeleton />}>
            <LayoutWrapper className="pb-4" >
                <div className="min-h-screen bg-gray-50">
                    <DatacomFlightPlugin
                        flightUrl="/ve-may-bay"
                        apiKey="DTC10978"
                        className="w-full"
                    />
                </div>
            </LayoutWrapper>
        </Suspense>
    );
}
