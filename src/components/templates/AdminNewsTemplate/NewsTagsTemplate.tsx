'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { newsItems } from '@/data/mock/news';
import AdminListTemplate from '@/components/templates/AdminListTemplate';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import CategoryForm from '@/components/molecules/CategoryForm';
import Button from '@/components/atoms/Button';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface Tag {
    name: string;
    count: number;
}

const NewsTagsTemplate: React.FC = () => {
    // State for tags
    const [tags, setTags] = useState<Tag[]>([]);

    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [currentTag, setCurrentTag] = useState<Tag | null>(null);

    // Initialize tags from news items
    useEffect(() => {
        // Extract all tags from news items and count them
        const tagCounts: Record<string, number> = {};

        newsItems.forEach(item => {
            if (item.tags) {
                // Fix the type issue by properly checking the type of tags
                const itemTags: string[] = typeof item.tags === 'string'
                    ? (item.tags as string).split(',').map(tag => tag.trim())
                    : Array.isArray(item.tags)
                        ? item.tags.map(tag => tag.toString())
                        : [];

                itemTags.forEach(tag => {
                    if (tag) {
                        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
                    }
                });
            }
        });

        // Convert to array of Tag objects
        const tagArray: Tag[] = Object.entries(tagCounts).map(([name, count]) => ({
            name,
            count
        })).sort((a, b) => a.name.localeCompare(b.name));

        setTags(tagArray);
    }, []);

    // Open edit modal
    const handleEditTag = (tag: Tag) => {
        setCurrentTag(tag);
        setIsEditModalOpen(true);
    };

    // Handle tag delete
    const handleDeleteTag = (tagName: string) => {
        if (confirm(`Bạn có chắc chắn muốn xóa thẻ "${tagName}"?`)) {
            // In a real app, you would call an API to delete the tag
            setTags(prev => prev.filter(tag => tag.name !== tagName));
            alert(`Thẻ "${tagName}" đã được xóa khỏi cơ sở dữ liệu`);
        }
    };

    // Handle add new tag
    const handleAddTag = (data: { name: string }) => {
        // Check if tag already exists
        if (tags.some(tag => tag.name === data.name)) {
            alert(`Thẻ "${data.name}" đã tồn tại`);
            return;
        }

        // In a real app, you would call an API to add the tag
        const newTag: Tag = {
            name: data.name,
            count: 0
        };

        setTags(prev => [...prev, newTag].sort((a, b) => a.name.localeCompare(b.name)));
        setIsAddModalOpen(false);
        alert(`Thẻ "${data.name}" đã được thêm vào cơ sở dữ liệu`);
    };

    // Handle update tag
    const handleUpdateTag = (data: { name: string }) => {
        if (!currentTag) return;

        // In a real app, you would call an API to update the tag
        setTags(prev =>
            prev.map(tag =>
                tag.name === currentTag.name
                    ? { ...tag, name: data.name }
                    : tag
            ).sort((a, b) => a.name.localeCompare(b.name))
        );

        setIsEditModalOpen(false);
        setCurrentTag(null);
        alert(`Thẻ đã được cập nhật thành "${data.name}"`);
    };

    // Column configuration
    const columns = [
        {
            key: "name",
            header: "Tên thẻ",
            renderCell: (tag: Tag) => (
                <span className="text-gray-900">{tag.name}</span>
            )
        },
        {
            key: "count",
            header: "Số bài viết",
            renderCell: (tag: Tag) => (
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {tag.count}
                </span>
            )
        },
        {
            key: "actions",
            header: "Thao tác",
            renderCell: (tag: Tag) => (
                <div className="flex justify-end space-x-2">
                    <Button
                        variant="outline"
                        onClick={() => handleEditTag(tag)}
                        className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
                    >
                        <PencilIcon className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => handleDeleteTag(tag.name)}
                        className="p-1 rounded-full text-red-600 hover:bg-red-50"
                    >
                        <TrashIcon className="h-5 w-5" />
                    </Button>
                </div>
            )
        }
    ];

    return (
        <>
            <AdminListTemplate
                title="Quản lý thẻ tin tức"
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
                        placeholder: "Tìm kiếm theo tên thẻ..."
                    }
                ]}
                sortOptions={[
                    { value: 'name-asc', label: 'Tên (A-Z)' },
                    { value: 'name-desc', label: 'Tên (Z-A)' },
                    { value: 'count-desc', label: 'Số bài viết (cao-thấp)' },
                    { value: 'count-asc', label: 'Số bài viết (thấp-cao)' }
                ]}
                defaultSortOption="name-asc"
                columns={columns}
                data={tags}
                emptyMessage="Không có thẻ nào được tìm thấy"
                idField="name"
            />

            {/* Add Tag Modal */}
            <CenterModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Thêm thẻ mới"
                width="small"
            >
                <CategoryForm
                    onSubmit={handleAddTag}
                    onCancel={() => setIsAddModalOpen(false)}
                    label="Tên thẻ" // Change labelText to label
                />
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
                {currentTag && (
                    <CategoryForm
                        initialData={{ name: currentTag.name }}
                        onSubmit={handleUpdateTag}
                        onCancel={() => {
                            setIsEditModalOpen(false);
                            setCurrentTag(null);
                        }}
                        label="Tên thẻ" // Change labelText to label
                    />
                )}
            </CenterModal>
        </>
    );
};

export default NewsTagsTemplate;
