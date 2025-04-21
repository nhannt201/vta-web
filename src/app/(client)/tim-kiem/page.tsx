
import React from 'react';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import dynamic from 'next/dynamic';

const SearchTemplate = dynamic(() => import('@/components/templates/SearchTemplate'));

type Props = {
    searchParams: Promise<{ q?: string }>;
};

export const generateMetadata = async ({ searchParams }: Props): Promise<Metadata> => {
    const query = (await searchParams).q || '';

    return {
        title: query
            ? `Kết quả tìm kiếm: ${query}}`
            : `Tìm kiếm`,
        description: query
            ? `Kết quả tìm kiếm cho "${query}" tại Vietnam Tickets`
            : `Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets`,
    };
};

export default async function SearchPage({ searchParams }: Props) {
    const params = await searchParams;
    const query = params.q || '';
    return (
        <LayoutWrapper>
            <SearchTemplate query={query} />
        </LayoutWrapper>
    );
}
