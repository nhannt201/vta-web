'use client';
import React from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';

interface UserActionConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel: string;
    variant: 'danger' | 'warning' | 'info';
    isLoading?: boolean;
}

const UserActionConfirmModal: React.FC<UserActionConfirmModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmLabel,
    cancelLabel,
    variant,
    isLoading = false
}) => {    // Xác định màu sắc của nút xác nhận dựa trên variant
    const getButtonVariant = () => {
        switch (variant) {
            case 'danger':
                return 'danger';
            case 'warning':
                return 'secondary';
            case 'info':
            default:
                return 'primary';
        }
    };

    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            width="small"
        >
            <div className="p-6">
                <p className="text-gray-700 mb-6">{message}</p>

                <div className="flex justify-end space-x-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={isLoading}
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        variant={getButtonVariant()}
                        onClick={onConfirm}
                        disabled={isLoading}
                        loading={isLoading}
                        loadingText={`Đang ${confirmLabel.toLowerCase()}...`}
                    >
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </CenterModal>
    );
};

export default UserActionConfirmModal;
