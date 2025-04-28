'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Eye } from 'lucide-react';
import { getNewsArticles, deleteNewsArticle } from '@/actions/newsActions';
import { getCategories } from '@/actions/categoryActions';
import { NewsItem } from '@/types/news';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';
import NewsListComponent from './NewsListComponent';
import useAdminStore from '@/store/useAdminStore';
import { canDeleteNews, canEditAnyNews } from '@/utils/roleUtils';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import AdminFilterCard from '@/components/molecules/AdminFilterCard';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import Button from '@/components/atoms/Button';
import ConfirmationModal from '@/components/atoms/Modal/ConfirmationModal';
import NewsPreviewModal from './NewsPreviewModal';

// Create a type that extends NewsItem and satisfies DataItem constraint
type NewsItemWithIndex = NewsItem & { [key: string]: unknown };
interface TableColumn<T> {
    key: string;
    header: string;
    renderCell?: (item: T, index?: number) => React.ReactNode;
    width?: string;
}

// Sort options
const SORT_OPTIONS = [
    { value: 'newest', label: 'Mới nhất' },
    { value: 'oldest', label: 'Cũ nhất' },
    { value: 'title-asc', label: 'Tiêu đề A-Z' },
    { value: 'title-desc', label: 'Tiêu đề Z-A' }
];

// Status options
const STATUS_OPTIONS = [
    { value: '', label: 'Tất cả' },
    { value: 'published', label: 'Đã xuất bản' },
    { value: 'draft', label: 'Bản nháp' }
];

// Hot news options
const HOT_OPTIONS = [
    { value: '', label: 'Tất cả' },
    { value: 'yes', label: 'Tin nổi bật (Hot)' },
    { value: 'no', label: 'Tin thường' }
];

