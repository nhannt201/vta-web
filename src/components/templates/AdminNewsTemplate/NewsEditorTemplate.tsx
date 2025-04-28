'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { updateNewsArticle, getNewsArticleById } from '@/actions/newsActions';
import useAdminStore from '@/store/useAdminStore';
import { canPublishNews, isNewsOwner } from '@/utils/roleUtils';
import { Loader2 } from 'lucide-react';
import NewsFormTemplate, { NewsFormData } from './NewsFormTemplate';

interface NewsEditorTemplateProps {
    articleId: string;
    serverArticleData?: NewsFormData; // Add server data prop
}

const NewsEditorTemplate: React.FC<NewsEditorTemplateProps> = ({ articleId, serverArticleData }) => {
    const router = useRouter();
    const { user } = useAdminStore();
    const [loading, setLoading] = useState(!serverArticleData);
    const [notFound, setNotFound] = useState(false);
    const [accessDenied, setAccessDenied] = useState(false);
    const [initialData, setInitialData] = useState<NewsFormData | null>(serverArticleData || null);    // Fetch the article data when component mounts (only if not provided from server)
    useEffect(() => {
        // Skip fetching if we already have data from the server
        if (serverArticleData) {
            // Check permissions for collaborators if we have server data
            if (user?.role === 'collaborator') {
                const creatorId = serverArticleData.createdById || '';

                // Collaborators can only edit their own articles
                if (!isNewsOwner(user, creatorId)) {
                    console.error('Permission denied: Collaborators can only edit their own articles');
                    setAccessDenied(true);
                }
            }
            return;
        }

        const fetchArticle = async () => {
            try {
                setLoading(true);

                // Fetch article with any status (draft or published)
                const response = await getNewsArticleById(articleId, { status: 'draft' });

                if (!response || !response.data) {
                    console.error('Article not found or data is empty');
                    setNotFound(true);
                    return;
                }

                const article = response.data;

                // Check permissions for collaborators
                if (user?.role === 'collaborator') {
                    const creatorId = article.createdByUser?.id;

                    // Collaborators can only edit their own articles
                    if (!isNewsOwner(user, creatorId)) {
                        console.error('Permission denied: Collaborators can only edit their own articles');
                        setAccessDenied(true);
                        return;
                    }
                }                // Set initial data for the form
                setInitialData({
                    title: article.title || '',
                    excerpt: article.excerpt || '',
                    categoryId: article.category?.documentId?.toString() || '',
                    tagIds: article.tags?.map(tag => tag.documentId.toString()) || [],
                    isHot: article.isHot || false,
                    hideAuthor: article.hideAuthor || false,
                    hideImage: article.hideImage || false,
                    image: article.image?.url || '',
                    imageId: article.image?.id?.toString() || '',
                    slug: article.slug || '',
                    status: article.publishedAt ? 'published' : 'draft',
                    content: article.content || '',
                    id: article.documentId ? article.documentId.toString() : undefined,
                    createdById: article.createdByUser?.id ? article.createdByUser.id.toString() : undefined
                });

                console.log('Article loaded successfully', {
                    id: article.documentId,
                    title: article.title,
                    content: article.content ? article.content.substring(0, 50) + '...' : 'No content'
                });
            } catch (error) {
                console.error('Error fetching article:', error);
                toast.error('Không thể tải bài viết. Vui lòng thử lại sau.');
                setNotFound(true);
            } finally {
                setLoading(false);
            }
        };

        if (articleId && !serverArticleData) {
            fetchArticle();
        } else if (!articleId && !serverArticleData) {
            setNotFound(true);
            setLoading(false);
        }
    }, [articleId, user, serverArticleData]);

    // Handler for saving the article
    const handleSave = async (newsData: NewsFormData, htmlContent: string, status: 'draft' | 'publish') => {
        try {
            // Enforce collaborators can only save as draft
            const canPublish = canPublishNews(user);
            const actualStatus = (!canPublish && status === 'publish') ? 'draft' : status;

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

            // Send to Strapi with appropriate publishing status
            const statusParam = {
                status: actualStatus === 'publish' ? 'published' as const : 'draft' as const
            };

            // Call the update API
            const response = await updateNewsArticle(articleId, articleData, statusParam);

            return {
                success: !!response,
                documentId: articleId,
                message: response ? undefined : 'Không thể cập nhật bài viết. Vui lòng thử lại sau.'
            };
        } catch (error) {
            console.error('Error updating news article:', error);
            return {
                success: false,
                message: 'Có lỗi xảy ra khi cập nhật bài viết. Vui lòng thử lại sau.'
            };
        }
    };

    // Show access denied message for collaborators trying to edit others' articles
    if (accessDenied) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white rounded-lg p-8 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <h2 className="text-xl font-semibold text-gray-700 mb-2">Không có quyền chỉnh sửa</h2>
                <p className="text-gray-500 mb-6">Bạn chỉ có thể chỉnh sửa bài viết do chính bạn tạo ra.</p>
                <button
                    onClick={() => router.push('/admin/news')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Quay lại danh sách bài viết
                </button>
            </div>
        );
    }

    // Show error state if article not found
    if (notFound) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white rounded-lg p-8 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-xl font-semibold text-gray-700 mb-2">Không tìm thấy bài viết</h2>
                <p className="text-gray-500 mb-6">Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
                <button
                    onClick={() => router.push('/admin/news')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Quay lại danh sách bài viết
                </button>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
                <span className="ml-3 text-gray-600">Đang tải bài viết...</span>
            </div>
        );
    }    // Only render the form if we have initial data
    if (!initialData) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
                <span className="ml-3 text-gray-600">Đang tải bài viết...</span>
            </div>
        );
    }

    return (
        <NewsFormTemplate
            mode="edit"
            pageTitle="Chỉnh sửa bài viết"
            initialData={initialData}
            onSave={handleSave}
            isLoading={false}
        />
    );
};

export default NewsEditorTemplate;
