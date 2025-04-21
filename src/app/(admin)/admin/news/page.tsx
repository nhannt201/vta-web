'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import NewsListTemplate from '@/components/templates/AdminNewsTemplate/NewsListTemplate';

const NewsListPage: React.FC = () => {
    return (
        <AdminTemplate>
            <NewsListTemplate />
        </AdminTemplate>
    );
};

export default NewsListPage;