const NewsListTemplate: React.FC = () => {
    // State for news articles - update type to use the adapter type
    const [newsArticles, setNewsArticles] = useState<NewsItemWithIndex[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [categories, setCategories] = useState<{ id: string, name: string }[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [selectedSort, setSelectedSort] = useState('newest');
    const [onlyMine, setOnlyMine] = useState(false);
    const [showHotOnly, setShowHotOnly] = useState(''); // Add state for Hot filter

    // State for confirmation modal
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [newsToDelete, setNewsToDelete] = useState<string | null>(null);

    // State for article preview
    const [previewArticleId, setPreviewArticleId] = useState<string | null>(null);
    const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

    const { user } = useAdminStore();
    const canDelete = canDeleteNews(user);
    const isUserCollaborator = user?.role === 'collaborator';

    // Fetch categories for the filter
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                if (response && response.data) {
                    const categoriesData = response.data.map(cat => ({
                        id: cat.documentId,
                        name: cat.name
                    }));
                    setCategories(categoriesData);
                }
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };

        fetchCategories();
    }, []);

    // Fetch news articles with filters
    useEffect(() => {
        const fetchNewsArticles = async () => {
            setIsLoading(true);
            try {
                // Build filters object for API call
                const apiFilters: Record<string, unknown> = {
                    searchTerm: searchTerm,
                    categoryId: selectedCategory,
                    status: selectedStatus,
                    sort: selectedSort,
                    creatorId: onlyMine && user ? user.id : undefined
                };

                // Add isHot filter
                if (showHotOnly === 'yes') {
                    apiFilters.isHot = true;
                } else if (showHotOnly === 'no') {
                    apiFilters.isHot = false;
                }

                const response = await getNewsArticles(
                    currentPage,
                    10,
                    apiFilters
                );

                if (response && response.data) {
                    // Cast the NewsItem[] to NewsItemWithIndex[]
                    setNewsArticles(response.data as NewsItemWithIndex[]);

                    // Set total pages from API response
                    setTotalPages(response.meta.pagination.pageCount || 1);
                }
            } catch (error) {
                console.error('Error fetching news articles:', error);
                toast.error('Không thể tải danh sách bài viết. Vui lòng thử lại sau.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchNewsArticles();
    }, [currentPage, searchTerm, selectedCategory, selectedStatus, selectedSort, onlyMine, user, showHotOnly]);

    // Format date for display
    const formatDate = (dateString: string) => {
        try {
            return format(new Date(dateString), 'dd/MM/yyyy HH:mm');
        } catch {
            return dateString;
        }
    };

    // Handle delete confirmation
    const openDeleteConfirmation = (newsId: string) => {
        setNewsToDelete(newsId);
        setIsConfirmModalOpen(true);
    };

    // Handle delete after confirmation
    const handleDeleteConfirmed = async () => {
        if (!newsToDelete) return;

        try {
            await deleteNewsArticle(newsToDelete);
            // Update the list after deletion
            setNewsArticles(prevNews => prevNews.filter(article => article.documentId !== newsToDelete));
            toast.success('Đã xóa bài viết thành công!');
        } catch (error) {
            console.error('Error deleting news article:', error);
            toast.error('Không thể xóa bài viết. Vui lòng thử lại sau.');
        }
    };

    // Handle search with debounce
    const handleSearch = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1); // Reset to first page when searching
    };

    // Handle pagination
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Handle filter changes
    const handleCategoryChange = (categoryId: string) => {
        setSelectedCategory(categoryId);
        setCurrentPage(1);
    };

    const handleStatusChange = (status: string) => {
        setSelectedStatus(status);
        setCurrentPage(1);
    };

    const handleSortChange = (sortOption: string) => {
        setSelectedSort(sortOption);
        setCurrentPage(1);
    };

    // Handle Hot filter changes
    const handleHotFilterChange = (value: string) => {
        setShowHotOnly(value);
        setCurrentPage(1); // Reset to first page when changing filter
    };

    // Function to handle opening the preview modal
    const handleOpenPreview = (articleId: string) => {
        setPreviewArticleId(articleId);
        setIsPreviewModalOpen(true);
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
            renderCell: (news: NewsItemWithIndex) => {
                // For collaborators, check if they are the owner of the article
                const canEditThisArticle = canEditAnyNews(user) ||
                    (isUserCollaborator && news.createdByUser && user?.id === news.createdByUser.id);
                return (
                    <div className="flex justify-end space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenPreview(news.documentId)}
                        >
                            <Eye className="h-4 w-4 mr-1" />
                            Xem
                        </Button>
                        {canEditThisArticle && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => window.location.href = `/admin/news/edit/${news.documentId}`}
                            >
                                <PencilIcon className="h-4 w-4 mr-1" />
                                Sửa
                            </Button>
                        )}
                        {canDelete && !isUserCollaborator && (
                            <Button
                                variant="danger"
                                size="sm"
                                onClick={() => openDeleteConfirmation(news.documentId)}
                            >
                                <TrashIcon className="h-4 w-4 mr-1" />
                                Xóa
                            </Button>
                        )}
                    </div>
                );
            }
        }
    ]; return (
        <div className="space-y-6">
            {/* Header section */}
            <AdminPageHeader
                title="Danh sách bài viết"
                actionButtons={[
                    {
                        label: "Tạo bài viết mới",
                        icon: <PlusIcon className="h-4 w-4" />,
                        href: "/admin/news/create",
                        variant: "primary"
                    }
                ]}
            />

            {/* Filters */}
            <AdminFilterCard>
                <div className="lg:col-span-1">
                    <Input
                        id="search"
                        name="search"
                        label="Tìm kiếm"
                        placeholder="Tiêu đề, nội dung..."
                        value={searchTerm}
                        onChange={(e) => handleSearch(e.target.value)}
                    />
                </div>
                <div className="flex space-x-4 md:col-span-2 lg:col-span-2">
                    <div className="flex-1">
                        <Select
                            id="category-filter"
                            name="category"
                            label="Danh mục"
                            value={selectedCategory}
                            onChange={(e) => handleCategoryChange(e.target.value)}
                            options={[
                                { value: '', label: 'Tất cả danh mục' },
                                ...categories.map(category => ({
                                    value: category.id,
                                    label: category.name
                                }))
                            ]}
                        />
                    </div>
                    <div className="flex-1">
                        <Select
                            id="status-filter"
                            name="status"
                            label="Trạng thái"
                            value={selectedStatus}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            options={STATUS_OPTIONS}
                        />
                    </div>
                </div>
                <div className="flex items-end space-x-4 md:col-span-2 lg:col-span-2">
                    <div className="flex-1">
                        <Select
                            id="sort-options"
                            name="sort"
                            label="Sắp xếp"
                            value={selectedSort}
                            onChange={(e) => handleSortChange(e.target.value)}
                            options={SORT_OPTIONS}
                        />
                    </div>
                    <div className="flex-1">
                        <Select
                            id="hot-filter"
                            name="hot"
                            label="Tin nổi bật"
                            value={showHotOnly}
                            onChange={(e) => handleHotFilterChange(e.target.value)}
                            options={HOT_OPTIONS}
                        />
                    </div>
                </div>
                <div className="flex items-end space-x-4 md:col-span-4 lg:col-span-1">
                    {user && (
                        <div className="flex-1">
                            <Select
                                id="author-filter"
                                name="authorFilter"
                                label="Người tạo"
                                value={onlyMine ? "mine" : "all"}
                                onChange={(e) => {
                                    const isOnlyMine = e.target.value === "mine";
                                    setOnlyMine(isOnlyMine);
                                    setCurrentPage(1);
                                }}
                                options={[
                                    { value: "all", label: "Tất cả" },
                                    { value: "mine", label: "Tôi" }
                                ]}
                            />
                        </div>
                    )}
                </div>
            </AdminFilterCard>

            {/* News List Component with pagination and filters */}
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

            {/* Confirmation Modal for delete action */}
            <ConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleDeleteConfirmed}
                title="Xác nhận xóa bài viết"
                message="Bạn có chắc chắn muốn xóa bài viết này? Hành động này không thể hoàn tác."
                variant="danger"
                confirmLabel="Xóa bài viết"
            />

            {/* Preview Modal */}
            <NewsPreviewModal
                isOpen={isPreviewModalOpen}
                onClose={() => setIsPreviewModalOpen(false)}
                articleId={previewArticleId}
            />
        </div>
    );
};

export default NewsListTemplate;
