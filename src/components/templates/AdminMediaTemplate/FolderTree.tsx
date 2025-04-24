'use client';

import React, { useState, useEffect } from 'react';
import { ChevronRightIcon, ChevronDownIcon, FolderIcon, PlusIcon } from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';
import { MediaVirtualFolder } from '@/types/folder';
import FolderActionMenu from './FolderActionMenu';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';

interface FolderTreeProps {
    folders: MediaVirtualFolder[];
    selectedFolderId: string | null;
    onSelectFolder: (folderId: string | null) => void;
    onCreateFolder: (name: string, parentId?: string | null) => void;
    onRenameFolder: (id: string, name: string) => void;
    onDeleteFolder: (id: string) => void;
    onMoveFolder: (id: string, newParentId: string | null) => void;
}

const FolderTree: React.FC<FolderTreeProps> = ({
    folders,
    selectedFolderId,
    onSelectFolder,
    onCreateFolder,
    onRenameFolder,
    onDeleteFolder,
    onMoveFolder
}) => {
    const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({});
    const [isCreateRootModalOpen, setIsCreateRootModalOpen] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');
    const [error, setError] = useState<string | null>(null);

    // Initialize expanded state for folders with the selected folder's ancestors
    useEffect(() => {
        if (selectedFolderId) {
            let currentFolder = folders.find(f => f.documentId === selectedFolderId);
            const newExpandedState = { ...expandedFolders };

            while (currentFolder?.parent) {
                const parentId = currentFolder.parent.id;
                newExpandedState[parentId] = true;
                currentFolder = folders.find(f => f.id === parentId);
            }

            setExpandedFolders(newExpandedState);
        }
    }, [selectedFolderId, folders, expandedFolders]);

    const toggleFolder = (folderId: number, event: React.MouseEvent) => {
        event.stopPropagation();
        setExpandedFolders(prev => ({
            ...prev,
            [folderId]: !prev[folderId]
        }));
    };

    const handleCreateRootFolder = () => {
        if (!newFolderName.trim()) {
            setError('Tên thư mục không được để trống');
            return;
        }

        try {
            onCreateFolder(newFolderName);
            setIsCreateRootModalOpen(false);
            setNewFolderName('');
            setError(null);
        } catch (err) {
            console.error('Error creating root folder:', err);
            setError((err as Error).message || 'Đã xảy ra lỗi khi tạo thư mục');
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
            <h2 className="font-semibold text-gray-800 mb-4">Thư mục</h2>
            <div className="overflow-y-auto max-h-[calc(100vh-220px)]">
                <>
                    {/* Root level item - all files */}
                    <div
                        className={`flex items-center p-2 rounded-md cursor-pointer mb-1 
                        ${selectedFolderId === null ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'}`}
                        onClick={() => onSelectFolder(null)}
                    >
                        <FolderIcon className="h-5 w-5 text-gray-500 mr-2" />
                        <span className="text-sm font-medium">Tất cả file</span>
                    </div>

                    {/* Root folders */}
                    {folders.filter(folder => !folder.parent).map(folder => (
                        <FolderItem
                            key={folder.id}
                            folder={folder}
                            level={0}
                            folders={folders}
                            selectedFolderId={selectedFolderId}
                            expandedFolders={expandedFolders}
                            toggleFolder={toggleFolder}
                            onSelectFolder={onSelectFolder}
                            onCreateFolder={onCreateFolder}
                            onRenameFolder={onRenameFolder}
                            onDeleteFolder={onDeleteFolder}
                            onMoveFolder={onMoveFolder}
                        />
                    ))}

                    {/* Create root folder button */}
                    <Button
                        size="sm"
                        variant="secondary"
                        className="w-full mt-2"
                        onClick={() => setIsCreateRootModalOpen(true)}
                    >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Thêm thư mục gốc
                    </Button>
                </>
            </div>

            {/* Create Root Folder Modal */}
            <CenterModal
                isOpen={isCreateRootModalOpen}
                onClose={() => setIsCreateRootModalOpen(false)}
                title="Tạo thư mục gốc"
                width="small"
            >
                <div className="p-6">
                    <Input
                        id="new-root-folder"
                        name="new-root-folder"
                        label="Tên thư mục"
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        error={error || ''}
                        required
                    />
                    <div className="mt-6 flex justify-end gap-2">
                        <Button
                            variant="outline"
                            onClick={() => setIsCreateRootModalOpen(false)}
                        >
                            Hủy
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleCreateRootFolder}
                            disabled={!newFolderName.trim()}
                        >
                            Tạo
                        </Button>
                    </div>
                </div>
            </CenterModal>
        </div>
    );
};

interface FolderItemProps {
    folder: MediaVirtualFolder;
    level: number;
    folders: MediaVirtualFolder[];
    selectedFolderId: string | null;
    expandedFolders: Record<number, boolean>;
    toggleFolder: (folderId: number, event: React.MouseEvent) => void;
    onSelectFolder: (folderId: string | null) => void;
    onCreateFolder: (name: string, parentId?: string | null) => void;
    onRenameFolder: (id: string, name: string) => void;
    onDeleteFolder: (id: string) => void;
    onMoveFolder: (id: string, newParentId: string | null) => void;
}

const FolderItem: React.FC<FolderItemProps> = ({
    folder,
    level,
    folders,
    selectedFolderId,
    expandedFolders,
    toggleFolder,
    onSelectFolder,
    onCreateFolder,
    onRenameFolder,
    onDeleteFolder,
    onMoveFolder
}) => {
    const isExpanded = expandedFolders[folder.id] || false;
    const isSelected = selectedFolderId === folder.documentId;

    // Get child folders
    const childFolders = folders.filter(f =>
        f.parent && f.parent.id === folder.id
    );

    const hasChildren = childFolders.length > 0;

    return (
        <div>
            <div
                className={`flex items-center p-2 rounded-md cursor-pointer 
                ${isSelected ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'}`}
                style={{ paddingLeft: `${(level * 12) + 8}px` }}
                onClick={() => onSelectFolder(folder.documentId)}
            >
                <div className="mr-1 w-5 flex justify-center" onClick={(e) => hasChildren && toggleFolder(folder.id, e)}>
                    {hasChildren && (
                        isExpanded
                            ? <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                            : <ChevronRightIcon className="h-4 w-4 text-gray-500" />
                    )}
                </div>
                <FolderIcon className="h-5 w-5 text-yellow-500 mr-2" />
                <span className="text-sm font-medium flex-grow">{folder.name}</span>

                <FolderActionMenu
                    folder={folder}
                    folders={folders}
                    onRename={onRenameFolder}
                    onCreate={onCreateFolder}
                    onDelete={onDeleteFolder}
                    onMove={onMoveFolder}
                />
            </div>

            {isExpanded && hasChildren && (
                <div>
                    {childFolders.map(childFolder => (
                        <FolderItem
                            key={childFolder.id}
                            folder={childFolder}
                            level={level + 1}
                            folders={folders}
                            selectedFolderId={selectedFolderId}
                            expandedFolders={expandedFolders}
                            toggleFolder={toggleFolder}
                            onSelectFolder={onSelectFolder}
                            onCreateFolder={onCreateFolder}
                            onRenameFolder={onRenameFolder}
                            onDeleteFolder={onDeleteFolder}
                            onMoveFolder={onMoveFolder}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default FolderTree;
