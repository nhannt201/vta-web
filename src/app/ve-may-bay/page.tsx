
import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/loading';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';

// export const metadata: Metadata = {
//     title: 'Vé máy bay giá rẻ | Vietnam Tickets',
//     description: 'Tìm và đặt vé máy bay giá rẻ cho các chuyến bay trong nước và quốc tế tại Vietnam Tickets. So sánh giá vé từ nhiều hãng hàng không và đặt vé với giá tốt nhất.',
// };

export default function FlightSearchPage() {
    return (
        <LayoutWrapper>
            <Suspense fallback={<Loading />}>
                <FlightSearchTemplate />
            </Suspense>
        </LayoutWrapper>
    );
}
