'use client';

import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { VideoIcon } from 'lucide-react';
import MediaSelector from './MediaSelector';
import Button from '@/components/atoms/Button';

interface VideoToolbarProps {
    editor: Editor;
    editMode?: boolean;
    editVideoData?: {
        src?: string;
        width?: number;
        height?: number;
        mediaId?: number;
        pos?: number;
        caption?: string;
        alt?: string;
        alignment?: string;
        isFigure?: boolean;
    } | null;
}

const VideoToolbar: React.FC<VideoToolbarProps> = ({
    editor,
    editMode = false,
    editVideoData = null
}) => {
    const [showMediaSelector, setShowMediaSelector] = useState<boolean>(false);

    // Check if a video or media video is selected or active
    const isVideoActive = () => {
        return (
            editor.isActive('video') ||
            editor.isActive('mediaVideo') ||
            editor.isActive({ 'data-media-type': 'video' })
        );
    };

    const handleVideoSelect = (videoUrl: string, metadata: any) => {
        if (editMode && editVideoData?.pos !== undefined) {
            editor.chain().focus().setNodeSelection(editVideoData.pos).run();

            // Use the mediaVideo extension
            editor.chain().focus().deleteSelection().setMediaVideo({
                src: videoUrl,
                width: metadata.width || 640,
                height: metadata.height || 360,
                mediaId: metadata.id,
                caption: metadata.caption || '',
                alignment: metadata.alignment || 'center',
                alt: metadata.alt || metadata.name
            }).run();
        } else {
            // Insert a new mediaVideo
            editor.chain().focus().setMediaVideo({
                src: videoUrl,
                width: metadata.width || 640,
                height: metadata.height || 360,
                mediaId: metadata.id,
                caption: metadata.caption || '',
                alignment: metadata.alignment || 'center',
                alt: metadata.alt || metadata.name
            }).run();
        }

        setShowMediaSelector(false);
    };

    return (
        <>
            <Button
                variant="text"
                size="small"
                className={`toolbar-btn ${isVideoActive() ? 'active' : ''}`}
                onClick={() => setShowMediaSelector(true)}
            >
                <span className="flex items-center">
                    <VideoIcon size={18} />
                    <span className="sr-only">{editMode ? "Thay đổi video" : "Chèn video"}</span>
                </span>
            </Button>

            {showMediaSelector && (
                <MediaSelector
                    onSelect={handleVideoSelect}
                    onClose={() => setShowMediaSelector(false)}
                    mediaType="video"
                    isOpen={true}
                    editMode={editMode}
                    initialMediaId={editVideoData?.mediaId}
                    initialCaption={editVideoData?.caption}
                    initialAltText={editVideoData?.alt}
                    initialAlignment={editVideoData?.alignment}
                />
            )}
        </>
    );
};

export default VideoToolbar;
