'use client';

import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import {
    FolderIcon,
    ChevronRightIcon,
    ChevronDownIcon
} from '@heroicons/react/24/outline';
import { MediaVirtualFolder } from '@/types/folder';

interface FolderModalBaseProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    error: string | null;
}

interface FolderFormModalProps extends FolderModalBaseProps {
    initialValue: string;
    onSubmit: (value: string) => Promise<void>;
    submitLabel: string;
    mode?: 'create' | 'rename';
}

interface FolderMoveModalProps extends FolderModalBaseProps {
    folders: MediaVirtualFolder[];
    currentFolderId: number;
    parentId: number | null;
    onMove: (targetFolderId: number | null) => Promise<void>;
    mode: 'move';
}

type FolderModalProps = FolderFormModalProps | FolderMoveModalProps;

const FolderModal: React.FC<FolderModalProps> = (props) => {
    const { isOpen, onClose, title, error } = props;

    // Render different modal content based on mode
    if (props.mode === 'move') {
        return (
            <CenterModal
                isOpen={isOpen}
                onClose={onClose}
                title={title}
                width="small"
            >
                <FolderMoveContent {...props} />
            </CenterModal>
        );
    } else {
        // For create and rename modes
        return (
            <CenterModal
                isOpen={isOpen}
                onClose={onClose}
                title={title}
                width="small"
            >
                <FolderFormContent
                    initialValue={(props as FolderFormModalProps).initialValue}
                    onSubmit={(props as FolderFormModalProps).onSubmit}
                    submitLabel={(props as FolderFormModalProps).submitLabel}
                    onClose={onClose}
                    error={error}
                />
            </CenterModal>
        );
    }
};

// Component for create/rename folder forms
const FolderFormContent: React.FC<{
    initialValue: string;
    onSubmit: (value: string) => Promise<void>;
    submitLabel: string;
    onClose: () => void;
    error: string | null;
}> = ({ initialValue, onSubmit, submitLabel, onClose, error }) => {
    const [value, setValue] = useState(initialValue);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setValue(initialValue);
    }, [initialValue]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!value.trim()) return;

        try {
            setLoading(true);
            await onSubmit(value.trim());
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-6">
            <Input
                id="folder-name"
                name="name"
                label="Folder Name"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                required
                error={error || ''}
            />
            <div className="flex justify-end gap-2 mt-6">
                <Button
                    variant="secondary"
                    onClick={onClose}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    isLoading={loading}
                    disabled={!value.trim() || loading}
                >
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
};

