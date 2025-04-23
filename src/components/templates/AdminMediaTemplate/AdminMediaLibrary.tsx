'use client';

import React, { useState, useEffect } from 'react';
import { FolderPlusIcon } from '@heroicons/react/24/outline';
import FolderTree from './FolderTree';
import MediaUploader from './MediaUploader';
import Button from '@/components/atoms/Button';
import { getVirtualFolders, createVirtualFolder, getFilesFromVirtualFolder } from '@/actions/virtualFolderActions';
import { MediaVirtualFolder } from '@/types/folder';
import { MediaFile } from '@/types/media';
import FolderModal from './FolderModal';

interface AdminMediaLibraryProps {
    // Add any required props here
}

const AdminMediaLibrary: React.FC<AdminMediaLibraryProps> = () => {
    const [folders, setFolders] = useState<MediaVirtualFolder[]>([]);
    const [selectedFolderId, setSelectedFolderId] = useState<number | null>(null);
    const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [pagination, setPagination] = useState({
        page: 1,
        pageSize: 20,
        pageCount: 1,
        total: 0
    });
    const [search, setSearch] = useState('');

    // Refresh function for all components
    const refreshData = () => {
        setRefreshKey(prev => prev + 1);
    };

    // Load folders
    useEffect(() => {
        const loadFolders = async () => {
            try {
                const response = await getVirtualFolders();
                console.log('Loaded folders:', response);
                setFolders(response.data);
            } catch (err) {
                console.error('Error loading folders:', err);
                setError('Failed to load folders');
            }
        };

        loadFolders();
    }, [refreshKey]);

    // Load files for selected folder
    useEffect(() => {
        const loadFiles = async () => {
            try {
                setLoading(true);
                const response = await getFilesFromVirtualFolder(
                    selectedFolderId,
                    pagination.page,
                    pagination.pageSize,
                    search || undefined
                );
                console.log('Loaded files:', response);
                setMediaFiles(response.data);
                setPagination(response.meta.pagination);
            } catch (err) {
                console.error('Error loading files:', err);
                setError('Failed to load files');
            } finally {
                setLoading(false);
            }
        };

        loadFiles();
    }, [selectedFolderId, pagination.page, pagination.pageSize, search, refreshKey]);

    // Handle root folder creation
    const handleCreateRootFolder = async (name: string) => {
        try {
            setError(null);
            await createVirtualFolder(name);
            setIsCreateModalOpen(false);
            refreshData();
        } catch (err) {
            console.error('Error creating root folder:', err);
            setError(err instanceof Error ? err.message : 'Failed to create folder');
        }
    };

    // Handle folder selection
    const handleFolderSelect = (folderId: number | null) => {
        setSelectedFolderId(folderId);
        setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
    };

    // Handle search
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
    };

    // Handle page change
    const handlePageChange = (newPage: number) => {
        setPagination(prev => ({ ...prev, page: newPage }));
    };

    return (
        <div className="flex flex-col h-full">
            <div className="bg-white p-4 border-b">
                <h1 className="text-2xl font-bold text-gray-800">Media Library</h1>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar with folder tree */}
                <div className="w-64 border-r p-4 overflow-y-auto flex flex-col h-full">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-medium">Folders</h2>
                        <Button
                            size="small"
                            variant="secondary"
                            onClick={() => setIsCreateModalOpen(true)}
                        >
                            <FolderPlusIcon className="h-4 w-4 mr-1" />
                            New
                        </Button>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        <FolderTree
                            onFolderSelect={handleFolderSelect}
                            selectedFolderId={selectedFolderId}
                            refreshTrigger={refreshKey}
                        />
                    </div>

                    <div className="mt-4">
                        <MediaUploader
                            onUploadComplete={refreshData}
                            folders={folders}
                            selectedFolderId={selectedFolderId}
                        />
                    </div>
                </div>

                {/* Main content with files */}
                <div className="flex-1 p-4 overflow-y-auto">
                    {/* Search bar */}
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Search files..."
                            value={search}
                            onChange={handleSearch}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Files grid */}
                    <div className="mt-4">
                        <h3 className="font-medium mb-2">
                            {selectedFolderId === null ? 'All Files' : `Files in: ${folders.find(f => f.id === selectedFolderId)?.name || 'Unknown Folder'}`}
                        </h3>

                        {loading ? (
                            <div className="py-8 text-center text-gray-500">Loading files...</div>
                        ) : error ? (
                            <div className="py-8 text-center text-red-500">{error}</div>
                        ) : mediaFiles.length === 0 ? (
                            <div className="py-8 text-center text-gray-500">No files found</div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                {mediaFiles.map((file) => (
                                    <div key={file.id} className="border rounded-lg overflow-hidden">
                                        <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                                            {file.mime.startsWith('image/') ? (
                                                <img
                                                    src={file.url}
                                                    alt={file.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="text-center p-4">
                                                    <div className="text-4xl text-gray-400">{file.ext}</div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-2">
                                            <p className="text-sm truncate" title={file.name}>{file.name}</p>
                                            <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {!loading && mediaFiles.length > 0 && (
                            <div className="mt-6 flex justify-center">
                                <nav className="flex items-center gap-1">
                                    <Button
                                        size="small"
                                        variant="secondary"
                                        onClick={() => handlePageChange(pagination.page - 1)}
                                        disabled={pagination.page === 1}
                                    >
                                        Previous
                                    </Button>

                                    <span className="mx-2 text-sm">
                                        Page {pagination.page} of {pagination.pageCount}
                                    </span>

                                    <Button
                                        size="small"
                                        variant="secondary"
                                        onClick={() => handlePageChange(pagination.page + 1)}
                                        disabled={pagination.page === pagination.pageCount}
                                    >
                                        Next
                                    </Button>
                                </nav>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Create Root Folder Modal */}
            <FolderModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create Root Folder"
                initialValue=""
                onSubmit={handleCreateRootFolder}
                error={error}
                submitLabel="Create"
            />
        </div>
    );
};

export default AdminMediaLibrary;
