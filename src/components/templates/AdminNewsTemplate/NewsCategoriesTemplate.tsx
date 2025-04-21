'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { newsItems } from '@/data/mock/news';
import AdminCard from '@/components/molecules/AdminCard';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import CategoryForm from '@/components/molecules/CategoryForm';
import Button from '@/components/atoms/Button';
import { PlusIcon, PencilIcon, TrashIcon, Cog6ToothIcon, ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';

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
        const temp = newCategories[index];
        newCategories[index] = { ...newCategories[index - 1], order: temp.order };
        newCategories[index - 1] = { ...temp, order: newCategories[index - 1].order };

        setCategories(newCategories);
    };

    // Handle move category down
    const handleMoveDown = (index: number) => {
        if (index >= categories.length - 1) return;

        const newCategories = [...categories];
        const temp = newCategories[index];
        newCategories[index] = { ...newCategories[index + 1], order: temp.order };
        newCategories[index + 1] = { ...temp, order: newCategories[index + 1].order };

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

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Quản lý danh mục tin tức</h1>                <div className="flex space-x-3">
                    {isOrderEditMode ? (
                        <>
                            <Button
                                variant="primary"
                                onClick={handleSaveOrder}
                                className="bg-green-600 hover:bg-green-700"
                            >
                                <div className="flex items-center">
                                    <PlusIcon className="h-5 w-5 mr-2" />
                                    <span>Lưu thứ tự</span>
                                </div>
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setIsOrderEditMode(false)}
                            >
                                <div className="flex items-center">
                                    <PlusIcon className="h-5 w-5 mr-2" />
                                    <span>Hủy</span>
                                </div>
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                variant="primary"
                                onClick={() => setIsAddModalOpen(true)}
                            >
                                <div className="flex items-center">
                                    <PlusIcon className="h-5 w-5 mr-2" />
                                    <span>Thêm danh mục</span>
                                </div>
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setIsOrderEditMode(true)}
                            >
                                <div className="flex items-center">
                                    <Cog6ToothIcon className="h-5 w-5 mr-2" />
                                    <span>Sắp xếp thứ tự</span>
                                </div>
                            </Button>
                        </>
                    )}
                </div>
            </div>

            {/* Categories list */}
            <AdminCard
                title="Danh sách danh mục"
                description="Quản lý danh mục tin tức và thứ tự hiển thị"
                noPadding
            >
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thứ tự
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Tên danh mục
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
                            {sortedCategories.length > 0 ? (
                                sortedCategories.map((category: CategoryWithOrder, index: number) => (
                                    <tr key={category.name} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {index + 1}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-gray-900">{category.name}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {category.count}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">                                            {isOrderEditMode ? (
                                            <div className="flex justify-end space-x-2">
                                                <Button
                                                    variant="outline"
                                                    onClick={() => handleMoveUp(index)}
                                                    disabled={index === 0}
                                                    className={`p-1 rounded-full ${index === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                >
                                                    <ArrowUpIcon className="h-5 w-5" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    onClick={() => handleMoveDown(index)}
                                                    disabled={index === sortedCategories.length - 1}
                                                    className={`p-1 rounded-full ${index === sortedCategories.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                >
                                                    <ArrowDownIcon className="h-5 w-5" />
                                                </Button>
                                            </div>
                                        ) : (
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
                                        )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                                        Không có danh mục nào được tìm thấy
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </AdminCard>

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
        </div>
    );
};

export default NewsCategoriesTemplate;
