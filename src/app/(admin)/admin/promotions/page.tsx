'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import PromotionListTemplate from '@/components/templates/AdminPromotionTemplate/PromotionListTemplate';

const PromotionsListPage: React.FC = () => {
    return (
        <AdminTemplate>
            <PromotionListTemplate />
        </AdminTemplate>
    );
};

export default PromotionsListPage;
