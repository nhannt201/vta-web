'use client';
import React, { useEffect, useState } from 'react';
import useMediaStore from '@/store/useMediaStore';
import MediaGrid from './MediaGrid';
import MediaList from './MediaList';
import MediaUploader from './MediaUploader';
import MediaFilterBar from './MediaFilterBar';
import MediaPreviewModal from './MediaPreviewModal';
import FolderTree from './FolderTree';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { Upload, Loader, FolderIcon, Check, X, Trash2, FolderOutput } from 'lucide-react';
import { MediaFile } from '@/types/media';
import MediaSelectionToolbar from './MediaSelectionToolbar';
import BulkDeleteModal from './BulkDeleteModal';
import BulkMoveModal from './BulkMoveModal';

type ViewType = 'grid' | 'list';

const LOCAL_STORAGE_VIEW_KEY = 'vietnameTickets_mediaViewType';

function MediaManagementTemplate() {
    // View type state - with localStorage persistence
    const [viewType, setViewType] = useState<ViewType>(() => {
        // Try to get saved preference from localStorage, default to 'grid'
        if (typeof window !== 'undefined') {
            const savedView = localStorage.getItem(LOCAL_STORAGE_VIEW_KEY);
            return (savedView === 'list' ? 'list' : 'grid') as ViewType;
        }
        return 'grid';
    });

    // Multi-select state
    const [selectedMediaIds, setSelectedMediaIds] = useState<number[]>([]);
    const [isSelectionMode, setIsSelectionMode] = useState(false);
    const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
    const [isBulkMoveModalOpen, setIsBulkMoveModalOpen] = useState(false);

    const {
        // State
        folders,
        selectedFolderId,
        mediaFiles,
        selectedMedia,
        loading,
        search,
        pagination,
        isUploaderOpen,
        isPreviewOpen,
        isMoveFileModalOpen,
        fileToMove,
        targetFolderId,

        // Actions
        setSelectedFolderId,
        setSelectedMedia,
        setSearch,
        setUploaderOpen,
        setPreviewOpen,
        setMoveFileModalOpen,
        setFileToMove,
        setTargetFolderId,

        // Thunk-like actions
        loadFolders,
        loadFiles,
        createFolder,
        renameFolder,
        deleteFolder,
        moveFolder,
        moveFile,
        deleteFile,
        updateFile,
        handlePageChange,

        // Helper functions
        getFolderById
    } = useMediaStore();

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            useMediaStore.getState().setDebouncedSearch(search);
            loadFiles();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, loadFiles]);

    // Load initial data
    useEffect(() => {
        loadFolders();
    }, [loadFolders]);

    // Load files when folder selection changes
    useEffect(() => {
        loadFiles();
    }, [selectedFolderId, loadFiles]);

    const handleMediaSelect = (media: MediaFile) => {
        setSelectedMedia(media);
        setPreviewOpen(true);
    };

    const handleMediaDelete = (id: number) => {
        // Direct delete without confirmation, since confirmation is now handled
        // in the MediaItemActionMenu component with ConfirmationModal
        deleteFile(id);
    };

    const handleMediaUpdate = (id: number, fields: { name?: string; alternativeText?: string; caption?: string }) => {
        updateFile(id, fields);
    };

    const handleSearchChange = (value: string) => {
        setSearch(value);
        useMediaStore.setState(state => ({
            pagination: { ...state.pagination, page: 1 }
        }));
    };

    const handleViewTypeChange = (type: 'grid' | 'list') => {
        setViewType(type);
        // Save preference to localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem(LOCAL_STORAGE_VIEW_KEY, type);
        }
    };

    const handleSelectFolder = (folderId: string | null) => {
        setSelectedFolderId(folderId);
        useMediaStore.setState(state => ({
            pagination: { ...state.pagination, page: 1 }
        }));
    };

    // Multi-select handlers
    const toggleItemSelection = (id: number) => {
        if (selectedMediaIds.includes(id)) {
            // Remove id if already selected
            const newSelection = selectedMediaIds.filter(selectedId => selectedId !== id);
            setSelectedMediaIds(newSelection);

            // Exit selection mode if all items are deselected
            if (newSelection.length === 0) {
                setIsSelectionMode(false);
            }
        } else {
            // Add id if not selected
            setSelectedMediaIds([...selectedMediaIds, id]);
            setIsSelectionMode(true);
        }
    };

    const handleSelectAll = () => {
        const allIds = mediaFiles.map(file => file.id);
        setSelectedMediaIds(allIds);
        setIsSelectionMode(true);
    };

    const handleClearSelection = () => {
        setSelectedMediaIds([]);
        setIsSelectionMode(false);
    };

    const handleBulkDeleteConfirm = async () => {
        try {
            // Delete files one by one
            for (const id of selectedMediaIds) {
                await deleteFile(id);
            }

            // Reset selection state
            setSelectedMediaIds([]);
            setIsSelectionMode(false);
            setIsBulkDeleteModalOpen(false);
        } catch (error) {
            console.error('Error deleting multiple files:', error);
        }
    };

    const handleBulkMoveConfirm = async (targetFolderId: string | null) => {
        try {
            // Move files one by one
            for (const id of selectedMediaIds) {
                await moveFile(id, targetFolderId);
            }

            // Reset selection state
            setSelectedMediaIds([]);
            setIsSelectionMode(false);
            setIsBulkMoveModalOpen(false);
        } catch (error) {
            console.error('Error moving multiple files:', error);
        }
    };

    const handleMoveFile = (fileId: number) => {
        setFileToMove(fileId);
        setMoveFileModalOpen(true);
    };

    const handleMoveFileSubmit = () => {
        if (fileToMove !== null) {
            moveFile(fileToMove, targetFolderId);
        }
    };

    const handleUploadComplete = () => {
        loadFiles();
        setUploaderOpen(false);
    };

    const actionButtons = [
        {
            label: 'Tải lên',
            icon: <Upload className="w-4 h-4" />,
            onClick: () => setUploaderOpen(true),
            variant: 'primary' as const
        }
    ];

    // Get current folder name
    const currentFolderName = selectedFolderId
        ? getFolderById(selectedFolderId)?.name || ''
        : '';

    return (
        <div className="container mx-auto px-4 py-6">
            <div className="mb-8">
                <AdminPageHeader
                    title="Quản lý Media"
                    actionButtons={actionButtons}
                />
            </div>

            <div className="flex flex-col md:flex-row gap-6">
                {/* Sidebar với cây thư mục */}
                <div className="w-full md:w-1/4">
                    {loading && folders.length === 0 ? (
                        <div className="flex justify-center py-20 bg-white rounded-lg border border-gray-100">
                            <Loader className="w-6 h-6 text-blue-600 animate-spin" />
                        </div>
                    ) : (
                        <FolderTree
                            folders={folders}
                            selectedFolderId={selectedFolderId}
                            onSelectFolder={handleSelectFolder}
                            onCreateFolder={createFolder}
                            onRenameFolder={renameFolder}
                            onDeleteFolder={deleteFolder}
                            onMoveFolder={moveFolder}
                        />
                    )}
                </div>

                {/* Khu vực hiển thị media */}                <div className="w-full md:w-3/4 bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                    <MediaFilterBar
                        search={search}
                        onSearchChange={handleSearchChange}
                        viewType={viewType}
                        onViewTypeChange={handleViewTypeChange}
                        isSelectionMode={isSelectionMode}
                        onToggleSelectionMode={() => setIsSelectionMode(!isSelectionMode)}
                        onSelectAll={handleSelectAll}
                        selectedCount={selectedMediaIds.length}
                    />

                    {/* Hiển thị đường dẫn hiện tại */}
                    <div className="flex items-center text-sm text-gray-600 mb-4 bg-gray-50 p-2 rounded">
                        <FolderIcon size={16} className="mr-2" />
                        <span className="font-medium">
                            {selectedFolderId === null
                                ? 'Tất cả file (không thuộc thư mục nào)'
                                : `Thư mục: ${currentFolderName}`}
                        </span>
                    </div>

                    {/* Media content area with improved loading and empty states */}
                    <div className="min-h-[400px] relative">
                        {/* Loading overlay */}
                        {loading && (
                            <div className="absolute inset-0 bg-white flex flex-col items-center justify-center z-10">
                                <Loader className="w-10 h-10 text-blue-600 animate-spin" />
                                <p className="mt-4 text-sm text-gray-500">Đang tải dữ liệu...</p>
                            </div>
                        )}

                        {/* Empty state - only shown when not loading */}
                        {!loading && mediaFiles.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-16 text-center">
                                <div className="w-24 h-24 mb-4 rounded-full bg-gray-50 flex items-center justify-center">
                                    <FolderIcon className="h-12 w-12 text-gray-300" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-600 mb-2">
                                    {selectedFolderId === null
                                        ? 'Chưa có file nào chưa được phân loại'
                                        : 'Chưa có file nào trong thư mục này'}
                                </h3>
                                <p className="text-gray-500 mb-6 max-w-md">
                                    {selectedFolderId === null
                                        ? 'Hãy tải lên file mới hoặc chọn một thư mục khác'
                                        : 'Hãy tải lên file hoặc di chuyển file vào thư mục này'}
                                </p>
                                <Button
                                    variant="primary"
                                    size="md"
                                    onClick={() => setUploaderOpen(true)}
                                >
                                    <Upload className="w-4 h-4 mr-2" />
                                    Tải lên file
                                </Button>
                            </div>
                        )}

                        {/* Media content - only shown when not loading and there are files */}
                        {!loading && mediaFiles.length > 0 && (
                            <>
                                {viewType === 'grid' ? (
                                    <MediaGrid
                                        media={mediaFiles}
                                        onSelect={handleMediaSelect}
                                        onDelete={handleMediaDelete}
                                        onRename={(id, name) => handleMediaUpdate(id, { name })}
                                        onMove={handleMoveFile}
                                        pagination={pagination}
                                        onPageChange={handlePageChange}
                                        currentPage={pagination.page}
                                        // Selection related props
                                        selectionMode={isSelectionMode}
                                        selectedIds={selectedMediaIds}
                                        onToggleSelect={toggleItemSelection}
                                    />
                                ) : (
                                    <div>
                                        <MediaList
                                            media={mediaFiles}
                                            onSelect={handleMediaSelect}
                                            onDelete={handleMediaDelete}
                                            onRename={(id, name) => handleMediaUpdate(id, { name })}
                                            onMove={handleMoveFile}
                                            // Selection related props
                                            selectionMode={isSelectionMode}
                                            selectedIds={selectedMediaIds}
                                            onToggleSelect={toggleItemSelection}
                                        />

                                        {/* Pagination - shown below list view */}
                                        {pagination && pagination.pageCount > 1 && (
                                            <div className="mt-6 flex justify-center">
                                                <div className="flex space-x-1">
                                                    <Button
                                                        variant="outline"
                                                        size="small"
                                                        onClick={() => handlePageChange(Math.max(1, pagination.page - 1))}
                                                        disabled={pagination.page === 1}
                                                    >
                                                        Trước
                                                    </Button>

                                                    <span className="flex items-center px-3 py-1 text-sm">
                                                        Trang {pagination.page} / {pagination.pageCount}
                                                    </span>

                                                    <Button
                                                        variant="outline"
                                                        size="small"
                                                        onClick={() => handlePageChange(Math.min(pagination.pageCount, pagination.page + 1))}
                                                        disabled={pagination.page === pagination.pageCount}
                                                    >
                                                        Sau
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Media Uploader Modal */}
            <CenterModal
                isOpen={isUploaderOpen}
                onClose={() => setUploaderOpen(false)}
                title="Tải lên Media"
                width="large"
            >
                <MediaUploader
                    onClose={() => setUploaderOpen(false)}
                    onUploadComplete={handleUploadComplete}
                    currentFolderId={selectedFolderId}
                    folders={folders}
                    selectedFolderId={selectedFolderId}
                />
            </CenterModal>

            {/* Media Preview Modal */}
            {isPreviewOpen && selectedMedia && (
                <MediaPreviewModal
                    media={selectedMedia}
                    onClose={() => setPreviewOpen(false)}
                    onDelete={() => handleMediaDelete(selectedMedia.id)}
                    onUpdate={(fields) => handleMediaUpdate(selectedMedia.id, fields)}
                    onMove={() => {
                        setFileToMove(selectedMedia.id);
                        setMoveFileModalOpen(true);
                    }}
                />
            )}

            {/* Di chuyển file Modal */}
            <CenterModal
                isOpen={isMoveFileModalOpen}
                onClose={() => setMoveFileModalOpen(false)}
                title="Di chuyển file vào thư mục"
                width="medium"
            >
                <div className="p-6">
                    <p className="text-sm text-gray-600 mb-4">
                        Chọn thư mục đích để di chuyển file đến:
                    </p>

                    <div className="border rounded-md p-3 mb-4 max-h-64 overflow-y-auto">
                        <div
                            className={`p-2 ${targetFolderId === null ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'} rounded-md mb-2 cursor-pointer`}
                            onClick={() => setTargetFolderId(null)}
                        >
                            <div className="flex items-center">
                                <FolderIcon size={16} className="mr-2" />
                                <span>Root (Không thuộc thư mục nào)</span>
                            </div>
                        </div>

                        {folders.map(folder => (
                            <div
                                key={folder.documentId}
                                className={`p-2 ${targetFolderId === folder.documentId ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'} rounded-md mb-2 cursor-pointer`}
                                onClick={() => setTargetFolderId(folder.documentId)}
                            >
                                <div className="flex items-center">
                                    <FolderIcon size={16} className="mr-2" />
                                    <span>{folder.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end space-x-2 mt-6">
                        <Button
                            variant="outline"
                            onClick={() => setMoveFileModalOpen(false)}
                        >
                            Hủy
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleMoveFileSubmit}
                        >
                            Di chuyển
                        </Button>
                    </div>
                </div>
            </CenterModal>

            {/* Bulk Action Modals for multi-select operations */}
            {isBulkMoveModalOpen && (
                <BulkMoveModal
                    isOpen={isBulkMoveModalOpen}
                    onClose={() => setIsBulkMoveModalOpen(false)}
                    onConfirm={handleBulkMoveConfirm}
                    folders={folders}
                    selectedCount={selectedMediaIds.length}
                />
            )}

            {isBulkDeleteModalOpen && (
                <BulkDeleteModal
                    isOpen={isBulkDeleteModalOpen}
                    onClose={() => setIsBulkDeleteModalOpen(false)}
                    onConfirm={handleBulkDeleteConfirm}
                    selectedCount={selectedMediaIds.length}
                />
            )}

            {/* Selection Toolbar - Shows when items are selected */}
            {isSelectionMode && selectedMediaIds.length > 0 && (
                <MediaSelectionToolbar
                    selectedCount={selectedMediaIds.length}
                    onDelete={() => setIsBulkDeleteModalOpen(true)}
                    onMove={() => setIsBulkMoveModalOpen(true)}
                    onSelectAll={handleSelectAll}
                    onClearSelection={handleClearSelection}
                />
            )}
        </div>
    );
}

export default MediaManagementTemplate;
