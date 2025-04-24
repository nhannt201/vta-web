'use client';
import React, { useState } from 'react';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';

export interface NewsCategoryFormProps {
    initialData?: { name: string };
    onSubmit: (data: { name: string }) => Promise<void>;
    onCancel: () => void;
    label?: string;
    existingCategories?: { name: string; documentId: string }[];
    isEdit?: boolean;
}

const NewsCategoryForm: React.FC<NewsCategoryFormProps> = ({
    initialData = { name: '' },
    onSubmit,
    onCancel,
    label = 'Tên danh mục',
    existingCategories = [],
    isEdit = false
}) => {
    const [name, setName] = useState(initialData.name);
    const [error, setError] = useState<string | undefined>(undefined);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Kiểm tra tên danh mục có bị trùng không
    const checkDuplicate = (categoryName: string): boolean => {
        if (!isEdit) {
            return existingCategories.some(
                (category) => category.name.toLowerCase() === categoryName.toLowerCase()
            );
        } else {
            return existingCategories.some(
                (category) =>
                    category.name.toLowerCase() === categoryName.toLowerCase() &&
                    category.name.toLowerCase() !== initialData.name.toLowerCase()
            );
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate
        if (!name.trim()) {
            setError('Tên danh mục không được để trống');
            return;
        }

        // Check duplicate
        if (checkDuplicate(name)) {
            setError(`Danh mục "${name}" đã tồn tại`);
            return;
        }

        setError(undefined);
        setIsSubmitting(true);

        try {
            await onSubmit({ name });
        } catch (error) {
            console.error('Error submitting form:', error);
            setError('Có lỗi xảy ra khi lưu danh mục');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
                <Input
                    id="name"
                    name='name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={`Nhập ${label.toLowerCase()}...`}
                    error={error}
                />
            </div>

            <div className="flex justify-end space-x-3">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                >
                    Hủy
                </Button>
                <Button
                    type="submit"
                    isLoading={isSubmitting}
                    loadingText="Đang lưu..."
                >
                    Lưu
                </Button>
            </div>
        </form>
    );
};

export default NewsCategoryForm;
