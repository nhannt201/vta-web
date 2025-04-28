'use client';
import React from 'react';
import { createNewsArticle } from '@/actions/newsActions';
import NewsFormTemplate, { NewsFormData } from './NewsFormTemplate';

const NewsCreateTemplate: React.FC = () => {
    // Handler for saving the news article
    const handleSave = async (newsData: NewsFormData, htmlContent: string, status: 'draft' | 'publish') => {
        try {
            // Prepare data for API
            const articleData = {
                title: newsData.title.trim(),
                excerpt: newsData.excerpt.trim(),
                content: htmlContent,
                categoryId: newsData.categoryId,
                tagIds: newsData.tagIds.length > 0 ? newsData.tagIds : undefined,
                imageId: newsData.imageId ? newsData.imageId : undefined,
                isHot: newsData.isHot,
                hideAuthor: newsData.hideAuthor,
                hideImage: newsData.hideImage,
                slug: newsData.slug.trim() || undefined
            };

            // Send to API with appropriate publishing status
            const statusParam = {
                status: status === 'publish' ? 'published' as const : 'draft' as const
            };

            const response = await createNewsArticle(articleData, statusParam);

            return {
                success: !!response,
                documentId: response?.data?.documentId,
                message: response ? undefined : 'Không thể tạo bài viết. Vui lòng thử lại sau.'
            };

        } catch (error) {
            console.error('Error creating news article:', error);
            return {
                success: false,
                message: 'Có lỗi xảy ra khi tạo bài viết. Vui lòng thử lại sau.'
            };
        }
    };


    return (
        <NewsFormTemplate
            mode="create"
            pageTitle="Tạo bài viết mới"
            onSave={handleSave}
        />
    );
};

export default NewsCreateTemplate;
