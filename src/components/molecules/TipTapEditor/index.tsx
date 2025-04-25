'use client';
import React, { useRef } from 'react';
import { EditorContent, useEditor, Extension } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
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
import CustomHeading from './extensions/CustomHeading';
import EditorToolbar from './EditorToolbar';
import './TipTapCustomStyles.css';

// Custom extension to add delete buttons to nodes
const NodeControls = Extension.create({
    name: 'nodeControls',

    addProseMirrorPlugins() {
        return [];
    },
});

interface TipTapEditorProps {
    initialContent: string;
    onChange?: (content: string) => void;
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
        } catch {
            console.log('Content is not valid JSON, using as HTML');
        }

        return initialContent;
    };

    // State for media editing
    const editorRef = useRef<HTMLDivElement>(null); const editor = useEditor({
        extensions: [
            StarterKit.configure({
                blockquote: {
                    HTMLAttributes: {
                        class: 'border-l-4 border-gray-300 pl-4 py-2 my-4 italic text-gray-700',
                    },
                },
                bulletList: {
                    HTMLAttributes: {
                        class: 'list-disc pl-5 my-4',
                    },
                },
                orderedList: {
                    HTMLAttributes: {
                        class: 'list-decimal pl-5 my-4',
                    },
                },
                heading: false,
            }),
            CustomHeading,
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
            }), MediaVideo.configure({
                HTMLAttributes: {
                    controlsList: 'nodownload',
                    class: 'mx-auto my-2 max-w-full',
                },
            }),
            Table.configure({
                resizable: true,
                HTMLAttributes: { class: 'table-auto border-collapse w-full my-4' },
            }),
            TableRow, TableCell.configure({
                HTMLAttributes: { class: 'border border-gray-300 p-2 relative group' },
            }),
            TableHeader.configure({
                HTMLAttributes: { class: 'border border-gray-300 bg-gray-100 p-2 font-bold' },
            }),
            TableHeader.configure({
                HTMLAttributes: { class: 'border border-gray-300 bg-gray-100 p-2 font-bold' },
            }),
            // Placeholder.configure({
            //     placeholder: 'Bắt đầu viết bài viết của bạn ở đây...',
            //     emptyEditorClass: 'is-editor-empty',
            // }),
            NodeControls,
        ],
        content: parseInitialContent(),
        onUpdate: ({ editor }) => {

            if (onChange) {
                const html = editor.getHTML();
                const json = editor.getJSON();
                onChange(saveAsJson ? JSON.stringify(json) : html);
            }
        },
        editable: !previewMode,
        editorProps: {
            attributes: {
                class: 'w-full focus:outline-none p-4 min-h-[400px]',
            },
        },
        immediatelyRender: false, // Ensure everything renders right away
    });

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
    } return (
        <div className={`${previewMode ? 'border-0 rounded-0 overflow-visible' : 'border border-slate-200 rounded-lg overflow-hidden'}`}>
            {!previewMode && (
                <EditorToolbar
                    editor={editor}
                />
            )}

            <div ref={editorRef} onClick={handleEditorClick}>
                <EditorContent
                    editor={editor}
                    className={`${previewMode ? '' : ''}`}
                />
            </div>
        </div>
    );
};

export default TipTapEditor;
