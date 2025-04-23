'use client';
import React, { useState, useRef } from 'react';
import { EditorContent, useEditor, Extension } from '@tiptap/react';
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
import MediaVideo from './extensions/MediaVideo';
import EditorToolbar from './EditorToolbar';
import './EditorStyles.css';

// Custom extension to add delete buttons to nodes
const NodeControls = Extension.create({
    name: 'nodeControls',

    addProseMirrorPlugins() {
        return [];
    },
});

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

    // State for media editing
    const [editImageData, setEditImageData] = useState<{ mediaId?: number; format?: string } | null>(null);
    const [editVideoData, setEditVideoData] = useState<{ src?: string; width?: number; height?: number } | null>(null);
    const editorRef = useRef<HTMLDivElement>(null);

    const editor = useEditor({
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
                HTMLAttributes: { class: 'mx-auto my-2 rounded-md max-w-full' },
            }),
            MediaVideo.configure({
                HTMLAttributes: {
                    controlsList: 'nodownload',
                    class: 'mx-auto my-2 max-w-full',
                },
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
            NodeControls,
        ],
        content: parseInitialContent(),
        onUpdate: ({ editor }) => {
            const html = editor.getHTML();
            const json = editor.getJSON();
            onChange(saveAsJson ? JSON.stringify(json) : html);
        },
        editable: !previewMode,
        editorProps: {
            attributes: {
                class: 'w-full focus:outline-none p-4 min-h-[400px]',
            },
        },
        immediatelyRender: true, // Ensure everything renders right away
    });

    // Debug content when switching modes
    // useEffect(() => {
    //     if (editor && previewMode) {
    //         console.log('Preview mode content:', editor.getJSON());
    //     }
    // }, [editor, previewMode]);

    // Add a click handler to the editor content to detect clicks on delete buttons
    const handleEditorClick = (e: React.MouseEvent) => {
        if (!editor || previewMode) return;

        // Check if we clicked on a delete button
        const target = e.target as HTMLElement;
        if (target.closest('.node-delete-btn')) {
            e.preventDefault();
            e.stopPropagation();

            // Find the closest node element
            const nodeEl = target.closest('p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table');
            if (nodeEl) {
                // Get ProseMirror position and delete the node
                const pos = editor.view.posAtDOM(nodeEl, 0);
                if (pos !== null) {
                    const { tr } = editor.state;
                    const $pos = editor.state.doc.resolve(pos);
                    const node = editor.state.doc.nodeAt($pos.pos);

                    if (node) {
                        const from = $pos.pos;
                        const to = from + node.nodeSize;
                        editor.view.dispatch(tr.delete(from, to));
                    }
                }
            }
        }
    };

    if (!editor) {
        return null;
    }

    return (
        <div className="tiptap-editor-container">
            {!previewMode && (
                <EditorToolbar
                    editor={editor}
                    editImageData={editImageData}
                    editVideoData={editVideoData}
                />
            )}

            <div ref={editorRef} onClick={handleEditorClick}>
                <EditorContent
                    editor={editor}
                    className={`${previewMode ? 'preview-mode' : 'edit-mode'}`}
                />
            </div>
        </div>
    );
};

export default TipTapEditor;
