import { create } from 'zustand';
import { MediaVirtualFolder } from '@/types/folder';
import { MediaFile } from '@/types/media';
import {
  getVirtualFolders,
  getFilesFromVirtualFolder,
  createVirtualFolder,
  renameVirtualFolder,
  deleteVirtualFolder,
  moveVirtualFolder,
  addFileToVirtualFolder,
} from '@/actions/virtualFolderActions';
import { deleteMediaFile, updateMediaFile } from '@/actions/mediaActions';

interface MediaPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

interface MediaStoreState {
  // State
  folders: MediaVirtualFolder[];
  selectedFolderId: string | null; // Changed to string for documentId
  mediaFiles: MediaFile[];
  selectedMedia: MediaFile | null;
  selectedMediaIds: number[]; // New state for multi-select
  isSelectionMode: boolean; // Flag to indicate multi-select mode
  loading: boolean;
  error: string | null;
  search: string;
  debouncedSearch: string;
  pagination: MediaPagination;
  isUploaderOpen: boolean;
  isPreviewOpen: boolean;
  isMoveFileModalOpen: boolean;
  fileToMove: number | null;
  targetFolderId: string | null;
  refreshKey: number;
  isBulkDeleteModalOpen: boolean; // New state for bulk delete modal
  isBulkMoveModalOpen: boolean; // New state for bulk move modal

