'use client';

import React, { useState } from 'react';
import {
    EllipsisHorizontalIcon,
    PencilIcon,
    FolderIcon,
    TrashIcon
} from '@heroicons/react/24/outline';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/atoms/Popover';
import { MediaFile } from '@/types/media';
import MediaActionsDialog from './MediaActionsDialog';
import ConfirmationModal from '@/components/atoms/Modal/ConfirmationModal';
import useAdminStore from '@/store/useAdminStore';
import { canDeleteMedia } from '@/utils/roleUtils';

interface MediaItemActionMenuProps {
    media: MediaFile;
    onRename: (id: number, name: string) => void;
    onMove: (id: number) => void;
    onDelete: (id: number) => void;
}

const MediaItemActionMenu: React.FC<MediaItemActionMenuProps> = ({
    media,
    onRename,
    onMove,
    onDelete
}) => {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);
    const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
    const { user } = useAdminStore();
    const canDelete = canDeleteMedia(user);

    const handleRename = (newName: string) => {
        onRename(media.id, newName);
        setIsRenameDialogOpen(false);
    };

    const handleDelete = () => {
        onDelete(media.id);
    };

    return (
        <div onClick={(e) => e.stopPropagation()}>
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger>
                    <EllipsisHorizontalIcon className="h-5 w-5 text-gray-500 hover:text-gray-800" />
                </PopoverTrigger>
                <PopoverContent className="w-40 p-0">
                    <div className="py-1">
                        <button
                            className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                                setIsRenameDialogOpen(true);
                                setIsPopoverOpen(false);
                            }}
                        >
                            <PencilIcon className="mr-2 h-4 w-4 text-gray-500" />
                            Đổi tên
                        </button>
                        <button
                            className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                                onMove(media.id);
                                setIsPopoverOpen(false);
                            }}
                        >                            <FolderIcon className="mr-2 h-4 w-4 text-gray-500" />
                            Di chuyển
                        </button>
                        {canDelete && (
                            <button
                                className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer"
                                onClick={() => {
                                    setIsDeleteConfirmOpen(true);
                                    setIsPopoverOpen(false);
                                }}
                            >
                                <TrashIcon className="mr-2 h-4 w-4" />
                                Xóa
                            </button>
                        )}
                    </div>
                </PopoverContent>
            </Popover>

            {/* Rename Dialog using Popover */}
            <MediaActionsDialog
                title="Đổi tên file"
                trigger={<span style={{ display: 'none' }}></span>}
                onConfirm={handleRename}
                initialValue={media.name}
                confirmLabel="Lưu"
                cancelLabel="Hủy"
                placeholder="Nhập tên mới"
                open={isRenameDialogOpen}
                onOpenChange={setIsRenameDialogOpen}
            />

            {/* Delete Confirmation Modal */}
            <ConfirmationModal
                isOpen={isDeleteConfirmOpen}
                onClose={() => setIsDeleteConfirmOpen(false)}
                onConfirm={handleDelete}
                title="Xác nhận xóa"
                message={`Bạn có chắc chắn muốn xóa file "${media.name}" không? Hành động này không thể hoàn tác.`}
                confirmLabel="Xóa"
                cancelLabel="Hủy"
                variant="danger"
            />
        </div>
    );
};

export default MediaItemActionMenu;
