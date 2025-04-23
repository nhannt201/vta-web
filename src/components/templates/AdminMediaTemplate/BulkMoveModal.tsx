'use client';
import React, { useState } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';
import { MediaVirtualFolder } from '@/types/folder';
import { FolderIcon, Loader } from 'lucide-react';

interface BulkMoveModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (folderId: string | null) => Promise<void>;
    folders: MediaVirtualFolder[];
    selectedCount: number;
}

const BulkMoveModal: React.FC<BulkMoveModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    folders,
    selectedCount
}) => {
    const [targetFolderId, setTargetFolderId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleConfirm = async () => {
        try {
            setIsLoading(true);
            await onConfirm(targetFolderId);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title="Di chuyển file vào thư mục"
            width="small"
        >
            <div className="flex flex-col min-h-[300px]">
                <div className="flex-grow p-6">
                    <p className="text-sm text-gray-600 mb-4">
                        Chọn thư mục đích để di chuyển {selectedCount} {selectedCount === 1 ? 'file' : 'files'} đến:
                    </p>

                    <div className="border rounded-md p-3 mb-4 max-h-64 overflow-y-auto">
                        <div
                            className={`p-2 ${targetFolderId === null ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'} rounded-md mb-2 cursor-pointer flex items-center`}
                            onClick={() => setTargetFolderId(null)}
                        >
                            <FolderIcon size={16} className="mr-2" />
                            <span>Root (Không thuộc thư mục nào)</span>
                        </div>

                        {folders.map(folder => (
                            <div
                                key={folder.documentId}
                                className={`p-2 ${targetFolderId === folder.documentId ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'} rounded-md mb-2 cursor-pointer flex items-center`}
                                onClick={() => setTargetFolderId(folder.documentId)}
                            >
                                <FolderIcon size={16} className="mr-2" />
                                <span>{folder.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border-t border-gray-200 p-4 bg-gray-50 rounded-b-xl">
                    <div className="flex justify-end space-x-3">
                        <Button
                            variant="outline"
                            onClick={onClose}
                            disabled={isLoading}
                            className="cursor-pointer"
                        >
                            Hủy
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleConfirm}
                            disabled={isLoading}
                            className="cursor-pointer min-w-[100px]"
                        >
                            {isLoading ? (
                                <div className="flex items-center">
                                    <Loader className="animate-spin w-4 h-4 mr-2" />
                                    <span>Đang xử lý...</span>
                                </div>
                            ) : (
                                'Di chuyển'
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </CenterModal>
    );
};

export default BulkMoveModal;
