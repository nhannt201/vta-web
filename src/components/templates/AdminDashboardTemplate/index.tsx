
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { getNewsArticles } from '@/actions/newsActions';
import { getCategories } from '@/actions/categoryActions';
import { getTags } from '@/actions/tagActions';
import { NewsItem, Tag, Category } from '@/types/news';
import AdminCard from '@/components/molecules/AdminCard';

// Dashboard stats card component
interface StatCardProps {
    title: string;
    value: string | number;
    icon: string;
    color: string;
    path: string;
    isLoading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, path, isLoading = false }) => (
    <Link href={path} className="block">
        <div className={`bg-white rounded-lg shadow-sm overflow-hidden border-l-4 ${color}`}>
            <div className="p-5">
                <div className="flex items-center">
                    <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-600">{title}</h3>
                        {isLoading ? (
                            <div className="h-8 bg-gray-200 animate-pulse rounded mt-1 w-16"></div>
                        ) : (
                            <p className="text-2xl font-bold mt-1">{value}</p>
                        )}
                    </div>
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center ${color.replace('border-', 'bg-').replace('-500', '-100')} text-${color.replace('border-', '').replace('-500', '-500')}`}>
                        <i className={`fas fa-${icon} text-xl`}></i>
                    </div>
                </div>
            </div>
        </div>
    </Link>
);

// Recent news item component
interface RecentItemProps {
    item: NewsItem | Category | Tag;
    type: 'news' | 'category' | 'tag';
}

const RecentItem: React.FC<RecentItemProps> = ({ item, type }) => {
    // Format the date to display in a user-friendly way
    const formattedDate = () => {
        const date = new Date(item.updatedAt);
        return formatDistanceToNow(date, { addSuffix: true, locale: vi });
    };

    // Get appropriate path for the item type
    const getPath = () => {
        switch (type) {
            case 'news':
                return `/admin/news/edit/${item.documentId}`;
            case 'category':
                return '/admin/news/categories';
            case 'tag':
                return '/admin/news/tags';
            default:
                return '#';
        }
    };

    // Get appropriate icon and color for the item type
    const getIconAndColor = () => {
        switch (type) {
            case 'news':
                return {
                    icon: 'fas fa-newspaper',
                    color: 'text-blue-500',
                    bgColor: 'bg-blue-500'
                };
            case 'category':
                return {
                    icon: 'fas fa-folder',
                    color: 'text-green-500',
                    bgColor: 'bg-green-500'
                };
            case 'tag':
                return {
                    icon: 'fas fa-tag',
                    color: 'text-yellow-500',
                    bgColor: 'bg-yellow-500'
                };
            default:
                return {
                    icon: 'fas fa-circle',
                    color: 'text-gray-500',
                    bgColor: 'bg-gray-500'
                };
        }
    };

    const { icon, bgColor } = getIconAndColor();
    const name = 'name' in item ? item.name : item.title;
    const isHot = type === 'news' && 'isHot' in item && item.isHot;

    return (
        <li className="px-4 py-3">
            <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full ${bgColor} flex items-center justify-center text-white`}>
                        <i className={`${icon}`}></i>
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                        <span className="font-medium">{type === 'news' ? 'Bài viết' : type === 'category' ? 'Danh mục' : 'Thẻ'}</span>:{' '}
                        <Link href={getPath()} className="font-medium hover:text-blue-600">
                            {name}
                        </Link>
                        {isHot && (
                            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                Hot
                            </span>
                        )}
                    </p>
                    <p className="text-sm text-gray-500">{formattedDate()}</p>
                </div>
            </div>
        </li>
    );
};

