'use client';

import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { ImageIcon } from 'lucide-react';
import MediaSelector from './MediaSelector';
import Button from '@/components/atoms/Button';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import { MediaFile } from '@/types/media';

// Define allowed alignment values as a type
type MediaAlignment = 'center' | 'left' | 'right';

// This interface is kept for backward compatibility
interface ImageMetadata {
    id: number;
    width?: number;
    height?: number;
    alt?: string;
    alternativeText?: string;
    name?: string;
    caption?: string;
    alignment?: MediaAlignment;
    selectedFormat?: string;
}

interface ImageToolbarProps {
    editor: Editor;
    editMode?: boolean;
    editImageData?: {
        mediaId?: number;
        format?: string;
        availableFormats?: Record<string, unknown> | null;
        pos?: number;
        caption?: string;
        alt?: string;
        alignment?: string;
        isFigure?: boolean;
    } | null;
}

const ImageToolbar: React.FC<ImageToolbarProps> = ({
    editor,
    editMode = false,
    editImageData = null,
}) => {
    const [showMediaSelector, setShowMediaSelector] = useState<boolean>(false);

    // Check if an image or media image is selected or active
    const isImageActive = () => {
        return (
            editor.isActive('image') ||
            editor.isActive('mediaImage') ||
            editor.isActive({ 'data-media-type': 'image' })
        );
    };

    // Convert null to undefined for width and height
    const convertNullToUndefined = <T,>(value: T | null): T | undefined => {
        return value === null ? undefined : value;
    };

    // Updated to accept MediaFile instead of ImageMetadata
    const handleImageSelect = (imageUrl: string, metadata?: MediaFile) => {
        if (!metadata) return;

        // Safe conversion of potentially null values to undefined
        const width = convertNullToUndefined(metadata.width);
        const height = convertNullToUndefined(metadata.height);

        if (editMode && editImageData?.pos !== undefined) {
            editor.chain().focus().setNodeSelection(editImageData.pos).run();

            // Use the mediaImage extension
            editor.chain().focus().deleteSelection().setMediaImage({
                src: imageUrl,
                alt: metadata.alternativeText || metadata.name,
                title: metadata.caption || metadata.name,
                width,
                height,
                mediaId: metadata.id,
                caption: metadata.caption || '',
                alignment: (metadata.alignment as MediaAlignment) || 'center',
                format: metadata.selectedFormat || 'original'
            }).run();
        } else {
            // Insert a new mediaImage
            editor.chain().focus().setMediaImage({
                src: imageUrl,
                alt: metadata.alternativeText || metadata.name,
                title: metadata.caption || metadata.name,
                width,
                height,
                mediaId: metadata.id,
                caption: metadata.caption || '',
                alignment: (metadata.alignment as MediaAlignment) || 'center',
                format: metadata.selectedFormat || 'original'
            }).run();
        }

        setShowMediaSelector(false);
    };

    return (
        <>
            <Button
                variant="text"
                size="small"
                className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${isImageActive() ? 'bg-sky-100 text-sky-600' : ''}`}
                onClick={() => setShowMediaSelector(true)}
            >
                <span className="flex items-center">
                    <ImageIcon size={18} />
                    <span className="sr-only">{editMode ? "Thay đổi hình ảnh" : "Chèn hình ảnh"}</span>
                </span>
            </Button>

            {/* Use CenterModal for media selection */}
            <CenterModal
                isOpen={showMediaSelector}
                onClose={() => setShowMediaSelector(false)}
                title={editMode ? "Thay đổi hình ảnh" : "Chèn hình ảnh"}
                width="large"
                contentClassName="max-h-[90vh]"
            >
                <MediaSelector
                    onSelect={handleImageSelect}
                    onClose={() => setShowMediaSelector(false)}
                    mediaType="image"
                    isOpen={showMediaSelector}
                    editMode={editMode}
                    initialMediaId={editImageData?.mediaId}
                    initialFormat={editImageData?.format}
                    initialCaption={editImageData?.caption}
                    initialAltText={editImageData?.alt}
                    initialAlignment={editImageData?.alignment}
                />
            </CenterModal>
        </>
    );
};

export default ImageToolbar;
