'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { getNewsArticles, deleteNewsArticle } from '@/actions/newsActions';
import { NewsItem } from '@/types/news';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';
import NewsListComponent from './NewsListComponent';
import useAdminStore from '@/store/useAdminStore';
import { canDeleteNews } from '@/utils/roleUtils';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import AdminFilterCard from '@/components/molecules/AdminFilterCard';
import Input from '@/components/atoms/Input';

// Create a type that extends NewsItem and satisfies DataItem constraint
type NewsItemWithIndex = NewsItem & { [key: string]: unknown };

// Define TableColumn interface for our custom implementation
interface TableColumn<T> {
    key: string;
    header: string;
    renderCell?: (item: T, index?: number) => React.ReactNode;
    width?: string;
}

const NewsListTemplate: React.FC = () => {
    // State for news articles - update type to use the adapter type
    const [newsArticles, setNewsArticles] = useState<NewsItemWithIndex[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const { user } = useAdminStore();
    const canDelete = canDeleteNews(user);

    // Fetch news articles
    useEffect(() => {
        const fetchNewsArticles = async () => {
            setIsLoading(true);
            try {                // API call with pagination and search term (if provided)
                const response = await getNewsArticles(
                    currentPage,
                    10  // Giảm số bài viết trên mỗi trang để tăng số trang
                );

                if (response && response.data) {
                    // Filter results by search term if provided (client-side search)
                    let filteredData = response.data;
                    if (searchTerm) {
                        filteredData = response.data.filter(article =>
                            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            article.content.toLowerCase().includes(searchTerm.toLowerCase())
                        );
                    }

                    // Cast the NewsItem[] to NewsItemWithIndex[]
                    setNewsArticles(filteredData as NewsItemWithIndex[]);

                    // Set pagination
                    if (response.meta && response.meta.pagination) {
                        setTotalPages(response.meta.pagination.pageCount || 1);
                    }
                }
            } catch (error) {
                console.error('Error fetching news articles:', error);
                toast.error('Không thể tải danh sách bài viết. Vui lòng thử lại sau.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchNewsArticles();
    }, [currentPage, searchTerm]);

    // Format date for display
    const formatDate = (dateString: string) => {
        try {
            return format(new Date(dateString), 'dd/MM/yyyy HH:mm');
        } catch {
            return dateString;
        }
    };

    // Handle delete
    const handleDeleteNews = async (newsId: string) => {
        if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
            try {
                await deleteNewsArticle(newsId);
                // Update the list after deletion
                setNewsArticles(prevNews => prevNews.filter(article => article.documentId !== newsId));
                toast.success('Đã xóa bài viết thành công!');
            } catch (error) {
                console.error('Error deleting news article:', error);
                toast.error('Không thể xóa bài viết. Vui lòng thử lại sau.');
            }
        }
    };

    // Handle search
    const handleSearch = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1); // Reset to first page when searching
    };

    // Handle pagination
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Define the columns with proper typing
    const columns: TableColumn<NewsItemWithIndex>[] = [
        {
            key: "title",
            header: "Bài viết",
            renderCell: (news: NewsItemWithIndex) => (
                <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 mr-4">
                        {news.image && (
                            <div className="h-10 w-10 rounded-md overflow-hidden relative">
                                <Image
                                    src={news.image.url}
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
                            {!news.publishedAt && (
                                <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                    Nháp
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
            renderCell: (news: NewsItemWithIndex) => (
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {news.category?.name || 'Không có danh mục'}
                </span>
            )
        },
        {
            key: "author",
            header: "Người tạo",
            renderCell: (news: NewsItemWithIndex) => (
                <div className="text-sm text-gray-900">
                    {news.createdByUser?.fullName || news.createdByUser?.username || 'Không xác định'}
                </div>
            )
        },
        {
            key: "date",
            header: "Cập nhật cuối",
            renderCell: (news: NewsItemWithIndex) => (
                <div>
                    <div className="text-sm text-gray-900">
                        {formatDate(news.updatedAt)}
                    </div>
                    {news.updatedByUser && (
                        <div className="text-xs text-gray-500">
                            bởi {news.updatedByUser?.fullName || news.updatedByUser.username}
                        </div>
                    )}
                </div>
            )
        },
        {
            key: "actions",
            header: "Thao tác",
            renderCell: (news: NewsItemWithIndex) => (
                <div className="flex justify-end space-x-2">                    <button
                    className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
                    onClick={() => window.location.href = `/admin/news/edit/${news.documentId}`}
                    title="Chỉnh sửa"
                >
                    <PencilIcon className="h-5 w-5" />
                </button>
                    {canDelete && (
                        <button
                            className="p-1 rounded-full text-red-600 hover:bg-red-50"
                            onClick={() => handleDeleteNews(news.documentId)}
                            title="Xóa"
                        >
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    )}
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            {/* Header section */}
            <AdminPageHeader
                title="Danh sách bài viết"
                actionButtons={[
                    {
                        label: "Tạo bài viết mới",
                        icon: <PlusIcon className="h-5 w-5" />,
                        href: "/admin/news/create",
                        variant: "primary"
                    }
                ]}
            />

            {/* Filters */}
            <AdminFilterCard>
                <div>
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                        Tìm kiếm
                    </label>
                    <div className="relative">
                        <Input
                            id="search"
                            name="search"
                            placeholder="Tìm kiếm theo tiêu đề, nội dung..."
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                        />
                    </div>
                </div>
            </AdminFilterCard>

            {/* Custom News List Component with pagination */}
            <NewsListComponent
                columns={columns}
                data={newsArticles}
                isLoading={isLoading}
                emptyMessage="Không tìm thấy bài viết nào phù hợp"
                pagination={{
                    currentPage,
                    totalPages,
                    onPageChange: handlePageChange
                }}
                idField="documentId"
            />
        </div>
    );
};

export default NewsListTemplate;
