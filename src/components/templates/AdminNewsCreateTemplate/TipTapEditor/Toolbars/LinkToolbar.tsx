'use client';
import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { LinkIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms/Popover';

interface LinkToolbarProps {
    editor: Editor;
}

const LinkToolbar: React.FC<LinkToolbarProps> = ({ editor }) => {
    const [linkUrl, setLinkUrl] = useState<string>('');

    const addLink = () => {
        if (linkUrl) {
            // Check if link has http or https prefix
            const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
            editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
            setLinkUrl('');
        } else {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
        }
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    className={`toolbar-btn ${editor.isActive('link') ? 'active' : ''}`}
                    title="Chèn liên kết"
                    type="button"
                >
                    <LinkIcon size={18} />
                </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-2">
                <div className="flex flex-col gap-2">
                    <input
                        type="text"
                        placeholder="https://example.com"
                        className="w-full p-2 border border-gray-300 rounded-md"
                        value={linkUrl}
                        onChange={(e) => setLinkUrl(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addLink()}
                    />
                    <div className="flex justify-between">
                        <button
                            className="px-2 py-1 bg-red-500 text-white rounded-md text-sm"
                            onClick={() => editor.chain().focus().unsetLink().run()}
                            disabled={!editor.isActive('link')}
                            type="button"
                        >
                            Xóa liên kết
                        </button>
                        <button
                            className="px-2 py-1 bg-blue-500 text-white rounded-md text-sm"
                            onClick={addLink}
                            type="button"
                        >
                            Thêm liên kết
                        </button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default LinkToolbar;