const AdminDashboardTemplate: React.FC = () => {
    // State for dashboard data
    const [newsCount, setNewsCount] = useState<number | null>(null);
    const [categoryCount, setCategoryCount] = useState<number | null>(null);
    const [tagCount, setTagCount] = useState<number | null>(null);
    const [hotNewsCount, setHotNewsCount] = useState<number | null>(null);
    const [recentNews, setRecentNews] = useState<NewsItem[]>([]);
    const [recentCategories, setRecentCategories] = useState<Category[]>([]);
    const [recentTags, setRecentTags] = useState<Tag[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Fetch all the data needed for the dashboard
        const fetchDashboardData = async () => {
            setIsLoading(true);
            try {
                // Fetch news articles
                const newsResponse = await getNewsArticles(1, 100); // Fetch more to get accurate count
                setNewsCount(newsResponse.meta.pagination.total);

                // Filter for hot news count
                const hotNews = newsResponse.data.filter(item => item.isHot);
                setHotNewsCount(hotNews.length);

                // Set recent news (latest 5)
                const sortedNews = [...newsResponse.data].sort(
                    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
                );
                setRecentNews(sortedNews.slice(0, 5));

                // Fetch categories
                const categoriesResponse = await getCategories();
                setCategoryCount(categoriesResponse.data.length);

                // Set recent categories (latest 3)
                const sortedCategories = [...categoriesResponse.data].sort(
                    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
                );
                setRecentCategories(sortedCategories.slice(0, 3));

                // Fetch tags
                const tagsResponse = await getTags();
                setTagCount(tagsResponse.data.length);

                // Set recent tags (latest 3)
                const sortedTags = [...tagsResponse.data].sort(
                    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
                );
                setRecentTags(sortedTags.slice(0, 3));
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                // Set default values in case of error
                setNewsCount(0);
                setCategoryCount(0);
                setTagCount(0);
                setHotNewsCount(0);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Stats cards configuration
    const stats = [
        { title: 'Bài viết', value: newsCount ?? '-', icon: 'newspaper', color: 'border-blue-500', path: '/admin/news', isLoading },
        { title: 'Danh mục', value: categoryCount ?? '-', icon: 'folder', color: 'border-green-500', path: '/admin/news/categories', isLoading },
        { title: 'Thẻ', value: tagCount ?? '-', icon: 'tags', color: 'border-yellow-500', path: '/admin/news/tags', isLoading },
        { title: 'Bài viết hot', value: hotNewsCount ?? '-', icon: 'fire', color: 'border-red-500', path: '/admin/news?filter=hot', isLoading },
    ];

    // Combine recent items for display
    const combinedRecentItems = [
        ...recentNews.map(item => ({ item, type: 'news' as const })),
        ...recentCategories.map(item => ({ item, type: 'category' as const })),
        ...recentTags.map(item => ({ item, type: 'tag' as const }))
    ].sort((a, b) => {
        const dateA = new Date(a.item.updatedAt).getTime();
        const dateB = new Date(b.item.updatedAt).getTime();
        return dateB - dateA;
    }).slice(0, 5); // Get only the 5 most recent items across all types

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Tổng quan</h1>

            {/* Stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            {/* Quick action buttons */}
            <div className="mt-6">
                <h2 className="text-lg font-medium text-gray-700 mb-4">Thao tác nhanh</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/admin/news/create"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <i className="fas fa-plus mr-2"></i>
                        Tạo bài viết mới
                    </Link>
                    <Link
                        href="/admin/news/categories"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700"
                    >
                        <i className="fas fa-folder-plus mr-2"></i>
                        Quản lý danh mục
                    </Link>
                    <Link
                        href="/admin/news/tags"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700"
                    >
                        <i className="fas fa-tag mr-2"></i>
                        Quản lý thẻ
                    </Link>
                </div>
            </div>

            {/* Recent activity section */}
            <div className="mt-6">
                <h2 className="text-lg font-medium text-gray-700 mb-4">Nội dung gần đây</h2>
                <AdminCard noPadding>
                    {isLoading ? (
                        <div className="p-6">
                            <div className="flex flex-col space-y-4">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="flex items-center space-x-3 animate-pulse">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                                        <div className="flex-1">
                                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : combinedRecentItems.length > 0 ? (
                        <ul className="divide-y divide-gray-200">
                            {combinedRecentItems.map((recentItem, index) => (
                                <RecentItem
                                    key={`${recentItem.type}-${recentItem.item.id}-${index}`}
                                    item={recentItem.item}
                                    type={recentItem.type}
                                />
                            ))}
                        </ul>
                    ) : (
                        <div className="p-10 text-center text-gray-500">
                            <i className="fas fa-inbox text-3xl mb-2"></i>
                            <p>Chưa có hoạt động nào gần đây</p>
                        </div>
                    )}
                </AdminCard>
            </div>
        </div>
    );
};

export default AdminDashboardTemplate;
