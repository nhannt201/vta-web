'use client';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import NewsTagForm from './NewsTagForm';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { getTags, createTag, updateTag, deleteTag } from '@/actions/tagActions';
import { toast } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import useAdminStore from '@/store/useAdminStore';
import { canManageTags } from '@/utils/roleUtils';
import Button from '@/components/atoms/Button';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import NewsTagsComponent, { TagItem } from './NewsTagsComponent';

const NewsTagsTemplate: React.FC = () => {
    // State for tags
    const [tags, setTags] = useState<TagItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('newest'); // Changed default sort to newest
    const { user } = useAdminStore();
    const canManage = canManageTags(user);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 10; // Default items per page

    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [currentTag, setCurrentTag] = useState<TagItem | null>(null);

    // Fetch tags from server - with useCallback for debounce
    const fetchTags = useCallback(async () => {
        setIsLoading(true);
        try {
            const searchParam = searchTerm.trim() !== '' ? searchTerm : null;
            const response = await getTags(searchParam, currentPage, pageSize, true); // Ensure includeCounts is true
            if (response && response.data) {
                // Use counts directly from API response
                const tagsData = response.data.map((tag) => ({
                    documentId: tag.documentId,
                    id: tag.documentId, // For compatibility
                    name: tag.name,
                    count: tag.news_articles.count || 0, // Count comes from the API now
                    slug: tag.slug,
                    createdAt: tag.createdAt,
                    updatedAt: tag.updatedAt
                }));
                setTags(tagsData);

                // Set pagination data from response
                if (response.meta && response.meta.pagination) {
                    setTotalPages(response.meta.pagination.pageCount || 1);
                }
            }
        } catch (error) {
            console.error('Error fetching tags:', error);
            toast.error('Không thể tải danh sách thẻ. Vui lòng thử lại sau.');
        } finally {
            setIsLoading(false);
        }
    }, [searchTerm, currentPage, pageSize]);

    // Debounced version of fetchTags
    const debouncedFetchTags = useMemo(
        () => debounce(fetchTags, 300),
        [fetchTags]
    );

    // Load tags from server
    useEffect(() => {
        debouncedFetchTags();

        // Clean up
        return () => {
            debouncedFetchTags.cancel();
        };
    }, [searchTerm, currentPage, debouncedFetchTags]);

    // Handle pagination change
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Open edit modal
    const handleEditTag = (tag: TagItem) => {
        setCurrentTag(tag);
        setIsEditModalOpen(true);
    };

    // Handle tag delete
    const handleDeleteTag = async (tagId: string) => {
        if (confirm(`Bạn có chắc chắn muốn xóa thẻ này?`)) {
            try {
                await deleteTag(tagId);
                toast.success('Đã xóa thẻ thành công!');

                // Refresh data if we deleted the last item on the current page
                if (tags.length === 1 && currentPage > 1) {
                    setCurrentPage(currentPage - 1);
                } else {
                    fetchTags();
                }
            } catch (error) {
                console.error('Error deleting tag:', error);
                toast.error('Không thể xóa thẻ. Vui lòng thử lại sau.');
            }
        }
    };

    // Handle add new tag
    const handleAddTag = async (data: { name: string }) => {
        try {
            // Create new tag
            const response = await createTag(data.name);
            if (response && response.data) {
                setIsAddModalOpen(false);
                toast.success(`Đã thêm thẻ "${data.name}" thành công!`);
                // Refresh the list to include the new tag
                fetchTags();
            }
        } catch (error) {
            console.error('Error creating tag:', error);
            toast.error('Không thể tạo thẻ mới. Vui lòng thử lại sau.');
        }
    };

    // Handle update tag
    const handleUpdateTag = async (data: { name: string }) => {
        if (!currentTag) return;

        try {
            const response = await updateTag(currentTag.documentId, data.name);
            if (response && response.data) {
                setIsEditModalOpen(false);
                setCurrentTag(null);
                toast.success(`Đã cập nhật thẻ thành công!`);
                // Refresh the list to include the updated tag
                fetchTags();
            }
        } catch (error) {
            console.error('Error updating tag:', error);
            toast.error('Không thể cập nhật thẻ. Vui lòng thử lại sau.');
        }
    };

    // Handle search
    const handleSearch = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1); // Reset to first page when searching
    };

    // Handle sort change
    const handleSortChange = (value: string) => {
        setSortOption(value);
    };

    // Sort tags based on sortOption
    const sortedTags = useMemo(() => {
        const sorted = [...tags];

        switch (sortOption) {
            case 'name-asc':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            case 'name-desc':
                return sorted.sort((a, b) => b.name.localeCompare(a.name));
            case 'newest':
                return sorted.sort((a, b) => {
                    const dateA = new Date(a.updatedAt || a.createdAt || '');
                    const dateB = new Date(b.updatedAt || b.createdAt || '');
                    return dateB.getTime() - dateA.getTime();
                });
            case 'oldest':
                return sorted.sort((a, b) => {
                    const dateA = new Date(a.updatedAt || a.createdAt || '');
                    const dateB = new Date(b.updatedAt || b.createdAt || '');
                    return dateA.getTime() - dateB.getTime();
                });
            default:
                return sorted;
        }
    }, [tags, sortOption]);

    // Define columns for the tag list component
    const columns = [
        {
            key: "name",
            header: "Tên thẻ",
            renderCell: (item: TagItem) => (
                <span className="text-gray-900">{item.name}</span>
            )
        },
        {
            key: "count",
            header: "Số bài viết",
            renderCell: (item: TagItem) => (
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {item.count || 0}
                </span>
            )
        },
    ];

    if (canManage) {
        columns.push({
            key: "actions",
            header: "Thao tác",
            renderCell: (item: TagItem) => (
                <div className="flex justify-end space-x-2">
                    <Button
                        variant="action"
                        onClick={() => handleEditTag(item)}
                        title="Chỉnh sửa"
                    >
                        <PencilIcon className="h-5 w-5" />
                    </Button>

                    <Button
                        variant="action-danger"
                        onClick={() => handleDeleteTag(item.documentId)}
                        title="Xóa"
                    >
                        <TrashIcon className="h-5 w-5" />
                    </Button>
                </div>
            )
        });
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <AdminPageHeader
                title="Quản lý thẻ tin tức"
                actionButtons={[
                    {
                        label: "Thêm thẻ mới",
                        icon: <PlusIcon className="h-5 w-5" />,
                        variant: "primary",
                        onClick: () => setIsAddModalOpen(true),
                    }
                ]}
            />

            {/* Tag list with custom pagination */}
            <NewsTagsComponent
                columns={columns}
                data={sortedTags}
                isLoading={isLoading}
                emptyMessage="Không có thẻ nào được tìm thấy"
                idField="documentId"
                searchTerm={searchTerm}
                onSearchChange={handleSearch}
                sortOption={sortOption}
                onSortChange={handleSortChange}
                pagination={{
                    currentPage,
                    totalPages,
                    onPageChange: handlePageChange
                }}
            />

            {/* Add Tag Modal */}
            <CenterModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Thêm thẻ mới"
                width="small"
            >
                <div className="p-6">
                    <NewsTagForm
                        onSubmit={handleAddTag}
                        onCancel={() => setIsAddModalOpen(false)}
                        label="Tên thẻ"
                        existingTags={tags}
                        isEdit={false}
                    />
                </div>
            </CenterModal>

            {/* Edit Tag Modal */}
            <CenterModal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setCurrentTag(null);
                }}
                title="Chỉnh sửa thẻ"
                width="small"
            >
                <div className="p-6">
                    {currentTag && (
                        <NewsTagForm
                            initialData={{ name: currentTag.name }}
                            onSubmit={handleUpdateTag}
                            onCancel={() => {
                                setIsEditModalOpen(false);
                                setCurrentTag(null);
                            }}
                            label="Tên thẻ"
                            existingTags={tags}
                            isEdit={true}
                        />
                    )}
                </div>
            </CenterModal>
        </div>
    );
};

export default NewsTagsTemplate;
