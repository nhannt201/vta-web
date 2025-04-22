'use client';
import React from 'react';
import Image from 'next/image';
import { newsItems } from '@/data/mock/news';
import AdminListTemplate from '@/components/templates/AdminListTemplate';
import { PlusIcon, PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';

const NewsListTemplate: React.FC = () => {
    // Extract unique categories for filter options
    const categories = Array.from(new Set(newsItems.map(item => item.category)));

    // Format date for display
    const formatDate = (dateString: string) => {
        const parts = dateString.split('/');
        return new Date(`${parts[1]}/${parts[0]}/${parts[2]}`).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const handleDeleteNews = (newsId: number) => {
        if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
            // Here would be an API call to delete the news
            alert('Chức năng này sẽ được thêm sau!');
            console.log('Delete news id: ', newsId)
        }
    };

    return (
        <AdminListTemplate
            title="Danh sách bài viết"
            headerActions={[
                {
                    label: "Tạo bài viết mới",
                    icon: <PlusIcon className="h-5 w-5" />,
                    href: "/admin/news/create",
                    variant: "primary"
                }
            ]}
            filterOptions={[
                {
                    id: "search",
                    name: "search",
                    label: "Tìm kiếm",
                    type: "search",
                    placeholder: "Tìm kiếm theo tiêu đề, mô tả, tác giả..."
                },
                {
                    id: "category",
                    name: "category",
                    label: "Danh mục",
                    type: "select",
                    options: [
                        { value: 'all', label: 'Tất cả' },
                        { value: 'hot', label: 'Tin Hot' },
                        ...categories.map(cat => ({ value: cat, label: cat }))
                    ],
                    defaultValue: 'all'
                }
            ]}
            sortOptions={[
                { value: 'date-desc', label: 'Mới nhất' },
                { value: 'date-asc', label: 'Cũ nhất' },
                { value: 'viewCount-desc', label: 'Lượt xem' }
            ]}
            defaultSortOption="date-desc"
            columns={[
                {
                    key: "title",
                    header: "Bài viết",
                    renderCell: (news) => (
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 mr-4">
                                {news.image && (
                                    <div className="h-10 w-10 rounded-md overflow-hidden relative">
                                        <Image
                                            src={news.image}
                                            alt={news.title}
                                            fill
                                            sizes="40px"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="max-w-md">
                                <div className="flex items-center">
                                    <div className="text-sm font-medium text-gray-900">{news.title}</div>
                                    {news.isHot && (
                                        <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                            Hot
                                        </span>
                                    )}
                                </div>
                                <div className="text-sm text-gray-500 truncate" style={{ maxWidth: '300px' }}>
                                    {news.excerpt}
                                </div>
                            </div>
                        </div>
                    )
                },
                {
                    key: "category",
                    header: "Danh mục",
                    renderCell: (news) => (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {news.category}
                        </span>
                    )
                },
                {
                    key: "author",
                    header: "Tác giả",
                    renderCell: (news) => (
                        <div className="text-sm text-gray-900">{news.author}</div>
                    )
                },
                {
                    key: "date",
                    header: "Ngày đăng",
                    renderCell: (news) => (
                        <div className="text-sm text-gray-900">{formatDate(news.date)}</div>
                    )
                },
                {
                    key: "viewCount",
                    header: "Lượt xem",
                    renderCell: (news) => (
                        <div className="text-sm text-gray-500">{news.viewCount?.toLocaleString() || 0}</div>
                    )
                },
                {
                    key: "actions",
                    header: "Thao tác",
                    renderCell: (news) => (
                        <div className="flex justify-end space-x-2">
                            <button
                                className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
                                onClick={() => window.location.href = `/admin/news/edit/${news.id}`}
                            >
                                <PencilIcon className="h-5 w-5" />
                            </button>
                            <button
                                className="p-1 rounded-full text-green-600 hover:bg-green-50"
                                onClick={() => window.location.href = `/admin/news/view/${news.id}`}
                            >
                                <EyeIcon className="h-5 w-5" />
                            </button>
                            <button
                                className="p-1 rounded-full text-red-600 hover:bg-red-50"
                                onClick={() => handleDeleteNews(news.id)}
                            >
                                <TrashIcon className="h-5 w-5" />
                            </button>
                        </div>
                    )
                }
            ]}
            data={newsItems}
            emptyMessage="Không tìm thấy bài viết nào phù hợp"
        />
    );
};

export default NewsListTemplate;