// Component for move folder tree view
const FolderMoveContent: React.FC<FolderMoveModalProps> = ({
    folders,
    currentFolderId,
    parentId,
    onMove,
    onClose,
    error
}) => {
    const [selectedFolderId, setSelectedFolderId] = useState<number | null>(parentId);
    const [expandedFolders, setExpandedFolders] = useState<Record<number, boolean>>({});
    const [loading, setLoading] = useState(false);

    // Initialize expanded folders
    useEffect(() => {
        if (parentId !== null) {
            // Expand the current parent folder
            setExpandedFolders(prev => ({
                ...prev,
                [parentId]: true
            }));

            // Also expand any ancestor folders
            let currentParentId = parentId;
            folders.forEach(folder => {
                if (folder.id === currentParentId && folder.parent) {
                    setExpandedFolders(prev => ({
                        ...prev,
                        [folder.parent!.id]: true
                    }));
                    currentParentId = folder.parent.id;
                }
            });
        }
    }, [parentId, folders]);

    // Toggle folder expansion
    const toggleFolder = (folderId: number) => {
        setExpandedFolders(prev => ({
            ...prev,
            [folderId]: !prev[folderId]
        }));
    };

    // Create a map of parent IDs to child folders for efficient rendering
    const getFoldersByParentId = () => {
        const folderMap: Record<string, MediaVirtualFolder[]> = {
            'null': [] // Root folders (no parent)
        };

        folders.forEach(folder => {
            const parentId = folder.parent?.id !== undefined ? String(folder.parent.id) : 'null';
            if (!folderMap[parentId]) {
                folderMap[parentId] = [];
            }
            folderMap[parentId].push(folder);
        });

        return folderMap;
    };

    // Check if the folder is the current folder or a descendant of the current folder
    const isDisabled = (folder: MediaVirtualFolder): boolean => {
        if (folder.id === currentFolderId) return true;

        // Check if this folder is a descendant of the current folder
        let isDescendant = false;
        const folderMap = getFoldersByParentId();

        const checkChildren = (parentId: number) => {
            const children = folderMap[String(parentId)] || [];
            for (const child of children) {
                if (child.id === folder.id) {
                    isDescendant = true;
                    return;
                }
                checkChildren(child.id);
            }
        };

        checkChildren(currentFolderId);
        return isDescendant;
    };

    // Recursive component to render folder tree
    const RenderFolder = ({
        folder,
        level
    }: {
        folder: MediaVirtualFolder;
        level: number
    }) => {
        const isExpanded = expandedFolders[folder.id] || false;
        const isSelected = selectedFolderId === folder.id;
        const disabled = isDisabled(folder);
        const folderMap = getFoldersByParentId();
        const childFolders = folderMap[String(folder.id)] || [];
        const hasChildren = childFolders.length > 0;

        return (
            <div className="folder-tree-item">
                <div
                    className={`
            flex items-center py-1 px-2 rounded-md
            ${isSelected ? 'bg-blue-100' : 'hover:bg-gray-100'} 
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
                    style={{ paddingLeft: `${level * 12 + 8}px` }}
                    onClick={() => !disabled && setSelectedFolderId(folder.id)}
                >
                    <span
                        className="w-5 flex justify-center"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (hasChildren) {
                                toggleFolder(folder.id)
                            }
                        }}
                    >
                        {hasChildren && (
                            isExpanded
                                ? <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                                : <ChevronRightIcon className="h-4 w-4 text-gray-500" />
                        )}
                    </span>

                    <div className="flex items-center flex-grow">
                        <FolderIcon className="h-5 w-5 text-yellow-500 mr-2" />
                        <span className="text-sm truncate">{folder.name}</span>
                    </div>
                </div>

                {isExpanded && childFolders.length > 0 && (
                    <div className="folder-children">
                        {childFolders.map(childFolder => (
                            <RenderFolder
                                key={childFolder.id}
                                folder={childFolder}
                                level={level + 1}
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    };

    // Render the root folders (folders with no parent)
    const renderRootFolders = () => {
        const folderMap = getFoldersByParentId();
        const rootFolders = folderMap['null'] || [];

        return rootFolders.map(folder => (
            <RenderFolder key={folder.id} folder={folder} level={0} />
        ));
    };

    const handleMove = async () => {
        try {
            setLoading(true);
            await onMove(selectedFolderId);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6">
            <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Select a destination folder:</p>

                <div className="border rounded-md p-2 max-h-60 overflow-y-auto mb-4">
                    <div
                        className={`
              flex items-center py-1 px-2 rounded-md mb-1
              ${selectedFolderId === null ? 'bg-blue-100' : 'hover:bg-gray-100'} 
              cursor-pointer
            `}
                        onClick={() => setSelectedFolderId(null)}
                    >
                        <FolderIcon className="h-5 w-5 text-gray-500 mr-2" />
                        <span className="text-sm">Root</span>
                    </div>

                    {renderRootFolders()}
                </div>

                {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
            </div>

            <div className="flex justify-end gap-2">
                <Button
                    variant="secondary"
                    onClick={onClose}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleMove}
                    isLoading={loading}
                    disabled={loading || selectedFolderId === parentId}
                >
                    Move
                </Button>
            </div>
        </div>
    );
};

export default FolderModal;
