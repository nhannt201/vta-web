'use client';
import React, { useState } from 'react';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';

interface CategoryFormProps {
    initialData?: {
        name: string;
        order?: number;
    };
    onSubmit: (data: { name: string; order?: number }) => void;
    onCancel: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({
    initialData,
    onSubmit,
    onCancel
}) => {
    const [name, setName] = useState(initialData?.name || '');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            setError('Tên danh mục không được để trống');
            return;
        }

        onSubmit({
            name,
            order: initialData?.order
        });
    };

    return (<form onSubmit={handleSubmit} className="space-y-4 p-6">
        <div>
            <label htmlFor="category-name" className="block text-sm font-medium text-gray-700 mb-1">
                Tên danh mục
            </label>
            <Input
                id="category-name"
                name="category-name"
                placeholder="Nhập tên danh mục"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setName(e.target.value);
                    if (error) setError('');
                }}
                error={error}
            />
        </div>        <div className="flex justify-end space-x-3 pt-4">
            <Button
                type="button"
                variant="outline"
                onClick={onCancel}
            >
                Hủy
            </Button>
            <Button
                type="submit"
                variant="primary"
            >
                {initialData ? 'Cập nhật' : 'Thêm mới'}
            </Button>
        </div>
    </form>
    );
};

export default CategoryForm;
