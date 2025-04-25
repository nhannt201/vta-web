'use client';

import React, { useState } from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import MediaSelector from '@/components/molecules/TipTapEditor/toolbars/MediaSelector';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import { MediaFile } from '@/types/media';

interface ImageSelectorProps {
    imageUrl: string;
    imageId?: string;
    onImageSelect: (url: string, metadata: MediaFile) => void;
    thumbnailHeight?: number;
    required?: boolean;
    label?: string;
    errorMessage?: string; // Add errorMessage prop
}

const ImageSelector: React.FC<ImageSelectorProps> = ({
    imageUrl,
    imageId,
    onImageSelect,
    thumbnailHeight = 150,
    required = false,
    label = 'Ảnh đại diện',
    errorMessage // Add errorMessage to props destructuring
}) => {
    const [isMediaSelectorOpen, setIsMediaSelectorOpen] = useState(false);

    const handleSelectImage = (url: string, metadata?: MediaFile) => {
        if (metadata && metadata.id) {
            // Always use thumbnail format if available
            let selectedUrl = url;

            if (metadata.formats && metadata.formats.thumbnail) {
                selectedUrl = metadata.formats.thumbnail.url;
            }

            // Pass the MediaFile object to the parent component
            onImageSelect(selectedUrl, metadata);
        }
        setIsMediaSelectorOpen(false);
    };

    const handleCloseMediaSelector = () => {
        setIsMediaSelectorOpen(false);
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="mt-1 flex flex-col items-center">
                <div
                    className={`border ${errorMessage ? 'border-red-300' : 'border-gray-300'} rounded-md p-2 w-full cursor-pointer hover:border-blue-500 transition-colors`}
                    onClick={() => setIsMediaSelectorOpen(true)}
                >
                    {imageUrl ? (
                        <div className="relative w-full" style={{ height: `${thumbnailHeight}px` }}>
                            <Image
                                src={imageUrl}
                                alt="Selected Image"
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover rounded"
                            />
                        </div>
                    ) : (
                        <div
                            className={`flex items-center justify-center border-2 border-dashed ${errorMessage ? 'border-red-300 bg-red-50' : 'border-gray-300'} rounded-md`}
                            style={{ height: `${thumbnailHeight}px` }}
                        >
                            <PhotoIcon className={`h-12 w-12 ${errorMessage ? 'text-red-400' : 'text-gray-400'}`} />
                            <span className={`ml-2 ${errorMessage ? 'text-red-500' : 'text-gray-500'}`}>Nhấn để chọn ảnh thu nhỏ</span>
                        </div>
                    )}
                </div>

                {/* Display error message if provided */}
                {errorMessage && (
                    <p className="mt-1 text-xs text-red-500 w-full">{errorMessage}</p>
                )}
            </div>

            {/* Use CenterModal for media selection */}
            <CenterModal
                isOpen={isMediaSelectorOpen}
                onClose={handleCloseMediaSelector}
                title="Chọn ảnh"
                width="large"
                contentClassName="max-h-[90vh]"
            >
                <MediaSelector
                    onSelect={handleSelectImage}
                    onClose={handleCloseMediaSelector}
                    mediaType="image"
                    isOpen={isMediaSelectorOpen}
                    initialMediaId={imageId ? Number(imageId) : undefined}
                    initialFormat="thumbnail"
                    autoSelectThumbnail={true}
                />
            </CenterModal>
        </div>
    );
};

export default ImageSelector;
