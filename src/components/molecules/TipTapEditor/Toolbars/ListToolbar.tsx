'use client';
import React from 'react';
import { Editor } from '@tiptap/react';
import { ListIcon, ListOrderedIcon, QuoteIcon } from 'lucide-react';

interface ListToolbarProps {
    editor: Editor;
}

const ListToolbar: React.FC<ListToolbarProps> = ({ editor }) => {
    const listOptions = [
        {
            icon: <ListIcon size={18} />,
            title: 'Danh sách không thứ tự',
            action: () => editor.chain().focus().toggleBulletList().run(),
            isActive: () => editor.isActive('bulletList')
        },
        {
            icon: <ListOrderedIcon size={18} />,
            title: 'Danh sách có thứ tự',
            action: () => editor.chain().focus().toggleOrderedList().run(),
            isActive: () => editor.isActive('orderedList')
        }
    ];

    return (
        <div className="flex items-center gap-1 mr-2">
            {listOptions.map((option, index) => (
                <button key={index}
                    onClick={option.action}
                    className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${option.isActive() ? 'bg-sky-100 text-sky-600' : ''}`}
                    title={option.title}
                    type="button"
                >
                    {option.icon}
                </button>
            ))}            <button
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${editor.isActive('blockquote') ? 'bg-sky-100 text-sky-600' : ''}`}
                title="Trích dẫn"
                type="button"
            >
                <QuoteIcon size={18} />
            </button>
        </div>
    );
};

export default ListToolbar;
