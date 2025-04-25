'use client';
import React from 'react';
import { Editor } from '@tiptap/react';
import { BoldIcon, ItalicIcon, UnderlineIcon, StrikethroughIcon } from 'lucide-react';

interface FormatToolbarProps {
    editor: Editor;
}

const FormatToolbar: React.FC<FormatToolbarProps> = ({ editor }) => {
    const formatOptions = [
        {
            icon: <BoldIcon size={18} />,
            title: 'Đậm',
            action: () => editor.chain().focus().toggleBold().run(),
            isActive: () => editor.isActive('bold')
        },
        {
            icon: <ItalicIcon size={18} />,
            title: 'Nghiêng',
            action: () => editor.chain().focus().toggleItalic().run(),
            isActive: () => editor.isActive('italic')
        },
        {
            icon: <UnderlineIcon size={18} />,
            title: 'Gạch chân',
            action: () => editor.chain().focus().toggleUnderline().run(),
            isActive: () => editor.isActive('underline')
        },
        {
            icon: <StrikethroughIcon size={18} />,
            title: 'Gạch ngang',
            action: () => editor.chain().focus().toggleStrike().run(),
            isActive: () => editor.isActive('strike')
        },
    ];

    return (
        <div className="flex items-center gap-1 mr-2">
            {formatOptions.map((option, index) => (
                <button key={index}
                    onClick={option.action}
                    className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${option.isActive() ? 'bg-sky-100 text-sky-600' : ''}`}
                    title={option.title}
                    type="button"
                >
                    {option.icon}
                </button>
            ))}
        </div>
    );
};

export default FormatToolbar;
