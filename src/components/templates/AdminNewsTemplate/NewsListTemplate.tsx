'use client';
import React, { useState, useMemo } from 'react';
import { NewsContentItem } from '@/types/content';
import { newsItems } from '@/data/mock/news';
import Link from 'next/link';
import AdminCard from '@/components/molecules/AdminCard';
import Select from '@/components/atoms/Select';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import { PlusIcon, PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';

const NewsListTemplate: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'views'>('newest');

    // Extract unique categories from news items
    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(newsItems.map(item => item.category)));
        return ['all', 'hot', ...uniqueCategories];
    }, []);

    // Filter and sort news items
    const filteredNews = useMemo(() => {
        return newsItems
            .filter(news => {
                // Apply category filter
                if (selectedCategory === 'all') return true;
                if (selectedCategory === 'hot') return news.isHot === true;
                return news.category === selectedCategory;
            })
            .filter(news => {
                // Apply search filter
                if (!searchTerm) return true;
                const searchLower = searchTerm.toLowerCase();
                return (
                    news.title.toLowerCase().includes(searchLower) ||
                    news.excerpt.toLowerCase().includes(searchLower) ||
                    news.author.toLowerCase().includes(searchLower)
                );
            })
            .sort((a, b) => {
                // Apply sorting
                if (sortBy === 'newest') {
                    return new Date(b.date).getTime() - new Date(a.date).getTime();
                } else if (sortBy === 'oldest') {
                    return new Date(a.date).getTime() - new Date(b.date).getTime();
                } else {
                    return (b.viewCount || 0) - (a.viewCount || 0);
                }
            });
    }, [newsItems, selectedCategory, searchTerm, sortBy]);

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
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Danh sách bài viết</h1>
                <div>
                    <Button
                        variant="primary"
                        className="inline-flex items-center"
                        href="/admin/news/create"
                    >
                        <div className="flex items-center">
                            <PlusIcon className="h-5 w-5 mr-2" />
                            <span>Tạo bài viết mới</span>
                        </div>
                    </Button>
                </div>
            </div>

            {/* Filters */}
            <AdminCard title="Bộ lọc" className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div>
                        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                            Tìm kiếm
                        </label>
                        <div className="relative">
                            <Input
                                id="search"
                                name="search"
                                placeholder="Tìm kiếm theo tiêu đề, mô tả, tác giả..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                <i className="fas fa-search text-gray-400"></i>
                            </div>
                        </div>
                    </div>                    {/* Category filter */}
                    <div>
                        <Select
                            id="category"
                            name="category"
                            label="Danh mục"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            options={categories.map(category => ({
                                value: category,
                                label: category === 'all' ? 'Tất cả' : category === 'hot' ? 'Tin Hot' : category
                            }))}
                        />
                    </div>

                    {/* Sort by */}
                    <div>
                        <Select
                            id="sortBy"
                            name="sortBy"
                            label="Sắp xếp theo"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'views')}
                            options={[
                                { value: 'newest', label: 'Mới nhất' },
                                { value: 'oldest', label: 'Cũ nhất' },
                                { value: 'views', label: 'Lượt xem' }
                            ]}
                        />
                    </div>
                </div>
            </AdminCard>

            {/* News list */}
            <AdminCard noPadding>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Bài viết
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Danh mục
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Tác giả
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Ngày đăng
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Lượt xem
                                </th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thao tác
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredNews.length > 0 ? (
                                filteredNews.map((news) => (
                                    <tr key={news.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10 mr-4">
                                                    {news.image && (
                                                        <div className="h-10 w-10 rounded-md overflow-hidden">
                                                            <img
                                                                src={news.image}
                                                                alt={news.title}
                                                                className="h-full w-full object-cover"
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
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {news.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{news.author}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{formatDate(news.date)}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {news.viewCount?.toLocaleString() || 0}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end space-x-2">
                                                <Button
                                                    variant="outline"
                                                    className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
                                                    href={`/admin/news/edit/${news.id}`}
                                                >
                                                    <PencilIcon className="h-5 w-5" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className="p-1 rounded-full text-green-600 hover:bg-green-50"
                                                    href={`/admin/news/view/${news.id}`}
                                                >
                                                    <EyeIcon className="h-5 w-5" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className="p-1 rounded-full text-red-600 hover:bg-red-50"
                                                    onClick={() => handleDeleteNews(news.id)}
                                                >
                                                    <TrashIcon className="h-5 w-5" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                                        Không tìm thấy bài viết nào phù hợp
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </AdminCard>
        </div>
    );
};

export default NewsListTemplate;
