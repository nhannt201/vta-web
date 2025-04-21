'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import NewsCategoriesTemplate from '@/components/templates/AdminNewsTemplate/NewsCategoriesTemplate';

const NewsCategoriesPage: React.FC = () => {
    return (
        <AdminTemplate>
            <NewsCategoriesTemplate />
        </AdminTemplate>
    );
};

export default NewsCategoriesPage;
