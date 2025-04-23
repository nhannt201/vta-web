'use client';
import React from 'react';
import ConfirmationModal from '@/components/atoms/Modal/ConfirmationModal';

interface BulkDeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => Promise<void>;
    selectedCount: number;
}

const BulkDeleteModal: React.FC<BulkDeleteModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    selectedCount
}) => {
    return (
        <ConfirmationModal
            isOpen={isOpen}
            onClose={onClose}
            onConfirm={onConfirm}
            title="Xác nhận xóa nhiều file"
            message={`Bạn có chắc chắn muốn xóa ${selectedCount} ${selectedCount === 1 ? 'file' : 'files'} đã chọn? Hành động này không thể hoàn tác.`}
            confirmLabel="Xóa"
            cancelLabel="Hủy"
            variant="danger"
        />
    );
};

export default BulkDeleteModal;
