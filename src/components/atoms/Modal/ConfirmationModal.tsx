'use client';
import React, { useState } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';
import { AlertTriangle, Loader } from 'lucide-react';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void | Promise<void>;
    title?: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'warning' | 'info';
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title = 'Xác nhận',
    message,
    confirmLabel = 'Xác nhận',
    cancelLabel = 'Hủy',
    variant = 'danger'
}) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleConfirm = async () => {
        try {
            setIsLoading(true);
            // Call onConfirm and ensure it resolves if it's a Promise
            await Promise.resolve(onConfirm());
            onClose();
        } catch (error) {
            console.error('Error during confirmation action:', error);
            // You could add error handling/notification here
        } finally {
            setIsLoading(false);
        }
    }; const variantStyles = {
        danger: {
            icon: <AlertTriangle className="h-12 w-12 text-red-500" />,
            confirmButtonVariant: 'danger' as const,
            confirmButtonText: confirmLabel || 'Xóa'
        },
        warning: {
            icon: <AlertTriangle className="h-12 w-12 text-amber-500" />,
            confirmButtonVariant: 'primary' as const, // Changed from 'warning' to 'primary'
            confirmButtonText: confirmLabel || 'Tiếp tục'
        },
        info: {
            icon: <AlertTriangle className="h-12 w-12 text-blue-500" />,
            confirmButtonVariant: 'primary' as const,
            confirmButtonText: confirmLabel || 'Đồng ý'
        }
    };

    const { icon, confirmButtonVariant, confirmButtonText } = variantStyles[variant]; return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            width="small"
        >
            <div className="flex flex-col min-h-[200px]">
                <div className="flex-grow p-6">
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-4">
                            {icon}
                        </div>
                        <p className="text-gray-700">{message}</p>
                    </div>
                </div>

                {/* Fixed footer with buttons */}                <div className="border-t border-gray-200 p-4 bg-gray-50 rounded-b-xl">
                    <div className="flex justify-end space-x-3">
                        <Button
                            variant="outline"
                            onClick={onClose}
                            className="cursor-pointer"
                            disabled={isLoading}
                        >
                            {cancelLabel}
                        </Button>
                        <Button
                            variant={confirmButtonVariant}
                            onClick={handleConfirm}
                            className="cursor-pointer min-w-[80px]"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <div className="flex items-center">
                                    <Loader className="animate-spin w-4 h-4 mr-2" />
                                    <span>Đang xử lý...</span>
                                </div>
                            ) : (
                                confirmButtonText
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </CenterModal>
    );
};

export default ConfirmationModal;
