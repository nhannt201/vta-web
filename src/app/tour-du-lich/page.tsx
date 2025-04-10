
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import TourSearchTemplate from '@/components/templates/TourSearchTemplate';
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
            : `Tour du lịch`,
        description: query
            ? `Kết quả tìm kiếm tour du lịch cho "${query}" tại Vietnam Tickets`
            : `Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets`,
    };
};


const TourSearchPage = () => {
    return <LayoutWrapper> <Suspense><TourSearchTemplate /></Suspense></LayoutWrapper>;
};

export default TourSearchPage;
