'use client';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AdminListTemplate, { DataItem } from '@/components/templates/AdminListTemplate';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import NewsTagForm from './NewsTagForm';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { getTags, createTag, updateTag, deleteTag } from '@/actions/tagActions';
import { toast } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import useAdminStore from '@/store/useAdminStore';
import { canManageTags } from '@/utils/roleUtils';

// Interface for our working data model
interface TagItem extends DataItem {
    documentId: string;
    name: string;
    count: number;
}

const NewsTagsTemplate: React.FC = () => {
    // State for tags
    const [tags, setTags] = useState<TagItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState(''); const [sortOption, setSortOption] = useState('name-asc');
    const { user } = useAdminStore();
    const canManage = canManageTags(user);

    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [currentTag, setCurrentTag] = useState<TagItem | null>(null);

    // Fetch tags from server - with useCallback for debounce
    const fetchTags = useCallback(async () => {
        setIsLoading(true);
        try {
            const searchParam = searchTerm.trim() !== '' ? searchTerm : null;
            const response = await getTags(searchParam);
            if (response && response.data) {
                // Transform API response to our internal format
                const tagsData = response.data.map((tag) => ({
                    documentId: tag.documentId,
                    id: tag.documentId, // For AdminListTemplate compatibility
                    name: tag.name,
                    count: 0, // We could fetch this in a real implementation
                    slug: tag.slug
                }));
                setTags(tagsData);
            }
        } catch (error) {
            console.error('Error fetching tags:', error);
            toast.error('Không thể tải danh sách thẻ. Vui lòng thử lại sau.');
        } finally {
            setIsLoading(false);
        }
    }, [searchTerm]);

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
    }, [searchTerm, debouncedFetchTags]);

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
                // Update the local state
                setTags(prev => prev.filter(tag => tag.documentId !== tagId));
                toast.success('Đã xóa thẻ thành công!');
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
                // Add new tag to the list with our UI properties
                const newTag: TagItem = {
                    documentId: response.data.documentId,
                    id: response.data.documentId,
                    name: response.data.name,
                    count: 0,
                    slug: response.data.slug
                };

                setTags(prev => [...prev, newTag]);
                setIsAddModalOpen(false);
                toast.success(`Đã thêm thẻ "${data.name}" thành công!`);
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
                // Update the local state
                setTags(prev =>
                    prev.map(tag =>
                        tag.documentId === currentTag.documentId
                            ? {
                                ...tag,
                                name: response.data.name,
                                slug: response.data.slug
                            }
                            : tag
                    )
                );
                setIsEditModalOpen(false);
                setCurrentTag(null);
                toast.success(`Đã cập nhật thẻ thành công!`);
            }
        } catch (error) {
            console.error('Error updating tag:', error);
            toast.error('Không thể cập nhật thẻ. Vui lòng thử lại sau.');
        }
    };

    // Handle search
    const handleSearch = (value: string) => {
        setSearchTerm(value);
    };

    // Handle sort change
    const handleSortChange = (value: string) => {
        setSortOption(value);
    };

    // Sort tags based on sortOption
    const sortedTags = useMemo(() => {
        if (sortOption === 'name-asc') {
            return [...tags].sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortOption === 'name-desc') {
            return [...tags].sort((a, b) => b.name.localeCompare(a.name));
        }
        return tags;
    }, [tags, sortOption]);

    // Define columns for the admin list template
    const columns = [
        {
            key: "name",
            header: "Tên thẻ",
            renderCell: (item: DataItem) => {
                const tag = item as TagItem;
                return (
                    <span className="text-gray-900">{tag.name}</span>
                );
            }
        },
        // {
        //     key: "count",
        //     header: "Số bài viết",
        //     renderCell: (item: DataItem) => {
        //         const tag = item as TagItem;
        //         return (
        //             <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
        //                 {tag.count}
        //             </span>
        //         );
        //     }
        // },

    ];

    if (canManage) {
        columns.push({
            key: "actions",
            header: "Thao tác",
            renderCell: (item: DataItem) => {
                const tag = item as TagItem;
                return (
                    <div className="flex justify-end space-x-2">
                        <button
                            className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
                            onClick={() => handleEditTag(tag)}
                            title="Chỉnh sửa"
                        >
                            <PencilIcon className="h-5 w-5" />
                        </button>

                        <button
                            className="p-1 rounded-full text-red-600 hover:bg-red-50"
                            onClick={() => handleDeleteTag(tag.documentId)}
                            title="Xóa"
                        >
                            <TrashIcon className="h-5 w-5" />
                        </button>

                    </div>
                );
            }
        });
    }

    return (
        <>
            <AdminListTemplate title="Quản lý thẻ tin tức"
                headerActions={[
                    {
                        label: "Thêm thẻ mới",
                        icon: <PlusIcon className="h-5 w-5" />,
                        variant: "primary",
                        onClick: () => setIsAddModalOpen(true),
                    }
                ]}
                filterOptions={[
                    {
                        id: "search",
                        name: "search",
                        label: "Tìm kiếm",
                        type: "search",
                        placeholder: "Tìm kiếm theo tên thẻ...",
                        defaultValue: searchTerm,
                        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => handleSearch(e.target.value)
                    }
                ]}
                sortOptions={[
                    { value: 'name-asc', label: 'Tên (A-Z)' },
                    { value: 'name-desc', label: 'Tên (Z-A)' }
                ]}
                defaultSortOption={sortOption}
                onSortChange={(value: string) => handleSortChange(value)}
                columns={columns}
                data={sortedTags}
                isLoading={isLoading}
                emptyMessage="Không có thẻ nào được tìm thấy"
                idField="documentId"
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
        </>
    );
};

export default NewsTagsTemplate;
