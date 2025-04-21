'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { newsItems } from '@/data/mock/news';
import AdminCard from '@/components/molecules/AdminCard';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import CategoryForm from '@/components/molecules/CategoryForm';
import Button from '@/components/atoms/Button';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface TagWithCount {
    name: string;
    count: number;
}

const NewsTagsTemplate: React.FC = () => {
    // State for tags
    const [tags, setTags] = useState<TagWithCount[]>([]);

    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [currentTag, setCurrentTag] = useState<TagWithCount | null>(null);

    // Get all unique tags across all news items
    useEffect(() => {
        const allTags: TagWithCount[] = [];
        newsItems.forEach(item => {
            if (item.tags && Array.isArray(item.tags)) {
                item.tags.forEach(tag => {
                    const existingTag = allTags.find(t => t.name === tag);
                    if (!existingTag) {
                        allTags.push({
                            name: tag,
                            count: getTagCount(tag)
                        });
                    }
                });
            }
        });
        setTags(allTags.sort((a, b) => a.name.localeCompare(b.name)));
    }, []);

    // Count articles using each tag
    const getTagCount = (tagName: string): number => {
        return newsItems.filter(item => item.tags && item.tags.includes(tagName)).length;
    };

    // Open edit modal
    const handleEditTag = (tag: TagWithCount) => {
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
        const newTag: TagWithCount = {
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

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Quản lý thẻ tin tức</h1>                <div>
                    <Button
                        variant="primary"
                        onClick={() => setIsAddModalOpen(true)}
                    >
                        <div className="flex items-center">
                            <PlusIcon className="h-5 w-5 mr-2" />
                            <span>Thêm thẻ mới</span>
                        </div>
                    </Button>
                </div>
            </div>

            {/* Tags list */}
            <AdminCard
                title="Danh sách thẻ"
                description="Quản lý thẻ tin tức được sử dụng trong bài viết"
                noPadding
            >
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Tên thẻ
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Số bài viết
                                </th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thao tác
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {tags.length > 0 ? (
                                tags.map((tag: TagWithCount) => (
                                    <tr key={tag.name} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-gray-900">{tag.name}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {tag.count}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">                                            <div className="flex justify-end space-x-2">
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
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="px-6 py-4 text-center text-sm text-gray-500">
                                        Không có thẻ nào được tìm thấy
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </AdminCard>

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
                    />
                )}
            </CenterModal>
        </div>
    );
};

export default NewsTagsTemplate;
