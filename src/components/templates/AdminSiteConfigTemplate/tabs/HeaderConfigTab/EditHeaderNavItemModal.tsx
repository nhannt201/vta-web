'use client';
import React, { useState, useEffect } from 'react';
import { HeaderNavItem } from '@/types/siteConfig';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';
import { X, Save } from 'lucide-react';

interface EditHeaderNavItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (itemData: Omit<HeaderNavItem, 'id' | 'order'>) => void;
    initialData?: HeaderNavItem | null;
}

const EditHeaderNavItemModal: React.FC<EditHeaderNavItemModalProps> = ({
    isOpen,
    onClose,
    onSave,
    initialData
}) => {
    const [formData, setFormData] = useState({
        title: '',
        href: '',
        type: 'page',
        openInNewTab: false,
        noFollow: false
    });
    const [errors, setErrors] = useState<Record<string, string>>({}); useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title,
                href: initialData.href,
                type: initialData.type,
                openInNewTab: initialData.openInNewTab || false,
                noFollow: initialData.noFollow || false
            });
        } else {
            setFormData({
                title: '',
                href: '',
                type: 'page',
                openInNewTab: false,
                noFollow: false
            });
        }
        setErrors({});
    }, [initialData, isOpen]);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Tiêu đề là bắt buộc';
        }

        if (!formData.href.trim()) {
            newErrors.href = 'Đường dẫn là bắt buộc';
        } else if (!formData.href.startsWith('/') && !formData.href.startsWith('http')) {
            newErrors.href = 'Đường dẫn phải bắt đầu bằng "/" hoặc "http"';
        }

        if (!formData.type.trim()) {
            newErrors.type = 'Loại là bắt buộc';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }; const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            onSave({
                title: formData.title.trim(),
                href: formData.href.trim(),
                type: formData.type.trim(),
                isDefault: false,
                openInNewTab: formData.openInNewTab,
                noFollow: formData.noFollow
            });
        }
    }; const handleInputChange = (field: string, value: string | boolean) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));

        // Clear error for this field when user starts typing
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    }; return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={initialData ? 'Chỉnh sửa mục menu' : 'Thêm mục menu mới'}
            width="medium"
        >
            <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tiêu đề <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.title ? 'border-red-300' : 'border-gray-300'
                                }`}
                            placeholder="Ví dụ: Về chúng tôi"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                        )}
                    </div>

                    {/* URL */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Đường dẫn <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.href}
                            onChange={(e) => handleInputChange('href', e.target.value)}
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.href ? 'border-red-300' : 'border-gray-300'
                                }`}
                            placeholder="Ví dụ: /ve-chung-toi hoặc https://example.com"
                        />
                        {errors.href && (
                            <p className="mt-1 text-sm text-red-600">{errors.href}</p>
                        )}
                        <p className="mt-1 text-sm text-gray-500">
                            Đường dẫn nội bộ bắt đầu bằng &quot;/&quot; hoặc URL đầy đủ bắt đầu bằng &quot;http&quot;
                        </p>
                    </div>

                    {/* Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Loại <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={formData.type}
                            onChange={(e) => handleInputChange('type', e.target.value)}
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.type ? 'border-red-300' : 'border-gray-300'
                                }`}
                        >
                            <option value="page">Trang thông tin</option>
                            <option value="service">Dịch vụ</option>
                            <option value="promotion">Khuyến mãi</option>
                            <option value="news">Tin tức</option>
                            <option value="contact">Liên hệ</option>
                            <option value="external">Liên kết ngoài</option>
                            <option value="other">Khác</option>
                        </select>                    {errors.type && (
                            <p className="mt-1 text-sm text-red-600">{errors.type}</p>
                        )}
                    </div>

                    {/* Link Options */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium text-gray-700">Tùy chọn liên kết</h4>

                        {/* Open in new tab */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="openInNewTab"
                                checked={formData.openInNewTab}
                                onChange={(e) => handleInputChange('openInNewTab', e.target.checked)}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label htmlFor="openInNewTab" className="ml-2 text-sm text-gray-700">
                                Mở trong tab mới
                            </label>
                        </div>

                        {/* No follow */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="noFollow"
                                checked={formData.noFollow}
                                onChange={(e) => handleInputChange('noFollow', e.target.checked)}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label htmlFor="noFollow" className="ml-2 text-sm text-gray-700">
                                NoFollow (rel=&quot;nofollow&quot;)
                            </label>
                        </div>

                        <div className="text-xs text-gray-500">
                            <p>• <strong>Mở trong tab mới:</strong> Liên kết sẽ mở trong tab/cửa sổ mới</p>
                            <p>• <strong>NoFollow:</strong> Báo với công cụ tìm kiếm không theo dõi liên kết này</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            <X className="h-4 w-4 mr-2" />
                            Hủy
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {initialData ? 'Cập nhật' : 'Thêm mới'}                    </Button>
                    </div>
                </form>
            </div>
        </CenterModal>
    );
};

export default EditHeaderNavItemModal;
