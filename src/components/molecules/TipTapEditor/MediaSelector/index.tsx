'use client';
import React, { useState, useEffect } from 'react';
import { Editor } from '@tiptap/react';
import { ImageIcon, X, Search, FolderIcon } from 'lucide-react';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import Modal from '@/components/atoms/Modal/CenterModal';
import { MediaFile } from '@/types/media';
import { formatFileSize } from '@/utils/mediaUtils';
import useMediaStore from '@/store/useMediaStore';

interface MediaSelectorProps {
    editor: Editor;
    isOpen: boolean;
    onClose: () => void;
    // Add new props for edit mode
    editMode?: boolean;
    initialMediaId?: number;
    initialFormat?: string;
}

const MediaSelector: React.FC<MediaSelectorProps> = ({
    editor,
    isOpen,
    onClose,
    editMode = false,
    initialMediaId,
    initialFormat = 'original'
}) => {
    // Use Media Store to manage state
    const {
        mediaFiles,
        folders,
        selectedFolderId,
        loading,
        pagination,
        loadFolders,
        loadFiles,
        setSelectedFolderId
    } = useMediaStore();

    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);
    const [imageSize, setImageSize] = useState<string>(initialFormat || 'original');
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    // Filter to only show images
    const imageFiles = mediaFiles.filter(file => file.mime.startsWith('image/'));

    // Load media files and folders when component opens
    useEffect(() => {
        if (isOpen) {
            loadFolders();
            loadFiles();
        }
    }, [isOpen, loadFolders, loadFiles]);

    // If in edit mode, preselect the file based on initialMediaId
    useEffect(() => {
        if (editMode && initialMediaId && isOpen && mediaFiles.length > 0) {
            const fileToEdit = mediaFiles.find(file => file.id === initialMediaId);
            if (fileToEdit) {
                setSelectedFile(fileToEdit);
                setImageSize(initialFormat || 'original');
            }
        }
    }, [editMode, initialMediaId, isOpen, mediaFiles, initialFormat]);

    // Handle folder change
    const handleFolderChange = (folderId: string | null) => {
        // Don't reset selection in edit mode
        if (editMode && initialMediaId) return;

        setSelectedFolderId(folderId);
        setCurrentPage(1);
        setSearchQuery('');
        setSelectedFile(null);
        setPreviewUrl(null);
    };

    // Handle search
    useEffect(() => {
        const searchMedia = async () => {
            await loadFiles();
        };

        const debounce = setTimeout(() => {
            if (isOpen) {
                searchMedia();
            }
        }, 500);

        return () => clearTimeout(debounce);
    }, [searchQuery, selectedFolderId, loadFiles, isOpen]);

    // Select media
    const handleSelectMedia = (file: MediaFile) => {
        setSelectedFile(file);
        if (!editMode) {
            setImageSize('original');
        }
        setPreviewUrl(file.url);
    };

    // Update preview URL when image size changes
    useEffect(() => {
        if (!selectedFile) return;

        const formats = selectedFile.formats || {};

        if (imageSize === 'original') {
            setPreviewUrl(selectedFile.url);
        } else {
            const selectedFormat = formats[imageSize as keyof typeof formats];
            if (selectedFormat) {
                setPreviewUrl(selectedFormat.url);
            }
        }
    }, [imageSize, selectedFile]);

    // Get size options based on selected file
    const getSizeOptions = () => {
        if (!selectedFile) return [];

        const options = [
            { value: 'original', label: `Gốc (${selectedFile.width}x${selectedFile.height})` },
        ];

        const formats = selectedFile.formats || {};

        if (formats.large) {
            options.push({
                value: 'large',
                label: `Lớn (${formats.large.width}x${formats.large.height})`
            });
        }

        if (formats.medium) {
            options.push({
                value: 'medium',
                label: `Trung bình (${formats.medium.width}x${formats.medium.height})`
            });
        }

        if (formats.small) {
            options.push({
                value: 'small',
                label: `Nhỏ (${formats.small.width}x${formats.small.height})`
            });
        }

        return options;
    };

    // Insert media into editor or update existing image
    const handleInsertMedia = () => {
        if (!selectedFile) return;

        const formats = selectedFile.formats || {};
        const mediaId = selectedFile.id;

        // Get the selected format URL based on size
        let mainSrc = selectedFile.url; // Default to original
        let mainWidth = selectedFile.width;
        let mainHeight = selectedFile.height;

        if (imageSize !== 'original') {
            const selectedFormat = formats[imageSize as keyof typeof formats];
            if (selectedFormat) {
                mainSrc = selectedFormat.url;
                mainWidth = selectedFormat.width;
                mainHeight = selectedFormat.height;
            }
        }

        if (editMode) {
            // In edit mode, find the selected image in the editor
            const selectedImg = editor.view.dom.querySelector('img.ProseMirror-selectednode, img[data-media-id="' + initialMediaId + '"]');

            if (selectedImg) {
                // Update only the src, size, and format attributes
                selectedImg.setAttribute('src', mainSrc);
                selectedImg.setAttribute('width', mainWidth?.toString() || '');
                selectedImg.setAttribute('height', mainHeight?.toString() || '');
                selectedImg.setAttribute('data-format', imageSize);

                // Preserve existing classes (for alignment) by not modifying them

                // Force editor to recognize the changes
                const content = editor.view.dom.innerHTML;
                editor.commands.setContent(content);
            } else {
                // Fallback to using standard update if image not found in DOM
                editor.chain().focus().updateAttributes('image', {
                    src: mainSrc,
                    width: mainWidth,
                    height: mainHeight,
                    'data-format': imageSize
                }).run();
            }
        } else {
            // Insert a new image (centered by default)
            const imgHtml = `
            <img 
                src="${mainSrc}" 
                alt="${selectedFile.alternativeText || selectedFile.name}" 
                title="${selectedFile.caption || selectedFile.name}"
                width="${mainWidth}"
                height="${mainHeight}"
                class="mx-auto my-2 rounded-md max-w-full"
                data-media-id="${mediaId}"
                data-format="${imageSize}"
            />`;

            editor.chain().focus().insertContent(imgHtml).run();
        }

        onClose();
    };

    // Get thumbnail for media
    const getMediaThumbnail = (file: MediaFile): string => {
        if (file.formats?.thumbnail) {
            return file.formats.thumbnail.url;
        }
        return file.url;
    };

    // Render folder navigation
    const renderFolders = () => {
        return (
            <div className="mb-4">
                <h3 className="text-sm font-medium mb-2 text-gray-700 flex items-center">
                    <FolderIcon size={16} className="mr-1" />
                    Thư mục
                </h3>
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant={selectedFolderId === null ? 'primary' : 'outline'}
                        size="small"
                        onClick={() => handleFolderChange(null)}
                    >
                        Thư mục gốc
                    </Button>

                    {folders.map(folder => (
                        <Button
                            key={folder.documentId}
                            variant={selectedFolderId === folder.documentId ? 'primary' : 'outline'}
                            size="small"
                            onClick={() => handleFolderChange(folder.documentId)}
                        >
                            {folder.name}
                        </Button>
                    ))}
                </div>
            </div>
        );
    };

    // Render media grid
    const renderMediaGrid = () => {
        if (loading) {
            return (
                <div className="flex items-center justify-center p-8">
                    <div className="animate-spin h-8 w-8 border-4 border-blue-500 rounded-full border-t-transparent"></div>
                </div>
            );
        }

        if (imageFiles.length === 0) {
            return (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <ImageIcon size={48} className="text-gray-300 mb-4" />
                    <p className="text-gray-500">Không có hình ảnh nào được tìm thấy</p>
                    <p className="text-sm text-gray-400 mt-2">Vui lòng tải lên hình ảnh hoặc chọn thư mục khác</p>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {imageFiles.map(file => (
                    <div
                        key={file.id}
                        className={`relative border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-all cursor-pointer ${selectedFile?.id === file.id
                            ? 'ring-2 ring-blue-500 shadow-md transform scale-[1.02]'
                            : 'hover:transform hover:scale-[1.01]'
                            }`}
                        onClick={() => handleSelectMedia(file)}
                    >
                        <div className="aspect-square flex items-center justify-center p-2 bg-gray-50">
                            <img
                                src={getMediaThumbnail(file)}
                                alt={file.name}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                        <div className="p-2 border-t border-gray-100">
                            <p className="text-xs font-medium truncate" title={file.name}>
                                {file.name}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                {file.width}x{file.height} • {formatFileSize(file.size)}
                            </p>
                        </div>

                        {/* Selection indicator */}
                        {selectedFile?.id === file.id && (
                            <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                        )}
                    </div>
                ))}

                {/* Pagination */}
                {pagination.pageCount > 1 && (
                    <div className="mt-6 flex justify-center">
                        <div className="flex space-x-1">
                            <Button
                                variant="outline"
                                size="small"
                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                            >
                                Trước
                            </Button>

                            <span className="flex items-center px-3 py-1 text-sm">
                                Trang {currentPage} / {pagination.pageCount}
                            </span>

                            <Button
                                variant="outline"
                                size="small"
                                onClick={() => setCurrentPage(Math.min(pagination.pageCount, currentPage + 1))}
                                disabled={currentPage === pagination.pageCount}
                            >
                                Sau
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={editMode ? "Chỉnh sửa hình ảnh" : "Chọn hình ảnh"}
            width="large"
        >
            <div className="flex flex-col h-full max-h-[80vh]">
                {/* Search and filter */}
                <div className="p-4 border-b">
                    <div className="relative flex-1 mb-4">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={18} className="text-gray-400" />
                        </div>
                        <Input
                            id="media-search"
                            name="media-search"
                            type="text"
                            placeholder="Tìm kiếm hình ảnh..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                        {searchQuery && (
                            <button
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                onClick={() => setSearchQuery('')}
                                title="Xóa tìm kiếm"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>

                    {/* Folder navigation */}
                    {renderFolders()}
                </div>

                {/* Main content area */}
                <div className="flex flex-col md:flex-row h-full">
                    {/* Media grid - Hide in edit mode when image is already selected */}
                    <div className={`flex-1 overflow-y-auto p-4 ${editMode && selectedFile ? 'hidden md:block md:w-1/2 lg:w-2/3' : 'md:w-2/3'}`}>
                        {renderMediaGrid()}
                    </div>

                    {/* Image details and preview */}
                    {selectedFile && (
                        <div className="md:w-1/3 p-4 border-t md:border-t-0 md:border-l bg-gray-50 flex flex-col h-full overflow-y-auto">
                            <h3 className="font-medium text-lg mb-3">Chi tiết hình ảnh</h3>

                            {/* Image info */}
                            <div className="mb-4">
                                <p className="font-medium text-sm truncate" title={selectedFile.name}>
                                    {selectedFile.name}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {selectedFile.width}x{selectedFile.height} • {formatFileSize(selectedFile.size)}
                                </p>
                            </div>

                            {/* Size options as Select */}
                            <div className="mb-4">
                                <Select
                                    id="image-size"
                                    name="image-size"
                                    label="Kích thước hình ảnh"
                                    options={getSizeOptions()}
                                    value={imageSize}
                                    onChange={(e) => setImageSize(e.target.value)}
                                />
                            </div>

                            {/* Image preview with selected size */}
                            <div className="flex-1 border rounded bg-white p-2 mb-4 flex items-center justify-center">
                                {previewUrl && (
                                    <img
                                        src={previewUrl}
                                        alt={selectedFile.name}
                                        className="max-w-full max-h-[200px] object-contain mx-auto"
                                    />
                                )}
                            </div>

                            {/* Insert button at the bottom of the sidebar */}
                            <Button
                                variant="primary"
                                onClick={handleInsertMedia}
                                className="w-full"
                            >
                                {editMode ? "Cập nhật hình ảnh" : "Chèn hình ảnh"}
                            </Button>
                        </div>
                    )}
                </div>

                {/* Action buttons */}
                <div className="p-4 border-t flex justify-between">
                    <Button
                        variant="outline"
                        onClick={onClose}
                    >
                        Hủy
                    </Button>

                    {!selectedFile && (
                        <div className="text-sm text-gray-500 italic">
                            Vui lòng chọn một hình ảnh để tiếp tục
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
};

export default MediaSelector;
