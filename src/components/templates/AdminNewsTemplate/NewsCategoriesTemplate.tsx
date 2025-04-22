'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { newsItems } from '@/data/mock/news';
import AdminListTemplate from '@/components/templates/AdminListTemplate';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import CategoryForm from '@/components/molecules/CategoryForm';
import Button from '@/components/atoms/Button';
import { PlusIcon, PencilIcon, TrashIcon, Cog6ToothIcon, ArrowUpIcon, ArrowDownIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface CategoryWithOrder {
    name: string;
    count: number;
    order: number;
}

const NewsCategoriesTemplate: React.FC = () => {
    // State for categories with order
    const [categories, setCategories] = useState<CategoryWithOrder[]>([]);

    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [currentCategory, setCurrentCategory] = useState<CategoryWithOrder | null>(null);
    const [isOrderEditMode, setIsOrderEditMode] = useState(false);

    // Count articles per category
    const getCategoryCount = (categoryName: string): number => {
        return newsItems.filter(item => item.category === categoryName).length;
    };

    // Initialize categories from news items with order
    useEffect(() => {
        const uniqueCategories = Array.from(new Set(newsItems.map(item => item.category)));
        const categoriesWithOrder = uniqueCategories.map((name, index) => ({
            name,
            count: getCategoryCount(name),
            order: index
        }));
        setCategories(categoriesWithOrder);
    }, []);

    // Open edit modal
    const handleEditCategory = (category: CategoryWithOrder) => {
        setCurrentCategory(category);
        setIsEditModalOpen(true);
    };

    // Handle category delete
    const handleDeleteCategory = (categoryName: string) => {
        if (confirm(`Bạn có chắc chắn muốn xóa danh mục "${categoryName}"?`)) {
            // In a real app, you would call an API to delete the category
            setCategories(prev => prev.filter(cat => cat.name !== categoryName));
            alert(`Danh mục "${categoryName}" đã được xóa khỏi cơ sở dữ liệu`);
        }
    };

    // Handle add new category
    const handleAddCategory = (data: { name: string }) => {
        // Check if category already exists
        if (categories.some(cat => cat.name === data.name)) {
            alert(`Danh mục "${data.name}" đã tồn tại`);
            return;
        }

        // In a real app, you would call an API to add the category
        const newCategory: CategoryWithOrder = {
            name: data.name,
            count: 0,
            order: categories.length
        };

        setCategories(prev => [...prev, newCategory]);
        setIsAddModalOpen(false);
        alert(`Danh mục "${data.name}" đã được thêm vào cơ sở dữ liệu`);
    };

    // Handle update category
    const handleUpdateCategory = (data: { name: string }) => {
        if (!currentCategory) return;

        // In a real app, you would call an API to update the category
        setCategories(prev =>
            prev.map(cat =>
                cat.name === currentCategory.name
                    ? { ...cat, name: data.name }
                    : cat
            )
        );

        setIsEditModalOpen(false);
        setCurrentCategory(null);
        alert(`Danh mục đã được cập nhật thành "${data.name}"`);
    };

    // Handle move category up
    const handleMoveUp = (index: number) => {
        if (index <= 0) return;

        const newCategories = [...categories];
        // Swap the items
        [newCategories[index], newCategories[index - 1]] = [newCategories[index - 1], newCategories[index]];

        // Update the order properties
        newCategories[index].order = index;
        newCategories[index - 1].order = index - 1;

        setCategories(newCategories);
    };

    // Handle move category down
    const handleMoveDown = (index: number) => {
        if (index >= sortedCategories.length - 1) return;

        const newCategories = [...categories];
        // We need to find the actual indices in the unsorted array
        const sortedIndex = sortedCategories.findIndex(cat => cat.name === newCategories[index].name);
        const nextSortedIndex = sortedIndex + 1;

        // Get the category to swap with
        const nextCategory = sortedCategories[nextSortedIndex];
        const nextCategoryIndex = newCategories.findIndex(cat => cat.name === nextCategory.name);

        // Swap the order values
        const tempOrder = newCategories[index].order;
        newCategories[index].order = newCategories[nextCategoryIndex].order;
        newCategories[nextCategoryIndex].order = tempOrder;

        setCategories(newCategories);
    };

    // Save order changes
    const handleSaveOrder = () => {
        // In a real app, you would call an API to save the new order
        alert('Thứ tự danh mục đã được lưu thành công');
        setIsOrderEditMode(false);
    };

    // Sorted categories by order
    const sortedCategories = useMemo(() => {
        return [...categories].sort((a, b) => a.order - b.order);
    }, [categories]);

    // Get the columns configuration for the table
    const getColumns = () => {
        if (isOrderEditMode) {
            return [
                {
                    key: "order",
                    header: "Thứ tự",
                    renderCell: (category: CategoryWithOrder, index?: number) => (
                        <div className="text-sm text-gray-500">{(index !== undefined ? index : 0) + 1}</div>
                    )
                },
                {
                    key: "name",
                    header: "Tên danh mục",
                    renderCell: (category: CategoryWithOrder) => (
                        <span className="text-gray-900">{category.name}</span>
                    )
                },
                {
                    key: "count",
                    header: "Số bài viết",
                    renderCell: (category: CategoryWithOrder) => (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {category.count}
                        </span>
                    )
                },
                {
                    key: "actions",
                    header: "Thao tác",
                    renderCell: (category: CategoryWithOrder, index?: number) => {
                        // Handle undefined index
                        const categoryIndex = index !== undefined ? index : 0;
                        return (
                            <div className="flex justify-end space-x-2">
                                <Button
                                    variant="outline"
                                    onClick={() => handleMoveUp(categoryIndex)}
                                    disabled={categoryIndex === 0}
                                    className={`p-1 rounded-full ${categoryIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <ArrowUpIcon className="h-5 w-5" />
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => handleMoveDown(categoryIndex)}
                                    disabled={categoryIndex === sortedCategories.length - 1}
                                    className={`p-1 rounded-full ${categoryIndex === sortedCategories.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <ArrowDownIcon className="h-5 w-5" />
                                </Button>
                            </div>
                        );
                    }
                }
            ];
        }

        return [
            {
                key: "order",
                header: "Thứ tự",
                renderCell: (_: CategoryWithOrder, index?: number) => (
                    <div className="text-sm text-gray-500">{(index !== undefined ? index : 0) + 1}</div>
                )
            },
            {
                key: "name",
                header: "Tên danh mục",
                renderCell: (category: CategoryWithOrder) => (
                    <span className="text-gray-900">{category.name}</span>
                )
            },
            {
                key: "count",
                header: "Số bài viết",
                renderCell: (category: CategoryWithOrder) => (
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {category.count}
                    </span>
                )
            },
            {
                key: "actions",
                header: "Thao tác",
                renderCell: (category: CategoryWithOrder) => (
                    <div className="flex justify-end space-x-2">
                        <Button
                            variant="outline"
                            onClick={() => handleEditCategory(category)}
                            className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
                        >
                            <PencilIcon className="h-5 w-5" />
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => handleDeleteCategory(category.name)}
                            className="p-1 rounded-full text-red-600 hover:bg-red-50"
                        >
                            <TrashIcon className="h-5 w-5" />
                        </Button>
                    </div>
                )
            }
        ];
    };

    return (
        <>
            <AdminListTemplate
                title="Quản lý danh mục tin tức"
                headerActions={
                    isOrderEditMode ? [
                        {
                            label: "Lưu thứ tự",
                            icon: <CheckIcon className="h-5 w-5" />,
                            variant: "primary",
                            onClick: handleSaveOrder,
                        },
                        {
                            label: "Hủy",
                            icon: <XMarkIcon className="h-5 w-5" />,
                            variant: "outline",
                            onClick: () => setIsOrderEditMode(false),
                        }
                    ] : [
                        {
                            label: "Thêm danh mục",
                            icon: <PlusIcon className="h-5 w-5" />,
                            variant: "primary",
                            onClick: () => setIsAddModalOpen(true),
                        },
                        {
                            label: "Sắp xếp thứ tự",
                            icon: <Cog6ToothIcon className="h-5 w-5" />,
                            variant: "outline",
                            onClick: () => setIsOrderEditMode(true),
                        }
                    ]
                }
                filterOptions={[
                    {
                        id: "search",
                        name: "search",
                        label: "Tìm kiếm",
                        type: "search",
                        placeholder: "Tìm kiếm theo tên danh mục..."
                    }
                ]}
                columns={getColumns()}
                data={sortedCategories}
                emptyMessage="Không có danh mục nào được tìm thấy"
            />

            {/* Add Category Modal */}
            <CenterModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Thêm danh mục mới"
                width="small"
            >
                <CategoryForm
                    onSubmit={handleAddCategory}
                    onCancel={() => setIsAddModalOpen(false)}
                />
            </CenterModal>

            {/* Edit Category Modal */}
            <CenterModal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setCurrentCategory(null);
                }}
                title="Chỉnh sửa danh mục"
                width="small"
            >
                {currentCategory && (
                    <CategoryForm
                        initialData={{ name: currentCategory.name }}
                        onSubmit={handleUpdateCategory}
                        onCancel={() => {
                            setIsEditModalOpen(false);
                            setCurrentCategory(null);
                        }}
                    />
                )}
            </CenterModal>
        </>
    );
};

export default NewsCategoriesTemplate;
