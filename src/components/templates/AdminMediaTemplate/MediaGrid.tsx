'use client';
import React, { useMemo } from 'react';
import { MediaFile } from '@/types/media';
import { Image as ImageIcon, Video } from 'lucide-react';
import Button from '@/components/atoms/Button';
import MediaItemActionMenu from './MediaItemActionMenu';
import { formatFileSize, isSupportedMediaType, getFileTypeFromMime } from '@/utils/mediaUtils';
import SelectableMediaItem from './SelectableMediaItem';
import Image from 'next/image';

interface MediaGridProps {
    media: MediaFile[];
    onSelect: (media: MediaFile) => void;
    onDelete: (id: number) => void;
    onMove: (id: number) => void;
    onRename: (id: number, name: string) => void;
    pagination?: {
        page: number;
        pageSize: number;
        pageCount: number;
        total: number;
    };
    onPageChange: (page: number) => void;
    // currentPage: number;
    // Selection related props
    selectionMode: boolean;
    selectedIds: number[];
    onToggleSelect: (id: number) => void;
}

const MediaGrid: React.FC<MediaGridProps> = ({
    media,
    onSelect,
    onDelete,
    onMove,
    onRename,
    pagination,
    onPageChange,
    // currentPage,
    // Selection related props
    selectionMode,
    selectedIds,
    onToggleSelect
}) => {
    // Filter media to only include images and videos
    const filteredMedia = useMemo(() => {
        return media.filter(item => isSupportedMediaType(item.mime));
    }, [media]);

    // Get file type icon based on mime type
    const getFileIcon = (mime: string) => {
        const type = getFileTypeFromMime(mime);
        switch (type) {
            case 'image':
                return <ImageIcon className="h-16 w-16 text-blue-500" />;
            case 'video':
                return <Video className="h-16 w-16 text-purple-500" />;
            default:
                return null; // Shouldn't reach here due to filtering
        }
    };

    return (
        <div>
            {filteredMedia.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <p className="text-gray-500">Không có file hình ảnh hoặc video nào được tìm thấy</p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredMedia.map((item) => (
                            <SelectableMediaItem
                                key={item.id}
                                id={item.id}
                                selected={selectedIds.includes(item.id)}
                                onSelect={onToggleSelect}
                                selectionMode={selectionMode}
                                onClick={() => onSelect(item)}
                            >
                                <div className="group relative border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow">
                                    {/* Preview Area - Enlarged */}
                                    <div
                                        className="aspect-video flex items-center justify-center p-2 cursor-pointer relative"
                                    >
                                        {item.mime.startsWith('image/') ? (
                                            <div className="relative w-full h-full">
                                                <Image
                                                    src={item.url}
                                                    alt={item.name}
                                                    className="object-contain"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                                />
                                            </div>
                                        ) : item.mime.startsWith('video/') ? (
                                            <div className="w-full h-full relative">
                                                {/* Play button overlay */}
                                                <div className="absolute inset-0 flex items-center justify-center z-10">
                                                    <div className="bg-black bg-opacity-40 rounded-full p-3">
                                                        <Video className="h-8 w-8 text-white" />
                                                    </div>
                                                </div>

                                                {/* Video placeholder (since no thumbnails) */}
                                                <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                                    <Video className="h-12 w-12 text-purple-500" />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center">
                                                {getFileIcon(item.mime)}
                                                <span className="text-xs text-gray-500 mt-2 uppercase">{item.ext}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Info Area */}
                                    <div className="p-3 border-t border-gray-100">
                                        <div className="flex items-start justify-between">
                                            <div className="truncate flex-1 pr-2">
                                                <p className="text-sm font-medium truncate" title={item.name}>
                                                    {item.name}
                                                </p>
                                            </div>

                                            {!selectionMode && (
                                                <div className="cursor-pointer">
                                                    <MediaItemActionMenu
                                                        media={item}
                                                        onRename={onRename}
                                                        onMove={onMove}
                                                        onDelete={onDelete}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {formatFileSize(item.size)}
                                        </p>
                                    </div>
                                </div>
                            </SelectableMediaItem>
                        ))}
                    </div>

                    {/* Pagination */}
                    {pagination && pagination.pageCount > 1 && (
                        <div className="mt-6 flex justify-center">
                            <div className="flex space-x-1">
                                <Button
                                    variant="outline"
                                    size="small"
                                    onClick={() => onPageChange(Math.max(1, pagination.page - 1))}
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
                                    onClick={() => onPageChange(Math.min(pagination.pageCount, pagination.page + 1))}
                                    disabled={pagination.page === pagination.pageCount}
                                >
                                    Sau
                                </Button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default MediaGrid;
