'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import { getNewsArticleById } from '@/actions/newsActions';
import { NewsItem } from '@/types/news';
import TipTapView from '@/components/molecules/TipTapEditor/TipTapView';
import { format } from 'date-fns';
import Image from 'next/image';

interface ModalPreviewProps {
    isOpen: boolean;
    onClose: () => void;
    articleId: string | null;
}

const ModalPreview: React.FC<ModalPreviewProps> = ({
    isOpen,
    onClose,
    articleId
}) => {
    const [article, setArticle] = useState<NewsItem | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchArticle = async () => {
            if (!articleId) return;

            setIsLoading(true);
            setError(null);

            try {
                const response = await getNewsArticleById(articleId);
                setArticle(response.data);
            } catch (err) {
                console.error('Error fetching article:', err);
                setError('Không thể tải bài viết. Vui lòng thử lại sau.');
            } finally {
                setIsLoading(false);
            }
        };

        if (isOpen && articleId) {
            fetchArticle();
        }
    }, [isOpen, articleId]);

    // Format date for display
    const formatDate = (dateString: string) => {
        try {
            return format(new Date(dateString), 'dd/MM/yyyy HH:mm');
        } catch {
            return dateString;
        }
    };

    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title="Xem trước bài viết"
            width="large"
        >
            <div className="px-6 py-4">
                {isLoading ? (
                    <div className="flex justify-center items-center h-40">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                        <div className="ml-2">Đang tải...</div>
                    </div>
                ) : error ? (
                    <div className="text-red-500 text-center py-4">{error}</div>
                ) : article ? (
                    <div className="space-y-4">
                        {/* Article header */}
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{article.title}</h1>
                            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mt-2">
                                {article.category && (
                                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                                        {article.category.name}
                                    </span>
                                )}
                                {article.isHot && (
                                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full">
                                        Hot
                                    </span>
                                )}
                                <span>Cập nhật: {formatDate(article.updatedAt)}</span>
                            </div>
                        </div>

                        {/* Featured image */}
                        {article.image && !article.hideImage && (
                            <div className="relative w-full h-64 overflow-hidden rounded-lg">
                                <Image
                                    src={article.image.url}
                                    alt={article.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    sizes="(max-width: 768px) 100vw, 800px"
                                />
                            </div>
                        )}

                        {/* Excerpt */}
                        {article.excerpt && (
                            <div className="text-lg font-medium text-gray-700 italic border-l-4 border-gray-300 pl-4">
                                {article.excerpt}
                            </div>
                        )}

                        {/* Main content */}
                        <div className="prose max-w-none">
                            <TipTapView content={article.content} />
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-4">Không có dữ liệu bài viết</div>
                )}
            </div>
        </CenterModal>
    );
};

export default ModalPreview;
