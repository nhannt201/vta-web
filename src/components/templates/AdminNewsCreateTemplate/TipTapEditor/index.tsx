'use client';
import React, { useState } from 'react';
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
import Image from '@tiptap/extension-image';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import EditorToolbar from './EditorToolbar';
import './EditorStyles.css';

interface TipTapEditorProps {
    initialContent: string;
    onChange: (html: string) => void;
    previewMode?: boolean;
}

const TipTapEditor: React.FC<TipTapEditorProps> = ({
    initialContent,
    onChange,
    previewMode = false,
}) => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Heading.configure({
                levels: [1, 2, 3, 4, 5, 6],
            }),
            Underline,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            TextStyle,
            Color,
            Highlight.configure({
                multicolor: true,
            }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-blue-600 underline',
                },
            }),
            Image.configure({
                allowBase64: true,
                HTMLAttributes: {
                    class: 'mx-auto my-2 rounded-md max-w-full',
                },
            }),
            Table.configure({
                resizable: true,
                HTMLAttributes: {
                    class: 'table-auto border-collapse w-full my-4',
                },
            }),
            TableRow,
            TableCell.configure({
                HTMLAttributes: {
                    class: 'border border-gray-300 p-2',
                },
            }),
            TableHeader.configure({
                HTMLAttributes: {
                    class: 'border border-gray-300 bg-gray-100 p-2 font-bold',
                },
            }),
            Placeholder.configure({
                placeholder: 'Bắt đầu viết bài viết của bạn ở đây...',
                emptyEditorClass: 'is-editor-empty',
            }),
        ],
        content: initialContent || '<h1>Tiêu đề bài viết</h1><p>Nội dung của bài viết...</p>',
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        }, editorProps: {
            attributes: {
                class: 'w-full focus:outline-none p-4 min-h-[400px]',
            },
        },
    });

    if (previewMode && editor) {
        editor.setEditable(false);
    }

    if (!editor) {
        return <div className="h-32 w-full flex items-center justify-center">Đang tải trình soạn thảo...</div>;
    }

    return (
        <div className="tiptap-editor-container relative border rounded-lg overflow-hidden">
            {!previewMode && (
                <div className="sticky top-0 z-10">
                    <EditorToolbar editor={editor} />
                </div>
            )}
            <EditorContent
                editor={editor}
                className={`${previewMode ? 'preview-mode' : 'edit-mode'} overflow-y-auto max-h-[calc(100vh-200px)]`}
            />
        </div>
    );
};

export default TipTapEditor;
