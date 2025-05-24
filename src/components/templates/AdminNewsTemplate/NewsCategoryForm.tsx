'use client';
import React, { useState } from 'react';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import ColorPicker from '@/components/atoms/ColorPicker';

export interface NewsCategoryFormProps {
  initialData?: { name: string; color?: string | null; isVisible?: boolean };
  onSubmit: (data: { name: string; color?: string | null; isVisible?: boolean }) => Promise<void>;
  onCancel: () => void;
  label?: string;
  existingCategories?: { name: string; documentId: string }[];
  isEdit?: boolean;
}

const NewsCategoryForm: React.FC<NewsCategoryFormProps> = ({
  initialData = { name: '', color: null, isVisible: true },
  onSubmit,
  onCancel,
  label = 'Tên danh mục',
  existingCategories = [],
  isEdit = false,
}) => {
  const [name, setName] = useState(initialData.name);
  const [color, setColor] = useState<string | null>(initialData.color || null);
  const [isVisible, setIsVisible] = useState<boolean>(initialData.isVisible !== undefined ? initialData.isVisible : true);
  const [error, setError] = useState<string | undefined>(undefined);
  const [hasColorError, setHasColorError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Kiểm tra tên danh mục có bị trùng không
  const checkDuplicate = (categoryName: string): boolean => {
    if (!isEdit) {
      return existingCategories.some(
        category => category.name.toLowerCase() === categoryName.toLowerCase(),
      );
    } else {
      return existingCategories.some(
        category =>
          category.name.toLowerCase() === categoryName.toLowerCase() &&
          category.name.toLowerCase() !== initialData.name.toLowerCase(),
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

    // Don't submit if there's a color error
    if (hasColorError) {
      return;
    }

    setError(undefined);
    setIsSubmitting(true);

    try {
      await onSubmit({ name, color, isVisible });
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
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
        <Input
          id="name"
          name="name"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder={`Nhập ${label.toLowerCase()}...`}
          error={error}
        />
      </div>      <div>
        <label
          htmlFor="color"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Màu sắc (tùy chọn)
        </label>
        <ColorPicker
          value={color}
          onChange={setColor}
          onError={setHasColorError}
        />
        <p className="mt-1 text-xs text-gray-500">
          Màu sắc sẽ được hiển thị cùng với tên danh mục. Để trống sẽ hiển thị
          màu mặc định.
        </p>
      </div>

      <div>
        <label
          htmlFor="visibility"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Trạng thái
        </label>
        <div className="flex items-center mt-2">
          <button
            type="button"
            onClick={() => setIsVisible(!isVisible)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${isVisible ? 'bg-blue-600' : 'bg-gray-200'
              }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isVisible ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
          </button>
          <span className="ml-3 text-sm">
            {isVisible ? 'Hiển thị' : 'Ẩn'}
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-500">
          Danh mục ẩn sẽ không được hiển thị cho người dùng trong các trang tin tức.
        </p>
      </div>

      <div className="flex justify-end space-x-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Hủy
        </Button>
        <Button
          type="submit"
          isLoading={isSubmitting}
          loadingText="Đang lưu..."
          disabled={hasColorError}
        >
          Lưu
        </Button>
      </div>
    </form>
  );
};

export default NewsCategoryForm;
