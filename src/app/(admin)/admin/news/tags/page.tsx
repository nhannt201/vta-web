'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import NewsTagsTemplate from '@/components/templates/AdminNewsTemplate/NewsTagsTemplate';

const NewsTagsPage: React.FC = () => {
    return (
        <AdminTemplate>
            <NewsTagsTemplate />
        </AdminTemplate>
    );
};

export default NewsTagsPage;
