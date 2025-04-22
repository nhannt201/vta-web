'use client';
import React, { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { newsItems } from '@/data/mock/news';
import Button from '@/components/atoms/Button';
import { ArrowLeftIcon, PencilIcon } from '@heroicons/react/24/outline';

interface NewsViewTemplateProps {
    newsId: number;
}

const NewsViewTemplate: React.FC<NewsViewTemplateProps> = ({ newsId }) => {
    const router = useRouter();

    // Find the news article by ID
    const newsArticle = useMemo(() => {
        return newsItems.find(item => item.id === newsId);
    }, [newsId]);

    // Format date for display
    const formatDate = (dateString: string) => {
        const parts = dateString.split('/');
        return new Date(`${parts[1]}/${parts[0]}/${parts[2]}`).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    // If news article not found
    if (!newsArticle) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h1 className="text-xl font-semibold text-red-600">Không tìm thấy bài viết</h1>
                <p className="mt-2 text-gray-600">Bài viết với ID {newsId} không tồn tại hoặc đã bị xóa.</p>
                <Button
                    variant="primary"
                    onClick={() => router.back()}
                    className="mt-4"
                >
                    <div className="flex items-center">
                        <ArrowLeftIcon className="h-5 w-5 mr-2" />
                        <span>Quay lại</span>
                    </div>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Chi tiết bài viết</h1>
                <div className="flex space-x-2">
                    <Button
                        variant="outline"
                        onClick={() => router.back()}
                    >
                        <div className="flex items-center">
                            <ArrowLeftIcon className="h-5 w-5 mr-2" />
                            <span>Quay lại</span>
                        </div>
                    </Button>
                    <Button
                        variant="primary"
                        href={`/admin/news/edit/${newsId}`}
                    >
                        <div className="flex items-center">
                            <PencilIcon className="h-5 w-5 mr-2" />
                            <span>Chỉnh sửa</span>
                        </div>
                    </Button>
                </div>
            </div>

            {/* News article details */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left column: Meta information */}
                    <div className="col-span-1 border-r border-gray-200 pr-6">
                        <h2 className="text-lg font-semibold mb-4">Thông tin bài viết</h2>

                        <div className="space-y-4">
                            <div>
                                <h3 className="text-sm font-medium text-gray-500">ID</h3>
                                <p className="mt-1 text-sm text-gray-900">{newsArticle.id}</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Trạng thái</h3>
                                <div className="mt-1">
                                    {newsArticle.isHot ? (
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                            Hot
                                        </span>
                                    ) : (
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            Bình thường
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Danh mục</h3>
                                <p className="mt-1 text-sm text-gray-900">{newsArticle.category}</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Ngày đăng</h3>
                                <p className="mt-1 text-sm text-gray-900">{formatDate(newsArticle.date)}</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Tác giả</h3>
                                <div className="mt-1 flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10 relative">
                                        <Image
                                            className="rounded-full object-cover"
                                            src={newsArticle.authorAvatar}
                                            alt={newsArticle.author}
                                            fill
                                            sizes="40px"
                                        />
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-sm font-medium text-gray-900">{newsArticle.author}</p>
                                        <p className="text-sm text-gray-500">{newsArticle.authorPosition}</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Thời gian đọc</h3>
                                <p className="mt-1 text-sm text-gray-900">{newsArticle.readTime}</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Lượt xem</h3>
                                <p className="mt-1 text-sm text-gray-900">{newsArticle.viewCount?.toLocaleString() || 0}</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Bình luận</h3>
                                <p className="mt-1 text-sm text-gray-900">{newsArticle.commentCount}</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Thẻ</h3>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {newsArticle.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-2 py-1 text-xs rounded-md bg-gray-100 text-gray-800"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Bài viết liên quan</h3>
                                <ul className="mt-2 space-y-1">
                                    {newsArticle.relatedNews.map((relatedId) => {
                                        const related = newsItems.find(item => item.id === relatedId);
                                        return related ? (
                                            <li key={relatedId} className="text-sm">
                                                <Link
                                                    href={`/admin/news/view/${relatedId}`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    {related.title}
                                                </Link>
                                            </li>
                                        ) : null;
                                    })}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right column: Content preview */}
                    <div className="col-span-1 lg:col-span-2">
                        <div className="space-y-6">
                            {/* Featured image */}
                            {newsArticle.image && (
                                <div>
                                    <h3 className="text-sm font-medium text-gray-500 mb-2">Hình ảnh đại diện</h3>
                                    <div className="w-full h-64 rounded-lg overflow-hidden relative">
                                        <Image
                                            src={newsArticle.image}
                                            alt={newsArticle.title}
                                            fill
                                            priority
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Title and excerpt */}
                            <div>
                                <h3 className="text-sm font-medium text-gray-500 mb-2">Tiêu đề</h3>
                                <h2 className="text-xl font-bold text-gray-900">{newsArticle.title}</h2>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-500 mb-2">Mô tả ngắn</h3>
                                <p className="text-gray-700">{newsArticle.excerpt}</p>
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className="text-sm font-medium text-gray-500 mb-2">Nội dung</h3>
                                <div className="bg-gray-50 border border-gray-200 rounded-md p-4 prose max-w-none">
                                    <div dangerouslySetInnerHTML={{ __html: newsArticle.content }} />
                                </div>
                            </div>

                            {/* SEO Fields */}
                            <div className="border-t border-gray-200 pt-4">
                                <h3 className="text-lg font-medium text-gray-900 mb-3">Thông tin SEO</h3>

                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Slug</p>
                                        <code className="mt-1 block text-sm text-gray-900 bg-gray-100 p-2 rounded">
                                            {newsArticle.slug.join('/')}
                                        </code>
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Keywords</p>
                                        <p className="mt-1 text-sm text-gray-700">
                                            {newsArticle.keywords && newsArticle.keywords.length > 0
                                                ? newsArticle.keywords.join(', ')
                                                : 'Không có từ khóa'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsViewTemplate;
