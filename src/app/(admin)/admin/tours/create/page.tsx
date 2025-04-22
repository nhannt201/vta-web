'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import TourCreateTemplate from '@/components/templates/AdminTourTemplate/TourCreateTemplate';

const TourCreatePage: React.FC = () => {
    return (
        <AdminTemplate>
            <TourCreateTemplate />
        </AdminTemplate>
    );
};

export default TourCreatePage;
