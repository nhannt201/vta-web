'use client';
import React from 'react';
import { Editor } from '@tiptap/react';
import { AlignLeftIcon, AlignCenterIcon, AlignRightIcon, AlignJustifyIcon } from 'lucide-react';

interface AlignmentToolbarProps {
    editor: Editor;
}

const AlignmentToolbar: React.FC<AlignmentToolbarProps> = ({ editor }) => {
    const alignOptions = [
        {
            icon: <AlignLeftIcon size={18} />,
            title: 'Căn trái',
            action: () => editor.chain().focus().setTextAlign('left').run(),
            isActive: () => editor.isActive({ textAlign: 'left' })
        },
        {
            icon: <AlignCenterIcon size={18} />,
            title: 'Căn giữa',
            action: () => editor.chain().focus().setTextAlign('center').run(),
            isActive: () => editor.isActive({ textAlign: 'center' })
        },
        {
            icon: <AlignRightIcon size={18} />,
            title: 'Căn phải',
            action: () => editor.chain().focus().setTextAlign('right').run(),
            isActive: () => editor.isActive({ textAlign: 'right' })
        },
        {
            icon: <AlignJustifyIcon size={18} />,
            title: 'Căn đều',
            action: () => editor.chain().focus().setTextAlign('justify').run(),
            isActive: () => editor.isActive({ textAlign: 'justify' })
        }
    ];

    return (
        <div className="flex items-center gap-1 mr-2">
            {alignOptions.map((option, index) => (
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

export default AlignmentToolbar;
