'use client';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import dynamic from 'next/dynamic';
import React from 'react';

const HotelSearchTemplate = dynamic(() => import('@/components/templates/HotelSearchTemplate'), { ssr: false });

const HotelSearchPage = () => {
    return <LayoutWrapper><HotelSearchTemplate /></LayoutWrapper>;
};

export default HotelSearchPage;
