'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import NewsViewTemplate from '@/components/templates/AdminNewsTemplate/NewsViewTemplate';

interface NewsViewPageProps {
    params: {
        id: string;
    };
}

const NewsViewPage: React.FC<NewsViewPageProps> = ({ params }) => {
    const newsId = parseInt(params.id);

    return (
        <AdminTemplate>
            <NewsViewTemplate newsId={newsId} />
        </AdminTemplate>
    );
};

export default NewsViewPage;
