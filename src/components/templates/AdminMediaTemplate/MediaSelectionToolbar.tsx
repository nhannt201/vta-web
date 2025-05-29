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
  onClearSelection,
}) => {
  const { user } = useAdminStore();
  const canDelete = canDeleteMedia(user);
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 shadow-lg z-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
        <span className="text-sm font-medium text-gray-700 mr-2">
          Đã chọn {selectedCount} {selectedCount === 1 ? 'mục' : 'mục'}
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="small"
            onClick={onSelectAll}
          >
            <CheckSquare className="h-4 w-4 mr-1" />
            Chọn tất cả
          </Button>
          <Button variant="outline" size="small" onClick={onClearSelection}>
            <X className="h-4 w-4 mr-1" />
            Bỏ chọn
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Button
          variant="outline"
          size="small"
          onClick={onMove}
          disabled={selectedCount === 0}
          className="flex-1 sm:flex-none"
        >
          <FolderOutput className="h-4 w-4 mr-1" />
          Di chuyển
        </Button>
        {canDelete && (
          <Button
            variant="danger"
            size="small"
            onClick={onDelete}
            disabled={selectedCount === 0}
            className="flex-1 sm:flex-none"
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
