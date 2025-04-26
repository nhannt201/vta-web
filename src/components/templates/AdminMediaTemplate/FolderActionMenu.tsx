'use client';

import React, { useState } from 'react';
import {
    EllipsisHorizontalIcon,
    PlusIcon,
    PencilIcon,
    ArrowsRightLeftIcon,
    TrashIcon
} from '@heroicons/react/24/outline';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/atoms/Popover';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import { FolderIcon } from '@heroicons/react/24/outline';
import { MediaVirtualFolder } from '@/types/folder';
import useAdminStore from '@/store/useAdminStore';
import { canManageFolders } from '@/utils/roleUtils';

interface FolderActionMenuProps {
    folder: MediaVirtualFolder;
    folders: MediaVirtualFolder[];
    onRename: (id: string, name: string) => void;
    onCreate: (name: string, parentId?: string | null) => void;
    onDelete: (id: string) => void;
    onMove: (id: string, newParentId: string | null) => void;
}

const FolderActionMenu: React.FC<FolderActionMenuProps> = ({
    folder,
    folders,
    onRename,
    onCreate,
    onDelete,
    onMove
}) => {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
    const [newName, setNewName] = useState(folder.name);
    const [newSubfolderName, setNewSubfolderName] = useState('');
    const [targetFolderId, setTargetFolderId] = useState<string | null>(folder.parent?.documentId || null);
    const [error, setError] = useState<string | null>(null);
    const { user } = useAdminStore();
    const canManage = canManageFolders(user);

    const handleRename = () => {
        if (!newName.trim()) {
            setError('Tên thư mục không được để trống');
            return;
        }

        try {
            onRename(folder.documentId, newName);
            setIsRenameModalOpen(false);
            setError(null);
        } catch (err) {
            console.error('Error renaming folder:', err);
            setError((err as Error).message || 'Đã xảy ra lỗi khi đổi tên thư mục');
        }
    };

    const handleCreateSubfolder = () => {
        if (!newSubfolderName.trim()) {
            setError('Tên thư mục không được để trống');
            return;
        }

        try {
            onCreate(newSubfolderName, folder.documentId);
            setIsCreateModalOpen(false);
            setNewSubfolderName('');
            setError(null);
        } catch (err) {
            console.error('Error creating subfolder:', err);
            setError((err as Error).message || 'Đã xảy ra lỗi khi tạo thư mục con');
        }
    };

    const handleDelete = () => {
        if (window.confirm(`Bạn có chắc chắn muốn xóa thư mục "${folder.name}" không?`)) {
            try {
                onDelete(folder.documentId);
            } catch (err) {
                console.error('Error deleting folder:', err);
                alert((err as Error).message || 'Đã xảy ra lỗi khi xóa thư mục');
            }
        }
    };

    const handleMove = () => {
        try {
            onMove(folder.documentId, targetFolderId);
            setIsMoveModalOpen(false);
        } catch (err) {
            console.error('Error moving folder:', err);
            setError((err as Error).message || 'Đã xảy ra lỗi khi di chuyển thư mục');
        }
    };

    // Prevent moving folder to itself or its children
    const isValidTarget = (targetId: string) => {
        if (targetId === folder.documentId) return false;

        // Check if target is a child of current folder
        const isChild = (checkId: string): boolean => {
            const children = folder.children || [];
            if (children.some(child => child.documentId === checkId)) return true;

            // Recursively check children of children
            for (const child of children) {
                const childFolder = folders.find(f => f.documentId === child.documentId);
                if (childFolder && childFolder.children && childFolder.children.length > 0) {
                    if (isChild(childFolder.documentId)) return true;
                }
            }

            return false;
        };

        return !isChild(targetId);
    };

    return (
        <div onClick={(e) => e.stopPropagation()}>
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger>
                    <EllipsisHorizontalIcon className="h-5 w-5 text-gray-500 hover:text-gray-800" />
                </PopoverTrigger>
                <PopoverContent className="w-48">
                    <div className="py-1">
                        <button
                            className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                                setIsCreateModalOpen(true);
                                setIsPopoverOpen(false);
                            }}
                        >
                            <PlusIcon className="mr-2 h-4 w-4" />
                            Tạo thư mục con
                        </button>                        <button
                            className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                                setNewName(folder.name);
                                setIsRenameModalOpen(true);
                                setIsPopoverOpen(false);
                            }}
                        >
                            <PencilIcon className="mr-2 h-4 w-4" />
                            Đổi tên
                        </button>
                        {canManage && (
                            <button
                                className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() => {
                                    setTargetFolderId(folder.parent?.documentId || null);
                                    setIsMoveModalOpen(true);
                                    setIsPopoverOpen(false);
                                }}
                            >
                                <ArrowsRightLeftIcon className="mr-2 h-4 w-4" />
                                Di chuyển
                            </button>
                        )}
                        {canManage && (
                            <button
                                className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                onClick={() => {
                                    handleDelete();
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

            {/* Rename Modal */}
            <CenterModal
                isOpen={isRenameModalOpen}
                onClose={() => setIsRenameModalOpen(false)}
                title="Đổi tên thư mục"
                width="small"
            >
                <div className="p-6">
                    <Input
                        id="rename-folder"
                        name="rename-folder"
                        label="Tên thư mục"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        error={error || ''}
                        required
                    />
                    <div className="mt-6 flex justify-end gap-2">
                        <Button
                            variant="outline"
                            onClick={() => setIsRenameModalOpen(false)}
                        >
                            Hủy
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleRename}
                            disabled={!newName.trim()}
                        >
                            Lưu
                        </Button>
                    </div>
                </div>
            </CenterModal>

            {/* Create Subfolder Modal */}
            <CenterModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title={`Tạo thư mục con trong "${folder.name}"`}
                width="small"
            >
                <div className="p-6">
                    <Input
                        id="new-subfolder"
                        name="new-subfolder"
                        label="Tên thư mục con"
                        value={newSubfolderName}
                        onChange={(e) => setNewSubfolderName(e.target.value)}
                        error={error || ''}
                        required
                    />
                    <div className="mt-6 flex justify-end gap-2">
                        <Button
                            variant="outline"
                            onClick={() => setIsCreateModalOpen(false)}
                        >
                            Hủy
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleCreateSubfolder}
                            disabled={!newSubfolderName.trim()}
                        >
                            Tạo
                        </Button>
                    </div>
                </div>
            </CenterModal>

            {/* Move Folder Modal */}
            <CenterModal
                isOpen={isMoveModalOpen}
                onClose={() => setIsMoveModalOpen(false)}
                title={`Di chuyển thư mục "${folder.name}"`}
                width="small"
            >
                <div className="p-6">
                    <p className="mb-4 text-sm text-gray-600">
                        Chọn thư mục đích để di chuyển đến:
                    </p>

                    <div className="mb-4 max-h-64 overflow-y-auto rounded-md border p-3">
                        <div
                            className={`cursor-pointer rounded-md p-2 ${targetFolderId === null ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'}`}
                            onClick={() => setTargetFolderId(null)}
                        >
                            <div className="flex items-center">
                                <FolderIcon className="mr-2 h-4 w-4" />
                                <span>Root (Thư mục gốc)</span>
                            </div>
                        </div>

                        {folders
                            .filter(f => f.id !== folder.id && isValidTarget(f.documentId))
                            .map(f => (
                                <div
                                    key={f.id}
                                    className={`cursor-pointer rounded-md p-2 ${targetFolderId === f.documentId ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'}`}
                                    onClick={() => setTargetFolderId(f.documentId)}
                                >
                                    <div className="flex items-center">
                                        <FolderIcon className="mr-2 h-4 w-4" />
                                        <span>{f.name}</span>
                                    </div>
                                </div>
                            ))}
                    </div>

                    {error && (
                        <p className="mb-4 text-sm text-red-500">{error}</p>
                    )}

                    <div className="flex justify-end gap-2">
                        <Button
                            variant="outline"
                            onClick={() => setIsMoveModalOpen(false)}
                        >
                            Hủy
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleMove}
                            disabled={targetFolderId === folder.parent?.documentId}
                        >
                            Di chuyển
                        </Button>
                    </div>
                </div>
            </CenterModal>
        </div>
    );
};

export default FolderActionMenu;
