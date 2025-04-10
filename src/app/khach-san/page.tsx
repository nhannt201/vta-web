
import Loading from '@/components/atoms/Loading';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import HotelSearchTemplate from '@/components/templates/HotelSearchTemplate';
import { Metadata } from 'next';
import React, { Suspense } from 'react';

type Props = {
    searchParams: Promise<{ q?: string }>;
};
export const generateMetadata = async ({ searchParams }: Props): Promise<Metadata> => {
    const query = (await searchParams).q || '';

    return {
        title: query
            ? `${query}`
            : `Khách sạn`,
        description: query
            ? `Kết quả tìm kiếm khách sạn cho "${query}" tại Vietnam Tickets`
            : `Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets`,
    };
};


const HotelSearchPage = () => {
    return <LayoutWrapper> <Suspense fallback={<Loading size="lg" fullScreen={true} showText={true} />}><HotelSearchTemplate /></Suspense></LayoutWrapper>;
};

export default HotelSearchPage;
