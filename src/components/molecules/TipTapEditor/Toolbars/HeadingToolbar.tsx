'use client';
import React, { useEffect } from 'react';
import { Editor } from '@tiptap/react';
import { Type, Heading1Icon, Heading2Icon, Heading3Icon } from 'lucide-react';

interface HeadingToolbarProps {
    editor: Editor;
    activeHeading: string;
    setActiveHeading: (heading: string) => void;
}

const HeadingToolbar: React.FC<HeadingToolbarProps> = ({
    editor,
    activeHeading,
    setActiveHeading
}) => {    // Update active heading when editor state changes
    useEffect(() => {
        const updateActiveHeading = () => {
            if (editor.isActive('customHeading', { level: 1 })) {
                setActiveHeading('h1');
            } else if (editor.isActive('customHeading', { level: 2 })) {
                setActiveHeading('h2');
            } else if (editor.isActive('customHeading', { level: 3 })) {
                setActiveHeading('h3');
            } else if (editor.isActive('customHeading', { level: 4 })) {
                setActiveHeading('h4');
            } else if (editor.isActive('customHeading', { level: 5 })) {
                setActiveHeading('h5');
            } else if (editor.isActive('customHeading', { level: 6 })) {
                setActiveHeading('h6');
            } else if (editor.isActive('paragraph')) {
                setActiveHeading('paragraph');
            }
        };

        // Update initially
        updateActiveHeading();

        // Add transaction listener to detect changes in editor state
        editor.on('selectionUpdate', updateActiveHeading);
        editor.on('focus', updateActiveHeading);

        return () => {
            editor.off('selectionUpdate', updateActiveHeading);
            editor.off('focus', updateActiveHeading);
        };
    }, [editor, setActiveHeading]);

    const headerOptions = [
        {
            value: 'paragraph',
            title: 'Văn bản thường',
            icon: <Type size={18} />,
            action: () => editor.chain().focus().setParagraph().run(),
        },
        {
            value: 'h1',
            title: 'Tiêu đề 1',
            icon: <Heading1Icon size={18} />,
            action: () => editor.chain().focus().toggleNode('customHeading', 'paragraph', { level: 1 }).run(),
        },
        {
            value: 'h2',
            title: 'Tiêu đề 2',
            icon: <Heading2Icon size={18} />,
            action: () => editor.chain().focus().toggleNode('customHeading', 'paragraph', { level: 2 }).run(),
        },
        {
            value: 'h3',
            title: 'Tiêu đề 3',
            icon: <Heading3Icon size={18} />,
            action: () => editor.chain().focus().toggleNode('customHeading', 'paragraph', { level: 3 }).run(),
        },
        {
            value: 'h4',
            title: 'Tiêu đề 4',
            icon: <span className="text-xs font-bold">H4</span>,
            action: () => editor.chain().focus().toggleHeading({ level: 4 }).run(),
        },
        {
            value: 'h5',
            title: 'Tiêu đề 5',
            icon: <span className="text-xs font-bold">H5</span>,
            action: () => editor.chain().focus().toggleHeading({ level: 5 }).run(),
        },
        {
            value: 'h6',
            title: 'Tiêu đề 6',
            icon: <span className="text-xs font-bold">H6</span>,
            action: () => editor.chain().focus().toggleHeading({ level: 6 }).run(),
        },
    ];

    return (
        <div className="flex items-center gap-1 mr-2">
            {headerOptions.map((option, index) => (
                <button
                    key={index}
                    onClick={() => {
                        option.action();
                    }}
                    className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${activeHeading === option.value ? 'bg-sky-100 text-sky-600' : ''}`}
                    title={option.title}
                    type="button"
                >
                    {option.icon}
                </button>
            ))}
        </div>
    );
};

export default HeadingToolbar;
