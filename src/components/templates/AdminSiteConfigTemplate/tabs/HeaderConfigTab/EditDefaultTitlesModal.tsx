'use client';
import React, { useState, useEffect } from 'react';
import { mainNavItems } from '@/config/site';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import { X, Save } from 'lucide-react';

interface EditDefaultTitlesModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (customTitles: { [href: string]: string }) => void;
    currentTitles?: { [href: string]: string };
}

const EditDefaultTitlesModal: React.FC<EditDefaultTitlesModalProps> = ({
    isOpen,
    onClose,
    onSave,
    currentTitles = {}
}) => {
    const [titles, setTitles] = useState<{ [href: string]: string }>({});
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        if (isOpen && !initialized) {
            // Initialize with current titles or original titles
            const initialTitles: { [href: string]: string } = {};
            mainNavItems.forEach(item => {
                initialTitles[item.href] = currentTitles[item.href] || item.title;
            });
            setTitles(initialTitles);
            setInitialized(true);
        } else if (!isOpen) {
            setInitialized(false);
        }
    }, [isOpen, initialized, currentTitles]);

    const handleSave = () => {
        // Only save titles that are different from original
        const customTitles: { [href: string]: string } = {};
        mainNavItems.forEach(item => {
            if (titles[item.href] && titles[item.href] !== item.title) {
                customTitles[item.href] = titles[item.href];
            }
        });
        onSave(customTitles);
    };

    const handleTitleChange = (href: string, newTitle: string) => {
        setTitles(prev => ({
            ...prev,
            [href]: newTitle
        }));
    };

    const handleReset = (href: string) => {
        const originalItem = mainNavItems.find(item => item.href === href);
        if (originalItem) {
            handleTitleChange(href, originalItem.title);
        }
    };

    return (
        <CenterModal isOpen={isOpen} onClose={onClose} width="large">
            <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Chỉnh sửa tiêu đề menu mặc định
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="space-y-4 mb-6">
                    <p className="text-sm text-gray-600">
                        Bạn có thể thay đổi tiêu đề hiển thị của các menu mặc định. Đường dẫn (URL) sẽ không thay đổi.
                    </p>

                    {mainNavItems.map((item) => (
                        <div key={item.href} className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="block text-sm font-medium text-gray-700">
                                    {item.title} <span className="text-gray-500">({item.href})</span>
                                </label>
                                <Button
                                    variant="text"
                                    size="sm"
                                    onClick={() => handleReset(item.href)}
                                    className="text-blue-600 hover:text-blue-700"
                                >
                                    Khôi phục
                                </Button>
                            </div>                            <Input
                                id={`title-${item.href}`}
                                name={`title-${item.href}`}
                                type="text"
                                value={titles[item.href] || ''}
                                onChange={(e) => handleTitleChange(item.href, e.target.value)}
                                placeholder={`Nhập tiêu đề cho "${item.title}"`}
                                className="w-full"
                            />
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-end space-x-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                    >
                        Hủy
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleSave}
                        className="flex items-center"
                    >
                        <Save size={16} className="mr-2" />
                        Lưu thay đổi
                    </Button>
                </div>
            </div>
        </CenterModal>
    );
};

export default EditDefaultTitlesModal;
