'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';

export interface CategoryFormProps {
    initialData?: { name: string };
    onSubmit: (data: { name: string }) => void;
    onCancel: () => void;
    label?: string; // Add optional label prop
}

const CategoryForm: React.FC<CategoryFormProps> = ({
    initialData = { name: '' },
    onSubmit,
    onCancel,
    label = 'Tên danh mục' // Default label if not provided
}) => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        defaultValues: initialData
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
                <Input
                    id="name"
                    placeholder={`Nhập ${label.toLowerCase()}...`}
                    {...register('name', { required: 'Trường này không được để trống' })}
                    error={errors.name?.message}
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

export default CategoryForm;
