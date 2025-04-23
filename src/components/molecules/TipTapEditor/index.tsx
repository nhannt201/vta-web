'use client';
import React, { useState, useEffect, useRef } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Heading from '@tiptap/extension-heading';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import MediaImage from './extensions/MediaImage';
import EditorToolbar from './EditorToolbar';
import ImageToolbar from './Toolbars/ImageToolbar'; // Import ImageToolbar
import './EditorStyles.css';

interface TipTapEditorProps {
    initialContent: string;
    onChange: (content: string) => void;
    previewMode?: boolean;
    saveAsJson?: boolean;
}

const TipTapEditor: React.FC<TipTapEditorProps> = ({
    initialContent,
    onChange,
    previewMode = false,
    saveAsJson = true,
}) => {
    // Parse initial content - could be HTML or JSON string
    const parseInitialContent = () => {
        if (!initialContent) return '';

        try {
            if (initialContent.trim().startsWith('{')) {
                return JSON.parse(initialContent);
            }
        } catch (e) {
            console.log('Content is not valid JSON, using as HTML');
        }

        return initialContent;
    };

    // State for image editing
    const [editImageData, setEditImageData] = useState<{ mediaId?: number; format?: string } | null>(null);
    const editorRef = useRef<HTMLDivElement>(null); const editor = useEditor({
        extensions: [
            StarterKit,
            Heading.configure({ levels: [1, 2, 3, 4, 5, 6] }),
            Underline,
            TextAlign.configure({ types: ['heading', 'paragraph'] }),
            TextStyle,
            Color,
            Highlight.configure({ multicolor: true }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: { class: 'text-blue-600 underline' },
            }),
            MediaImage.configure({
                allowBase64: false,
                HTMLAttributes: { class: 'mx-auto my-2 rounded-md max-w-full' },
            }),
            Table.configure({
                resizable: true,
                HTMLAttributes: { class: 'table-auto border-collapse w-full my-4' },
            }),
            TableRow,
            TableCell.configure({
                HTMLAttributes: { class: 'border border-gray-300 p-2' },
            }),
            TableHeader.configure({
                HTMLAttributes: { class: 'border border-gray-300 bg-gray-100 p-2 font-bold' },
            }),
            Placeholder.configure({
                placeholder: 'Bắt đầu viết bài viết của bạn ở đây...',
                emptyEditorClass: 'is-editor-empty',
            }),
        ], content: parseInitialContent(),
        onUpdate: ({ editor }) => {
            const html = editor.getHTML();
            const json = editor.getJSON();
            onChange(saveAsJson ? JSON.stringify(json) : html);
        },
        editable: !previewMode, // Set the editor to read-only when in preview mode
        editorProps: {
            attributes: {
                class: 'w-full focus:outline-none p-4 min-h-[400px]',
            },
            // Simplified click handler - just handle basic selection
            handleClick(view, pos, event) {
                // Let the default handler work
                return false;
            },
        },
        immediatelyRender: true,
    });


    useEffect(() => {
        if (!editor || !editorRef.current) return;

        const editorElement = editorRef.current;

        // Handler for double-click to open editor
        const handleDblClick = (event: MouseEvent) => {
            // Skip processing if in preview mode
            if (previewMode) return;

            const target = event.target as HTMLElement;

            if (target.tagName === 'IMG') {
                // Get media data for editing
                const mediaId = target.getAttribute('data-media-id');
                const format = target.getAttribute('data-format') || 'original';

                if (mediaId) {
                    // Mark this image as selected for visual feedback
                    const images = editor.view.dom.querySelectorAll('img');
                    images.forEach(img => img.classList.remove('ProseMirror-selectednode'));
                    target.classList.add('ProseMirror-selectednode');

                    setEditImageData({
                        mediaId: parseInt(mediaId),
                        format
                    });
                }
            }
        };

        // Add event listener
        editorElement.addEventListener('dblclick', handleDblClick);

        return () => {
            editorElement.removeEventListener('dblclick', handleDblClick);
        };
    }, [editor]);

    if (!editor) {
        return null;
    }

    return (
        <div className="tiptap-editor-container">
            {!previewMode && (
                <EditorToolbar
                    editor={editor}
                />
            )}

            <div ref={editorRef}>
                <EditorContent editor={editor} className={previewMode ? 'preview-mode' : ''} />
            </div>

            {/* ImageToolbar will handle the MediaSelector */}
            {editImageData && (
                <div style={{ display: 'none' }}>
                    <ImageToolbar
                        editor={editor}
                        editMode={true}
                        editImageData={editImageData}
                    />
                </div>
            )}
        </div>
    );
};

export default TipTapEditor;
