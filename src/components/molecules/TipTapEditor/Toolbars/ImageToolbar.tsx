'use client';
import React, { useState, useEffect } from 'react';
import { Editor } from '@tiptap/react';
import { ImageIcon } from 'lucide-react';
import MediaSelector from '../MediaSelector';

interface ImageToolbarProps {
    editor: Editor;
    editMode?: boolean;
    editImageData?: { mediaId?: number; format?: string } | null;
}

const ImageToolbar: React.FC<ImageToolbarProps> = ({
    editor,
    editMode = false,
    editImageData = null
}) => {
    const [isMediaSelectorOpen, setIsMediaSelectorOpen] = useState(false);
    const [localEditData, setLocalEditData] = useState<{ mediaId?: number; format?: string } | null>(null);

    // Open MediaSelector when there's image data to edit from parent
    useEffect(() => {
        if (editImageData) {
            // When in edit mode, select the image node in the editor
            if (editMode && editImageData.mediaId) {
                // Find and select the image by data-media-id
                const imageToEdit = editor.view.dom.querySelector(`img[data-media-id="${editImageData.mediaId}"]`) as HTMLElement;
                if (imageToEdit) {
                    // Clear existing selections
                    const selectedNodes = editor.view.dom.querySelectorAll('.ProseMirror-selectednode');
                    selectedNodes.forEach(node => node.classList.remove('ProseMirror-selectednode'));

                    // Mark this image as selected
                    imageToEdit.classList.add('ProseMirror-selectednode');
                }
            }

            setLocalEditData(editImageData);
            setIsMediaSelectorOpen(true);
        }
    }, [editImageData, editor, editMode]);

    // Handle closing the media selector
    const handleCloseMediaSelector = () => {
        setIsMediaSelectorOpen(false);
        setLocalEditData(null);

        // Clean up any selected nodes
        const selectedNodes = editor.view.dom.querySelectorAll('.ProseMirror-selectednode');
        selectedNodes.forEach(node => node.classList.remove('ProseMirror-selectednode'));
    };

    return (
        <>
            <button
                className="toolbar-btn"
                title="Chèn hình ảnh từ thư viện"
                type="button"
                onClick={() => setIsMediaSelectorOpen(true)}
            >
                <ImageIcon size={18} />
            </button>

            {/* Media Selector Modal */}
            <MediaSelector
                editor={editor}
                isOpen={isMediaSelectorOpen}
                onClose={handleCloseMediaSelector}
                editMode={!!localEditData}
                initialMediaId={localEditData?.mediaId}
                initialFormat={localEditData?.format}
            />
        </>
    );
};

export default ImageToolbar;
