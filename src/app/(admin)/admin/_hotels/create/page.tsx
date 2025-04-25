'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import HotelCreateTemplate from '@/components/templates/AdminHotelTemplate/HotelCreateTemplate';

const HotelCreatePage: React.FC = () => {
    return (
        <AdminTemplate>
            <HotelCreateTemplate />
        </AdminTemplate>
    );
};

export default HotelCreatePage;
