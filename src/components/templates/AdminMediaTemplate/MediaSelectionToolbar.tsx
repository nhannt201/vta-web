'use client';
import React from 'react';
import Button from '@/components/atoms/Button';
import { Trash2, FolderOutput, CheckSquare, X } from 'lucide-react';
import useAdminStore from '@/store/useAdminStore';
import { canDeleteMedia } from '@/utils/roleUtils';

interface MediaSelectionToolbarProps {
    selectedCount: number;
    onDelete: () => void;
    onMove: () => void;
    onSelectAll: () => void;
    onClearSelection: () => void;
}

const MediaSelectionToolbar: React.FC<MediaSelectionToolbarProps> = ({
    selectedCount,
    onDelete,
    onMove,
    onSelectAll,
    onClearSelection
}) => {
    const { user } = useAdminStore();
    const canDelete = canDeleteMedia(user);
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-50 flex items-center justify-between">
            <div className="flex items-center">
                <span className="text-sm font-medium text-gray-700 mr-4">
                    Đã chọn {selectedCount} {selectedCount === 1 ? 'mục' : 'mục'}
                </span>
                <Button
                    variant="outline"
                    size="small"
                    onClick={onSelectAll}
                    className="mr-2"
                >
                    <CheckSquare className="h-4 w-4 mr-1" />
                    Chọn tất cả
                </Button>
                <Button
                    variant="outline"
                    size="small"
                    onClick={onClearSelection}
                >
                    <X className="h-4 w-4 mr-1" />
                    Bỏ chọn
                </Button>
            </div>
            <div className="flex items-center">
                <Button
                    variant="outline"
                    size="small"
                    className="mr-2"
                    onClick={onMove}
                    disabled={selectedCount === 0}
                >                    <FolderOutput className="h-4 w-4 mr-1" />
                    Di chuyển
                </Button>
                {canDelete && (
                    <Button
                        variant="danger"
                        size="small"
                        onClick={onDelete}
                        disabled={selectedCount === 0}
                    >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Xóa
                    </Button>
                )}
            </div>
        </div>
    );
};

export default MediaSelectionToolbar;
