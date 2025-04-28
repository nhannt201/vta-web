'use client';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AdminListTemplate, { DataItem } from '@/components/templates/AdminListTemplate';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import NewsCategoryForm from './NewsCategoryForm';
import Button from '@/components/atoms/Button';
import { PlusIcon, PencilIcon, TrashIcon, Cog6ToothIcon, ArrowUpIcon, ArrowDownIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { getCategories, createCategory, updateCategory, deleteCategory, updateCategoryOrder } from '@/actions/categoryActions';
import { toast } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import useAdminStore from '@/store/useAdminStore';
import { canManageCategories } from '@/utils/roleUtils';

// Interface for our working data model that combines Category with additional UI properties
interface CategoryWithOrder extends DataItem {
    documentId: string;
    name: string;
    count: number;
    order: number;
    color: string | null;
    slug: string;
}

const NewsCategoriesTemplate: React.FC = () => {
    // State for categories with order
    const [categories, setCategories] = useState<CategoryWithOrder[]>([]);
    const [isLoading, setIsLoading] = useState(true); const { user } = useAdminStore();
    const canManage = canManageCategories(user);

    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [currentCategory, setCurrentCategory] = useState<CategoryWithOrder | null>(null);
    const [isOrderEditMode, setIsOrderEditMode] = useState(false);
    const [searchKeyword, setSearchKeyword] = useState<string>('');

    // Tạo hàm fetchCategories với useCallback để sử dụng với debounce
    const fetchCategories = useCallback(async () => {
        setIsLoading(true);
        try {
            // Only pass search param if it's not empty
            const searchParam = searchKeyword.trim() !== '' ? searchKeyword : null;
            const response = await getCategories(searchParam);
            if (response && response.data) {
                // Transform API response to our internal format
                const categoriesWithOrder = response.data.map((cat) => ({
                    documentId: cat.documentId,
                    id: cat.documentId, // For AdminListTemplate compatibility
                    name: cat.name,
                    count: 0, // We could fetch this in a real implementation
                    order: cat.order,
                    slug: cat.slug,
                    color: cat.color // Uncommented this line to include color
                }));
                setCategories(categoriesWithOrder);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
            toast.error('Không thể tải danh mục. Vui lòng thử lại sau.');
        } finally {
            setIsLoading(false);
        }
    }, [searchKeyword]);

    // Tạo debounced version của fetchCategories
    const debouncedFetchCategories = useMemo(
        () => debounce(fetchCategories, 300),
        [fetchCategories]
    );

    // Fetch categories from API
    useEffect(() => {
        debouncedFetchCategories();

        // Clean up function to cancel debounced call khi component unmounts hoặc searchKeyword thay đổi
        return () => {
            debouncedFetchCategories.cancel();
        };
    }, [searchKeyword, debouncedFetchCategories]);

    // Open edit modal
    const handleEditCategory = (category: CategoryWithOrder) => {
        setCurrentCategory(category);
        setIsEditModalOpen(true);
    };

    // Handle category delete
    const handleDeleteCategory = async (categoryId: string) => {
        if (confirm(`Bạn có chắc chắn muốn xóa danh mục này?`)) {
            try {
                await deleteCategory(categoryId);
                // Update the local state
                setCategories(prev => prev.filter(cat => cat.documentId !== categoryId));
                toast.success('Đã xóa danh mục thành công!');
            } catch (error) {
                console.error('Error deleting category:', error);
                toast.error('Không thể xóa danh mục. Vui lòng thử lại sau.');
            }
        }
    };

    // Handle add new category
    const handleAddCategory = async (data: { name: string; color?: string | null }) => {
        try {
            // Check if category already exists
            if (categories.some(cat => cat.name.toLowerCase() === data.name.toLowerCase())) {
                toast.error(`Danh mục "${data.name}" đã tồn tại`);
                return;
            }

            // Create new category
            const response = await createCategory(data.name, undefined, data.color);
            if (response && response.data) {
                // Add new category to the list with our UI properties
                const newCategory: CategoryWithOrder = {
                    documentId: response.data.documentId,
                    id: response.data.documentId,
                    name: response.data.name,
                    count: 0,
                    order: response.data.order,
                    slug: response.data.slug,
                    color: response.data.color
                };

                setCategories(prev => [...prev, newCategory]);
                setIsAddModalOpen(false);
                toast.success(`Đã thêm danh mục "${data.name}" thành công!`);
            }
        } catch (error) {
            console.error('Error creating category:', error);
            toast.error('Không thể tạo danh mục mới. Vui lòng thử lại sau.');
        }
    };

    // Handle update category
    const handleUpdateCategory = async (data: { name: string; color?: string | null }) => {
        if (!currentCategory) return;

        try {
            const response = await updateCategory(currentCategory.documentId, { 
                name: data.name,
                color: data.color 
            });
            if (response && response.data) {
                // Update the local state with the updated category
                setCategories(prev =>
                    prev.map(cat =>
                        cat.documentId === currentCategory.documentId
                            ? {
                                ...cat,
                                name: response.data.name,
                                slug: response.data.slug,
                                color: response.data.color
                            }
                            : cat
                    )
                );
                setIsEditModalOpen(false);
                setCurrentCategory(null);
                toast.success(`Đã cập nhật danh mục thành công!`);
            }
        } catch (error) {
            console.error('Error updating category:', error); 
            toast.error('Không thể cập nhật danh mục. Vui lòng thử lại sau.');
        }
    };

    // Handle move category up
    const handleMoveUp = (index: number) => {
        if (index <= 0) return;

        const newCategories = [...categories];
        // Swap the order values
        const temp = newCategories[index].order;
        newCategories[index].order = newCategories[index - 1].order;
        newCategories[index - 1].order = temp;

        setCategories([...newCategories]);
    };

    // Handle move category down
    const handleMoveDown = (index: number) => {
        if (index >= sortedCategories.length - 1) return;

        const newCategories = [...categories];
        // Find the actual indices in the unsorted array
        const currentId = sortedCategories[index].documentId;
        const nextId = sortedCategories[index + 1].documentId;

        const currentIndex = newCategories.findIndex(cat => cat.documentId === currentId);
        const nextIndex = newCategories.findIndex(cat => cat.documentId === nextId);

        // Swap the order values
        const temp = newCategories[currentIndex].order;
        newCategories[currentIndex].order = newCategories[nextIndex].order;
        newCategories[nextIndex].order = temp;

        setCategories([...newCategories]);
    };

    // Save order changes
    const handleSaveOrder = async () => {
        try {
            // Prepare the data for the API
            const orderUpdates = categories.map(cat => ({
                id: cat.documentId,
                order: cat.order
            }));

            // Call the API to update the orders
            await updateCategoryOrder(orderUpdates);

            toast.success('Thứ tự danh mục đã được lưu thành công');
            setIsOrderEditMode(false);
        } catch (error) {
            console.error('Error saving category order:', error);
            toast.error('Không thể lưu thứ tự danh mục. Vui lòng thử lại sau.');
        }
    };

    // Sorted categories by order
    const sortedCategories = useMemo(() => {
        return [...categories].sort((a, b) => a.order - b.order);
    }, [categories]);

    // Get the columns configuration for the table
    const getColumns = () => {
        if (isOrderEditMode) {
            // Order edit mode columns
            return [
                {
                    key: "order",
                    header: "Thứ tự",
                    renderCell: (item: DataItem, index?: number) => {
                        return (
                            <div className="text-sm text-gray-500">
                                {(index !== undefined ? index : 0) + 1}
                            </div>
                        );
                    }
                },
                {
                    key: "name",
                    header: "Tên danh mục",
                    renderCell: (item: DataItem) => {
                        const category = item as unknown as CategoryWithOrder;
                        return (
                            <div className="flex items-center">
                                {category.color && (
                                    <span 
                                        className="inline-block w-4 h-4 mr-2 rounded-full" 
                                        style={{ backgroundColor: category.color }}
                                        title={category.color}
                                    />
                                )}
                                <span className="text-gray-900">{category.name}</span>
                            </div>
                        );
                    }
                },
                {
                    key: "count",
                    header: "Số bài viết",
                    renderCell: (item: DataItem) => {
                        const category = item as unknown as CategoryWithOrder;
                        return (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                {category.count}
                            </span>
                        );
                    }
                },
                {
                    key: "actions",
                    header: "Thao tác",
                    renderCell: (item: DataItem, index?: number) => {
                        // Handle undefined index
                        const categoryIndex = index !== undefined ? index : 0;

                        return (
                            <div className="flex justify-end space-x-2">
                                <Button
                                    variant="action"
                                    onClick={() => handleMoveUp(categoryIndex)}
                                    disabled={categoryIndex === 0}
                                    title="Di chuyển lên"
                                >
                                    <ArrowUpIcon className="h-5 w-5" />
                                </Button>
                                <Button
                                    variant="action"
                                    onClick={() => handleMoveDown(categoryIndex)}
                                    disabled={categoryIndex === sortedCategories.length - 1}
                                    title="Di chuyển xuống"
                                >
                                    <ArrowDownIcon className="h-5 w-5" />
                                </Button>
                            </div>
                        );
                    }
                }
            ];
        } else {
            // Normal mode columns
            const columns = [
                {
                    key: "name",
                    header: "Tên danh mục",
                    renderCell: (item: DataItem) => {
                        const category = item as CategoryWithOrder;
                        return (
                            <div className="flex items-center">
                                {category.color && (
                                    <span 
                                        className="inline-block w-4 h-4 mr-2 rounded-full" 
                                        style={{ backgroundColor: category.color }}
                                        title={category.color}
                                    />
                                )}
                                <span className="text-gray-900">{category.name}</span>
                            </div>
                        );
                    }
                },
                {
                    key: "color",
                    header: "Màu sắc",
                    renderCell: (item: DataItem) => {
                        const category = item as CategoryWithOrder;
                        return category.color ? (
                            <div className="flex items-center">
                                <span 
                                    className="inline-block w-8 h-8 rounded" 
                                    style={{ backgroundColor: category.color }}
                                />
                                <span className="ml-2 text-xs text-gray-500">{category.color}</span>
                            </div>
                        ) : (
                            <span className="text-gray-400">Không có</span>
                        );
                    }
                },
            ];
            
            if (canManage) {
                columns.push({
                    key: "actions",
                    header: "Thao tác",
                    renderCell: (item: DataItem) => {
                        const category = item as CategoryWithOrder;
                        return (
                            <div className="flex justify-end space-x-2">
                                <Button
                                    variant="action"
                                    onClick={() => handleEditCategory(category)}
                                    title="Chỉnh sửa"
                                >
                                    <PencilIcon className="h-5 w-5" />
                                </Button>

                                <Button
                                    variant="action-danger"
                                    onClick={() => handleDeleteCategory(category.documentId)}
                                    title="Xóa"
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </Button>
                            </div>
                        );
                    }
                });

                return columns;
            }

            return columns;
        }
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
                    ] : canManage ? [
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
                    ] : []
                }
                filterOptions={[{
                    id: "search",
                    name: "search",
                    label: "Tìm kiếm",
                    type: "search",
                    placeholder: "Tìm kiếm theo tên danh mục...",
                    onChange: (e) => setSearchKeyword(e.target.value)
                }]}
                columns={getColumns()}
                data={isLoading ? [] : sortedCategories as unknown as DataItem[]}
                emptyMessage={isLoading ? "Đang tải danh mục..." : "Không có danh mục nào được tìm thấy"}
                idField="documentId"
            />
            {/* Add Category Modal */}
            <CenterModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Thêm danh mục mới"
                width="small"
            >                
                <div className="p-6">
                    <NewsCategoryForm
                        onSubmit={handleAddCategory}
                        onCancel={() => setIsAddModalOpen(false)}
                        existingCategories={categories}
                        isEdit={false}
                    />
                </div>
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
                <div className="p-6">
                    {currentCategory && (
                        <NewsCategoryForm
                            initialData={{ 
                                name: currentCategory.name,
                                color: currentCategory.color 
                            }}
                            onSubmit={handleUpdateCategory}
                            onCancel={() => {
                                setIsEditModalOpen(false);
                                setCurrentCategory(null);
                            }}
                            existingCategories={categories}
                            isEdit={true}
                        />
                    )}
                </div>
            </CenterModal>
        </>
    );
};

export default NewsCategoriesTemplate;
