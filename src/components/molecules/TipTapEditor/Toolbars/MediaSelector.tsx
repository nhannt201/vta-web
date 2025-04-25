'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { MagnifyingGlassIcon, VideoCameraIcon, FolderIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';
import { getFilteredMediaFiles } from '@/actions/mediaActions';
import { getVirtualFolders, getFilesFromVirtualFolder } from '@/actions/virtualFolderActions';
import { MediaFile } from '@/types/media';
import Select from '@/components/atoms/Select';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import MediaUploader from '@/components/templates/AdminMediaTemplate/MediaUploader';
import { MediaVirtualFolder } from '@/types/folder';

interface MediaSelectorProps {
    onSelect: (url: string, metadata?: MediaFile) => void;
    onClose: () => void;
    mediaType?: 'image' | 'video' | 'all';
    isOpen?: boolean;
    editMode?: boolean;
    initialMediaId?: number;
    initialFormat?: string;
    initialCaption?: string;
    initialAltText?: string;
    initialAlignment?: string;
    autoSelectThumbnail?: boolean;
}

const MediaSelector: React.FC<MediaSelectorProps> = ({
    onSelect,
    onClose,
    mediaType = 'image',
    editMode = false,
    initialMediaId,
    initialFormat = 'original',
    initialCaption = '',
    initialAltText = '',
    initialAlignment = 'center',
    autoSelectThumbnail = false
}) => {
    const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [folders, setFolders] = useState<Array<{ value: string, label: string }>>([]);
    const [selectedFolder, setSelectedFolder] = useState<string>('');
    const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);
    const [selectedFormat, setSelectedFormat] = useState<string>(initialFormat || 'original');
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [showUploader, setShowUploader] = useState(false);
    const [virtualFolders, setVirtualFolders] = useState<MediaVirtualFolder[]>([]);

    // Add these new state variables
    const [caption, setCaption] = useState<string>(initialCaption);
    const [altText, setAltText] = useState<string>(initialAltText);
    const [alignment, setAlignment] = useState<string>(initialAlignment);

    // For videos, we'll add standard size options
    const videoSizeOptions = [
        { value: '640x360', label: '360p (640x360)' },
        { value: '854x480', label: '480p (854x480)' },
        { value: '1280x720', label: 'HD 720p (1280x720)' },
        { value: '1920x1080', label: 'Full HD 1080p (1920x1080)' },
    ];

    // Media type label for display
    const mediaTypeLabel = mediaType === 'image' ? 'hình ảnh' :
        mediaType === 'video' ? 'video' : 'tệp phương tiện';

    // Load virtual folders
    useEffect(() => {
        const loadFolders = async () => {
            try {
                const response = await getVirtualFolders();
                setVirtualFolders(response.data);

                const folderOptions = [
                    { value: '', label: `Tất cả ${mediaTypeLabel}` },
                    ...response.data.map(folder => ({
                        value: folder.documentId,
                        label: folder.name
                    }))
                ];
                setFolders(folderOptions);
            } catch (error) {
                console.error('Error loading folders:', error);
                setFolders([{ value: '', label: `Tất cả ${mediaTypeLabel}` }]);
            }
        };

        loadFolders();
    }, [mediaTypeLabel]);

    // Load media files
    useEffect(() => {
        const loadMediaFiles = async () => {
            setLoading(true);
            try {
                let response;

                if (selectedFolder) {
                    // Get files from specific folder
                    response = await getFilesFromVirtualFolder(
                        selectedFolder,
                        currentPage,
                        12,
                        searchTerm || undefined
                    );

                    // Filter by media type if needed
                    if (mediaType !== 'all') {
                        response.data = response.data.filter(file =>
                            mediaType === 'image'
                                ? file.mime.startsWith('image/')
                                : file.mime.startsWith('video/')
                        );

                        // Recalculate pagination
                        response.meta.pagination.total = response.data.length;
                        response.meta.pagination.pageCount = Math.ceil(response.data.length / 12);
                    }
                } else {
                    // Get files based on media type
                    response = await getFilteredMediaFiles(mediaType, searchTerm || undefined, currentPage, 12);
                }

                setMediaFiles(response.data);
                setTotalPages(response.meta.pagination.pageCount);

                // If in edit mode and we have an initialMediaId, select that file
                if (editMode && initialMediaId) {
                    const fileToEdit = response.data.find(file => file.id === initialMediaId);
                    if (fileToEdit) {
                        setSelectedFile(fileToEdit);
                        setSelectedFormat(initialFormat || 'original');
                        // Use initial values from props if provided, otherwise use file metadata
                        setCaption(initialCaption || fileToEdit.caption || '');
                        setAltText(initialAltText || fileToEdit.alternativeText || '');
                        setAlignment(initialAlignment || 'center');
                        updatePreviewUrl(fileToEdit, initialFormat || 'original');
                    }
                }
            } catch (error) {
                console.error('Error loading media files:', error);
                setMediaFiles([]);
                setTotalPages(1);
            } finally {
                setLoading(false);
            }
        };

        loadMediaFiles();
    }, [currentPage, searchTerm, selectedFolder, mediaType, editMode, initialMediaId, initialFormat, initialCaption, initialAltText, initialAlignment]);

    // Function to update preview URL based on selected format
    const updatePreviewUrl = (file: MediaFile, format: string) => {
        if (!file) return;

        if (file.mime.startsWith('video/')) {
            // Videos don't have formats, just use the main URL
            setPreviewUrl(file.url);
            return;
        }

        const formats = file.formats || {};

        if (format === 'original') {
            setPreviewUrl(file.url);
        } else if (formats && format in formats) {
            // Use type safety with type assertion and optional chaining
            const selectedFormat = formats[format as keyof typeof formats];
            if (selectedFormat) {
                setPreviewUrl(selectedFormat.url);
            } else {
                // Fallback to original if format exists but is undefined
                setPreviewUrl(file.url);
            }
        } else {
            // Fallback to original if format not found
            setPreviewUrl(file.url);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setCurrentPage(1); // Reset to first page when searching
    };

    const handleSelectMedia = (mediaFile: MediaFile) => {
        setSelectedFile(mediaFile);
        setSelectedFormat('original'); // Reset to original format when selecting new media
        setCaption(mediaFile.caption || '');
        setAltText(mediaFile.alternativeText || '');
        updatePreviewUrl(mediaFile, 'original');

        // Auto-select thumbnail for images if requested
        if (autoSelectThumbnail && mediaFile.mime.startsWith('image/')) {
            autoConfirmWithThumbnail(mediaFile);
        }
    };

    // New function to auto-confirm with thumbnail 
    const autoConfirmWithThumbnail = (mediaFile: MediaFile) => {
        if (!mediaFile) return;

        // For images, prefer thumbnail format if available
        const formats = mediaFile.formats || {};
        let selectedUrl = mediaFile.url;
        let selectedWidth = mediaFile.width || 0;
        let selectedHeight = mediaFile.height || 0;

        // Use thumbnail format if available
        if (formats && formats.thumbnail) {
            selectedUrl = formats.thumbnail.url;
            selectedWidth = formats.thumbnail.width;
            selectedHeight = formats.thumbnail.height;
        }

        // Create metadata with thumbnail information
        const metadata = {
            ...mediaFile,
            url: selectedUrl,
            width: selectedWidth,
            height: selectedHeight,
            selectedFormat: 'thumbnail',
            id: mediaFile.id
        };

        onSelect(selectedUrl, metadata);
    };

    const handleFormatChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const format = e.target.value;
        setSelectedFormat(format);
        if (selectedFile) {
            updatePreviewUrl(selectedFile, format);
        }
    };

    const handleFolderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedFolder(e.target.value);
        setCurrentPage(1); // Reset to first page when changing folders
        setSelectedFile(null); // Clear selected file
        setPreviewUrl(null);
    };

    const handleUploaderComplete = () => {
        setShowUploader(false);
        // Refresh the media files
        setCurrentPage(1);
        setLoading(true);
        getFilteredMediaFiles(mediaType, searchTerm || undefined, 1, 12).then(response => {
            setMediaFiles(response.data);
            setTotalPages(response.meta.pagination.pageCount);
            setLoading(false);
        }).catch(error => {
            console.error('Error reloading media files:', error);
            setLoading(false);
        });
    };

    // Update the isVideo function to be more explicit and add logging
    const isVideo = (file: MediaFile) => {
        const isVideoFile = file.mime.startsWith('video/');
        return isVideoFile;
    };

    // Get size options based on selected file
    const getFormatOptions = () => {
        if (!selectedFile) return [];

        // For videos, no format options
        if (isVideo(selectedFile)) {
            return [{ value: 'original', label: 'Gốc' }];
        }

        // For images, show original and available formats (excluding thumbnail)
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

    // Get video size options, including original size if available
    const getVideoSizeOptions = () => {
        if (!selectedFile) return videoSizeOptions;

        // If the video has dimensions, add "Original" as first option
        if (selectedFile.width && selectedFile.height) {
            return [
                { value: `${selectedFile.width}x${selectedFile.height}`, label: `Original (${selectedFile.width}x${selectedFile.height})` },
                ...videoSizeOptions
            ];
        }

        return videoSizeOptions;
    };

    // Update the handleConfirmSelection function to properly declare height variable
    const handleConfirmSelection = () => {
        if (!selectedFile) return;

        console.log("Confirming selection:", {
            type: isVideo(selectedFile) ? 'video' : 'image',
            mediaType,
            file: selectedFile
        });

        // For videos
        if (isVideo(selectedFile)) {
            let width = 640;
            let height = 360;

            // Parse selected format for videos (format contains widthxheight)
            if (selectedFormat && selectedFormat.includes('x')) {
                const [w, h] = selectedFormat.split('x').map(Number);
                if (!isNaN(w) && !isNaN(h)) {
                    width = w;
                    height = h;
                }
            }            // Create metadata with all necessary information
            const metadata = {
                ...selectedFile, width,
                height,
                caption,
                alternativeText: altText,
                alignment: (alignment === 'left' || alignment === 'center' || alignment === 'right') ? alignment as 'left' | 'center' | 'right' : 'center' as const,
                id: selectedFile.id,
                mime: selectedFile.mime
            };

            // Use the Figure node type if caption is present
            if (caption) {
                onSelect(selectedFile.url, {
                    ...metadata,
                    useFigure: true
                });
            } else {
                onSelect(selectedFile.url, metadata);
            }
            return;
        }

        // For images, get the URL based on selected format
        const formats = selectedFile.formats || {};
        let selectedUrl = selectedFile.url;
        let selectedWidth = selectedFile.width;
        let selectedHeight = selectedFile.height;

        if (selectedFormat !== 'original' && formats && selectedFormat in formats) {
            const format = formats[selectedFormat as keyof typeof formats];
            if (format) {
                selectedUrl = format.url;
                selectedWidth = format.width;
                selectedHeight = format.height;
            }
        }

        // Create metadata with all necessary information
        const metadata: MediaFile = {
            ...selectedFile,
            url: selectedUrl,
            width: selectedWidth,
            height: selectedHeight,
            selectedFormat, caption,
            alternativeText: altText,
            alignment: (alignment === 'left' || alignment === 'center' || alignment === 'right') ? alignment as 'left' | 'center' | 'right' : 'center' as const,
            useFigure: !!caption
        };

        onSelect(selectedUrl, metadata);
    };

    // Render file based on media type
    const renderFileIcon = (file: MediaFile) => {
        if (isVideo(file)) {
            return (
                <div className="relative w-full h-full flex items-center justify-center bg-gray-100">
                    <VideoCameraIcon className="h-12 w-12 text-gray-400" />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 truncate">
                        {file.name}
                    </div>
                </div>
            );
        }

        // For images
        const thumbnailUrl = file.formats?.thumbnail?.url || file.url;
        return (
            <>
                <Image
                    src={thumbnailUrl}
                    alt={file.alternativeText || file.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 truncate">
                    {file.name}
                </div>
            </>
        );
    };

    // Update the placeholder to indicate the enhanced search
    const getSearchPlaceholder = () => {
        if (mediaType === 'image') {
            return 'Tìm kiếm hình ảnh theo tên, mô tả hoặc chú thích...';
        } else if (mediaType === 'video') {
            return 'Tìm kiếm video theo tên, mô tả hoặc chú thích...';
        }
        return 'Tìm kiếm tệp theo tên, mô tả hoặc chú thích...';
    };

    // Add a helper function to highlight search terms in text
    const highlightSearchTerm = (text: string | null) => {
        if (!text || !searchTerm) return text;

        // Create a regular expression from the search term to find matches
        try {
            const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
            return text.replace(regex, '<mark>$1</mark>');
        } catch {
            return text;
        }
    };

    // Enhanced file grid rendering to show matching metadata
    const renderFileDetails = (file: MediaFile) => {
        return (
            <div className="p-2 border-t border-gray-100">
                <p className="text-xs font-medium truncate" title={file.name}>
                    {file.name}
                </p>
                {file.alternativeText && searchTerm && file.alternativeText.toLowerCase().includes(searchTerm.toLowerCase()) && (
                    <p className="text-xs text-gray-600 mt-1 truncate"
                        title={`Alt: ${file.alternativeText}`}
                        dangerouslySetInnerHTML={{ __html: `Alt: ${highlightSearchTerm(file.alternativeText)}` }}
                    />
                )}
                {file.caption && searchTerm && file.caption.toLowerCase().includes(searchTerm.toLowerCase()) && (
                    <p className="text-xs text-gray-600 mt-1 truncate"
                        title={`Caption: ${file.caption}`}
                        dangerouslySetInnerHTML={{ __html: `Caption: ${highlightSearchTerm(file.caption)}` }}
                    />
                )}
                <p className="text-xs text-gray-500 mt-1">
                    {file.width && file.height ? `${file.width}x${file.height} • ` : ''}
                    {(file.size / 1024).toFixed(2)} KB
                </p>
            </div>
        );
    };

    // Add a helper function to get video dimensions from format string
    const getVideoDimensionsFromFormat = (format: string): { width: number, height: number } => {
        if (format && format.includes('x')) {
            const [w, h] = format.split('x').map(Number);
            if (!isNaN(w) && !isNaN(h)) {
                return { width: w, height: h };
            }
        }
        return { width: 640, height: 360 }; // Default dimensions
    };

    // Update preview section to properly show video preview with selected dimensions
    const renderPreview = () => {
        if (!previewUrl) return <div className="text-gray-400">Không có bản xem trước</div>;

        if (isVideo(selectedFile!)) {
            const dimensions = getVideoDimensionsFromFormat(selectedFormat);
            return (
                <video
                    src={previewUrl}
                    controls={true}
                    className="max-w-full max-h-[200px] object-contain mx-auto"
                    width={dimensions.width}
                    height={dimensions.height}
                />
            );
        }

        return (
            <div className="relative w-full h-[200px] flex justify-center">
                <Image
                    src={previewUrl}
                    alt={selectedFile?.name || ''}
                    className="object-contain"
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                />
            </div>
        );
    };

    return (
        <div className="flex flex-col h-[600px]" data-mediatype={mediaType}>
            {/* Search and filter */}
            <div className="p-4 border-b border-gray-100">
                <div className="flex gap-4 items-center">
                    <div className="w-1/3">
                        <Select
                            id="folder-select"
                            name="folder"
                            options={folders}
                            value={selectedFolder}
                            onChange={handleFolderChange}
                            placeholder={`Chọn thư mục ${mediaTypeLabel}`}
                        />
                    </div>
                    <form onSubmit={handleSearch} className="flex-1 flex">
                        <div className="flex-1 mr-2">
                            <Input
                                id="search-media"
                                name="search"
                                placeholder={getSearchPlaceholder()}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                            <div className="relative">
                                <MagnifyingGlassIcon className="absolute -top-8 left-3 transform h-5 w-5 text-gray-400" />
                            </div>
                        </div>
                        <Button
                            type="submit"
                            variant="primary"
                        >
                            Tìm kiếm
                        </Button>
                    </form>

                    {/* Upload button */}
                    <Button
                        variant="secondary"
                        onClick={() => setShowUploader(true)}
                    >
                        <ArrowUpTrayIcon className="h-5 w-5 mr-2" />
                        Tải lên
                    </Button>
                </div>
            </div>

            {/* Main content - Split into two columns when a file is selected */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                {/* Media grid */}
                <div className={`${selectedFile && !autoSelectThumbnail ? 'md:w-1/2 lg:w-2/3' : 'w-full'} overflow-y-auto p-4`}>
                    {loading ? (
                        <div className="flex justify-center items-center h-full">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                        </div>
                    ) : mediaFiles.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            {mediaType === 'video' ? (
                                <VideoCameraIcon className="h-16 w-16 mb-4" />
                            ) : (
                                <FolderIcon className="h-16 w-16 mb-4" />
                            )}
                            <p>Không tìm thấy {mediaTypeLabel} nào</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {mediaFiles.map((file) => (
                                <div
                                    key={file.id}
                                    className={`relative aspect-square border rounded-lg overflow-hidden cursor-pointer hover:border-blue-500 group ${selectedFile?.id === file.id ? 'ring-2 ring-blue-500' : ''}`}
                                    onClick={() => handleSelectMedia(file)}
                                >
                                    {renderFileIcon(file)}
                                    {renderFileDetails(file)}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                        <span className="bg-white px-3 py-1 rounded-full text-sm">Chọn</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-4 flex justify-center">
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="small"
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                >
                                    Trước
                                </Button>
                                <span className="px-3 py-1 flex items-center">
                                    Trang {currentPage} / {totalPages}
                                </span>
                                <Button
                                    variant="outline"
                                    size="small"
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                >
                                    Sau
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Preview and details panel - Only show if not in auto-select mode */}
                {selectedFile && !autoSelectThumbnail && (
                    <div className="md:w-1/2 lg:w-1/3 p-4 border-t md:border-t-0 md:border-l border-gray-100 bg-gray-50 flex flex-col overflow-y-auto">
                        <h3 className="font-medium text-lg mb-3">Chi tiết {mediaTypeLabel}</h3>

                        {/* File information */}
                        <div className="mb-4">
                            <p className="font-medium text-sm truncate mb-1" title={selectedFile.name}>
                                {selectedFile.name}
                            </p>
                            <p className="text-sm text-gray-500">
                                {selectedFile.width && selectedFile.height ?
                                    `${selectedFile.width}x${selectedFile.height} • ` :
                                    ''}
                                {(selectedFile.size / 1024).toFixed(2)} KB
                            </p>
                        </div>

                        {/* Format selector - different for images and videos */}
                        <div className="mb-4">
                            <Select
                                id="format-select"
                                name="format"
                                label={isVideo(selectedFile) ? "Kích thước video" : "Kích thước hình ảnh"}
                                options={isVideo(selectedFile) ? getVideoSizeOptions() : getFormatOptions()}
                                value={selectedFormat}
                                onChange={handleFormatChange}
                            />
                        </div>

                        {/* Alt text field */}
                        <div className="mb-4">
                            <Input
                                id="alt-text"
                                name="alt-text"
                                label="Văn bản thay thế (Alt)"
                                placeholder="Mô tả nội dung hình ảnh/video"
                                value={altText}
                                onChange={(e) => setAltText(e.target.value)}
                            />
                        </div>

                        {/* Caption field */}
                        <div className="mb-4">
                            <Input
                                id="caption"
                                name="caption"
                                label="Chú thích (Caption)"
                                placeholder="Thêm chú thích hiển thị bên dưới hình ảnh/video"
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                            />
                        </div>

                        {/* Alignment selector */}
                        <div className="mb-4">
                            <Select
                                id="alignment-select"
                                name="alignment"
                                label="Căn chỉnh"
                                options={[
                                    { value: 'left', label: 'Căn trái' },
                                    { value: 'center', label: 'Căn giữa' },
                                    { value: 'right', label: 'Căn phải' },
                                ]}
                                value={alignment}
                                onChange={(e) => setAlignment(e.target.value)}
                            />
                        </div>

                        {/* Preview with the updated renderPreview function */}
                        <div className="flex-1 border border-gray-100 rounded bg-white p-2 mb-4 flex items-center justify-center min-h-[200px]">
                            {renderPreview()}
                        </div>
                    </div>
                )}
            </div>

            {/* Footer - Fixed at bottom */}
            <div className="p-4 border-t border-gray-100 bg-white mt-auto flex justify-between">
                <Button
                    variant="outline"
                    onClick={onClose}
                >
                    Hủy
                </Button>

                {!selectedFile ? (
                    <div className="text-sm text-gray-500 italic flex items-center">
                        Vui lòng chọn một {mediaTypeLabel} để tiếp tục
                    </div>
                ) : (
                    <Button
                        variant="primary"
                        onClick={handleConfirmSelection}
                    >
                        {editMode ? `Cập nhật ${mediaTypeLabel}` : `Chèn ${mediaTypeLabel}`}
                    </Button>
                )}
            </div>

            {/* Media uploader modal */}
            <CenterModal
                isOpen={showUploader}
                onClose={() => setShowUploader(false)}
                title="Tải lên phương tiện mới"
                width="large"
            >
                <MediaUploader
                    onClose={() => setShowUploader(false)}
                    onUploadComplete={handleUploaderComplete}
                    folders={virtualFolders}
                    selectedFolderId={selectedFolder || null}
                    currentFolderId={selectedFolder || null}
                />
            </CenterModal>
        </div>
    );
};

export default MediaSelector;