  // Actions
  setFolders: (folders: MediaVirtualFolder[]) => void;
  setSelectedFolderId: (id: string | null) => void;
  setMediaFiles: (files: MediaFile[]) => void;
  setSelectedMedia: (media: MediaFile | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearch: (search: string) => void;
  setDebouncedSearch: (search: string) => void;
  setPagination: (pagination: Partial<MediaPagination>) => void;
  setUploaderOpen: (open: boolean) => void;
  setPreviewOpen: (open: boolean) => void;
  setMoveFileModalOpen: (open: boolean) => void;
  setFileToMove: (id: number | null) => void;
  setTargetFolderId: (id: string | null) => void;
  refreshData: () => void;

  // Multi-select related actions
  setSelectionMode: (active: boolean) => void;
  toggleItemSelection: (id: number) => void;
  selectAllItems: () => void;
  clearSelection: () => void;
  setBulkDeleteModalOpen: (open: boolean) => void;
  setBulkMoveModalOpen: (open: boolean) => void;
  bulkDeleteFiles: () => Promise<void>;
  bulkMoveFiles: (folderId: string | null) => Promise<void>;

  // Thunk-like actions
  loadFolders: () => Promise<void>;
  loadFiles: () => Promise<void>;
  createFolder: (name: string, parentId?: string | null) => Promise<void>;
  renameFolder: (id: string, name: string) => Promise<void>;
  deleteFolder: (id: string) => Promise<void>;
  moveFolder: (id: string, newParentId: string | null) => Promise<void>;
  moveFile: (fileId: number, folderId: string | null) => Promise<void>;
  deleteFile: (id: number) => Promise<void>;
  updateFile: (
    id: number,
    fields: { name?: string; alternativeText?: string; caption?: string },
  ) => Promise<void>;
  handlePageChange: (page: number) => void;

  // Helper functions
  getFolderById: (documentId: string) => MediaVirtualFolder | undefined;
  getFolderIdByNumericId: (numericId: number) => string | null;
}

const useMediaStore = create<MediaStoreState>((set, get) => ({
  // Initial state
  folders: [],
  selectedFolderId: null,
  mediaFiles: [],
  selectedMedia: null,
  selectedMediaIds: [], // Initialize multi-select IDs as empty array
  isSelectionMode: false, // Initialize selection mode as inactive
  loading: false,
  error: null,
  search: '',
  debouncedSearch: '',
  pagination: {
    page: 1,
    pageSize: 20,
    pageCount: 1,
    total: 0,
  },
  isUploaderOpen: false,
  isPreviewOpen: false,
  isMoveFileModalOpen: false,
  fileToMove: null,
  targetFolderId: null,
  refreshKey: 0,
  isBulkDeleteModalOpen: false,
  isBulkMoveModalOpen: false,

  // Basic setters
  setFolders: folders => set({ folders }),
  setSelectedFolderId: id => set({ selectedFolderId: id }),
  setMediaFiles: files => set({ mediaFiles: files }),
  setSelectedMedia: media => set({ selectedMedia: media }),
  setLoading: loading => set({ loading }),
  setError: error => set({ error }),
  setSearch: search => set({ search }),
  setDebouncedSearch: search => set({ debouncedSearch: search }),
  setPagination: paginationUpdate =>
    set(state => ({
      pagination: { ...state.pagination, ...paginationUpdate },
    })),
  setUploaderOpen: open => set({ isUploaderOpen: open }),
  setPreviewOpen: open => set({ isPreviewOpen: open }),
  setMoveFileModalOpen: open => set({ isMoveFileModalOpen: open }),
  setFileToMove: id => set({ fileToMove: id }),
  setTargetFolderId: id => set({ targetFolderId: id }),
  refreshData: () => set(state => ({ refreshKey: state.refreshKey + 1 })),

  // Multi-select related actions
  setSelectionMode: active =>
    set({
      isSelectionMode: active,
      // When turning off selection mode, clear selections
      selectedMediaIds: active ? get().selectedMediaIds : [],
    }),

  toggleItemSelection: id => {
    const { selectedMediaIds } = get();

    if (selectedMediaIds.includes(id)) {
      // Deselect if already selected
      const newSelection = selectedMediaIds.filter(
        selectedId => selectedId !== id,
      );
      set({
        selectedMediaIds: newSelection,
        // If last item is deselected, exit selection mode
        isSelectionMode: newSelection.length > 0,
      });
    } else {
      // Select if not selected
      set({
        selectedMediaIds: [...selectedMediaIds, id],
        isSelectionMode: true,
      });
    }
  },

  selectAllItems: () => {
    const allIds = get().mediaFiles.map(file => file.id);
    set({
      selectedMediaIds: allIds,
      isSelectionMode: allIds.length > 0,
    });
  },

  clearSelection: () => {
    set({
      selectedMediaIds: [],
      isSelectionMode: false,
    });
  },

  setBulkDeleteModalOpen: open =>
    set({
      isBulkDeleteModalOpen: open,
    }),

  setBulkMoveModalOpen: open =>
    set({
      isBulkMoveModalOpen: open,
    }),

  bulkDeleteFiles: async () => {
    const { selectedMediaIds } = get();
    set({ loading: true, error: null });

    try {
      // Delete files one by one
      for (const fileId of selectedMediaIds) {
        await deleteMediaFile(fileId);
      }

      // Clear selection and reload files
      set({
        selectedMediaIds: [],
        isSelectionMode: false,
        isBulkDeleteModalOpen: false,
      });
      await get().loadFiles();
    } catch (error) {
      console.error('Error deleting multiple files:', error);
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Failed to delete multiple files',
      });
    } finally {
      set({ loading: false });
    }
  },

  bulkMoveFiles: async targetFolderId => {
    const { selectedMediaIds } = get();
    set({ loading: true, error: null });

    try {
      // Move files one by one
      for (const fileId of selectedMediaIds) {
        await addFileToVirtualFolder(fileId, targetFolderId);
      }

      // Clear selection and reload files
      set({
        selectedMediaIds: [],
        isSelectionMode: false,
        isBulkMoveModalOpen: false,
      });
      await get().loadFiles();
    } catch (error) {
      console.error('Error moving multiple files:', error);
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Failed to move multiple files',
      });
    } finally {
      set({ loading: false });
    }
  },

  // Helper functions
  getFolderById: documentId => {
    return get().folders.find(folder => folder.documentId === documentId);
  },

  getFolderIdByNumericId: numericId => {
    const folder = get().folders.find(folder => folder.id === numericId);
    return folder ? folder.documentId : null;
  },

  // Thunk-like actions
  loadFolders: async () => {
    try {
      set({ loading: true, error: null });
      const response = await getVirtualFolders();
      set({ folders: response.data, loading: false });
    } catch (err) {
      console.error('Error loading folders:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to load folders',
        loading: false,
      });
    }
  },

  loadFiles: async () => {
    const { selectedFolderId, pagination, debouncedSearch } = get();
    try {
      set({ loading: true, error: null });

      let folderId: string | null = null;
      if (selectedFolderId) {
        const selectedFolder = get().folders.find(
          f => f.documentId === selectedFolderId,
        );
        if (selectedFolder) {
          folderId = selectedFolder.documentId;
        }
      }

      const response = await getFilesFromVirtualFolder(
        folderId,
        pagination.page,
        pagination.pageSize,
        debouncedSearch || undefined,
      );

      set({
        mediaFiles: response.data,
        pagination: response.meta.pagination,
        loading: false,
      });
    } catch (err) {
      console.error('Error loading files:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to load files',
        loading: false,
      });
    }
  },

  createFolder: async (name, parentId) => {
    try {
      set({ loading: true });
      // Handle parentId conversion if needed
      await createVirtualFolder(name, parentId);
      get().loadFolders();
    } catch (error) {
      console.error('Error creating folder:', error);
      set({
        error:
          error instanceof Error ? error.message : 'Failed to create folder',
      });
    } finally {
      set({ loading: false });
    }
  },

  renameFolder: async (documentId, name) => {
    try {
      set({ error: null });
      // Find numeric id from documentId
      const folder = get().folders.find(f => f.documentId === documentId);
      if (!folder) {
        throw new Error(`Folder with documentId ${documentId} not found`);
      }

      await renameVirtualFolder(folder.documentId, name);
      get().loadFolders();
    } catch (err) {
      console.error('Error renaming folder:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to rename folder',
      });
    }
  },

  deleteFolder: async documentId => {
    try {
      set({ error: null });
      // Find numeric id from documentId
      const folder = get().folders.find(f => f.documentId === documentId);
      if (!folder) {
        throw new Error(`Folder with documentId ${documentId} not found`);
      }

      await deleteVirtualFolder(folder.documentId);

      // Reset selected folder if we just deleted it
      if (get().selectedFolderId === documentId) {
        set({ selectedFolderId: null });
      }

      get().loadFolders();
    } catch (err) {
      console.error('Error deleting folder:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to delete folder',
      });
    }
  },

  moveFolder: async (documentId, newParentDocumentId) => {
    try {
      set({ error: null });
      // Find numeric ids from documentIds
      const folder = get().folders.find(f => f.documentId === documentId);
      if (!folder) {
        throw new Error(`Folder with documentId ${documentId} not found`);
      }

      let newParentId: string | null = null;
      if (newParentDocumentId) {
        const newParentFolder = get().folders.find(
          f => f.documentId === newParentDocumentId,
        );
        if (newParentFolder) {
          newParentId = newParentFolder.documentId;
        } else {
          throw new Error(
            `Target parent folder with documentId ${newParentDocumentId} not found`,
          );
        }
      }

      await moveVirtualFolder(folder.documentId, newParentId);
      get().loadFolders();
    } catch (err) {
      console.error('Error moving folder:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to move folder',
      });
    }
  },

  moveFile: async (fileId, folderDocumentId) => {
    try {
      set({ error: null });

      let folderId: string | null = null;

      if (folderDocumentId) {
        const folder = get().folders.find(
          f => f.documentId === folderDocumentId,
        );
        if (folder) {
          folderId = folder.documentId;
        } else {
          throw new Error(
            `Target folder with documentId ${folderDocumentId} not found`,
          );
        }
      }

      await addFileToVirtualFolder(fileId, folderId);
      get().loadFiles();
      set({
        isMoveFileModalOpen: false,
        fileToMove: null,
        targetFolderId: null,
      });
    } catch (err) {
      console.error('Error moving file:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to move file',
      });
    }
  },

  deleteFile: async id => {
    try {
      set({ error: null });
      await deleteMediaFile(id);
      get().loadFiles();
      set({ selectedMedia: null, isPreviewOpen: false });
    } catch (err) {
      console.error('Error deleting file:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to delete file',
      });
    }
  },

  updateFile: async (id, fields) => {
    try {
      set({ error: null });
      await updateMediaFile(id, fields);
      get().loadFiles();
      // Update selected media if it's the one we just updated
      const { selectedMedia } = get();
      if (selectedMedia && selectedMedia.id === id) {
        set({
          selectedMedia: {
            ...selectedMedia,
            ...fields,
          },
        });
      }
    } catch (err) {
      console.error('Error updating file:', err);
      set({
        error: err instanceof Error ? err.message : 'Failed to update file',
      });
    }
  },

  handlePageChange: page => {
    set(state => ({
      pagination: { ...state.pagination, page },
    }));
    get().loadFiles();
  },
}));

export default useMediaStore;
