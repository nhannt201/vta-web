'use client';
import React from 'react';
import { MediaFile } from '@/types/media';
import { Image as ImageIcon, Video } from 'lucide-react';
import MediaItemActionMenu from './MediaItemActionMenu';
import { formatFileSize, isSupportedMediaType, getFileTypeFromMime } from '@/utils/mediaUtils';
import SelectableMediaItem from './SelectableMediaItem';
import Image from 'next/image';

interface MediaListProps {
    media: MediaFile[];
    onSelect: (media: MediaFile) => void;
    onDelete: (id: number) => void;
    onMove: (id: number) => void;
    onRename: (id: number, name: string) => void;
    // Selection related props
    selectionMode: boolean;
    selectedIds: number[];
    onToggleSelect: (id: number) => void;
}

const MediaList: React.FC<MediaListProps> = ({
    media,
    onSelect,
    onDelete,
    onMove,
    onRename,
    // Selection related props
    selectionMode,
    selectedIds,
    onToggleSelect
}) => {
    // Filter media to only include images and videos
    const filteredMedia = media.filter(item => isSupportedMediaType(item.mime));

    // Get file type icon based on mime type
    const getFileIcon = (mime: string) => {
        const type = getFileTypeFromMime(mime);
        switch (type) {
            case 'image':
                return <ImageIcon className="h-5 w-5 text-blue-500" />;
            case 'video':
                return <Video className="h-5 w-5 text-purple-500" />;
            default:
                return null; // Shouldn't reach here due to filtering
        }
    };

    return (
        <div className="space-y-2">
            {filteredMedia.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <p className="text-gray-500">Không có file hình ảnh hoặc video nào được tìm thấy</p>
                </div>
            ) : (
                filteredMedia.map((item) => (
                    <SelectableMediaItem
                        key={item.id}
                        id={item.id}
                        selected={selectedIds.includes(item.id)}
                        onSelect={onToggleSelect}
                        selectionMode={selectionMode}
                        onClick={() => onSelect(item)}
                    >
                        <div className="group flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow p-2">
                            {/* Preview thumbnail */}
                            <div
                                className="w-20 h-20 flex-shrink-0 flex items-center justify-center cursor-pointer relative mr-3"
                            >
                                {item.mime.startsWith('image/') ? (
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={item.url}
                                            alt={item.name}
                                            className="object-contain"
                                            fill
                                            sizes="(max-width: 768px) 80px, 80px"
                                        />
                                    </div>
                                ) : item.mime.startsWith('video/') ? (
                                    <div className="w-full h-full flex items-center justify-center relative bg-gray-100">
                                        {/* Play button overlay - matching MediaGrid style */}
                                        <div className="absolute inset-0 flex items-center justify-center z-10">
                                            <div className="bg-black bg-opacity-40 rounded-full p-2">
                                                <Video className="h-5 w-5 text-white" />
                                            </div>
                                        </div>
                                        {/* Video icon background */}
                                        <Video className="h-8 w-8 text-purple-500" />
                                    </div>
                                ) : null}
                            </div>

                            {/* Info section */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center">
                                    {getFileIcon(item.mime)}
                                    <p className="ml-2 font-medium text-sm text-gray-800 truncate" title={item.name}>
                                        {item.name}
                                    </p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    {getFileTypeFromMime(item.mime)} • {formatFileSize(item.size)}
                                </p>
                            </div>

                            {/* Action menu - hide when in selection mode */}
                            {!selectionMode && (
                                <div className="flex items-center ml-auto mr-1 cursor-pointer">
                                    <MediaItemActionMenu
                                        media={item}
                                        onRename={onRename}
                                        onMove={onMove}
                                        onDelete={onDelete}
                                    />
                                </div>
                            )}
                        </div>
                    </SelectableMediaItem>
                ))
            )}
        </div>
    );
};

export default MediaList;
