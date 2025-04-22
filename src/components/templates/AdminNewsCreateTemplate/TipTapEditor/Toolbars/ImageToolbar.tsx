'use client';
import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { ImageIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms/Popover';

interface ImageToolbarProps {
    editor: Editor;
}

const ImageToolbar: React.FC<ImageToolbarProps> = ({ editor }) => {
    const [imageUrl, setImageUrl] = useState<string>('');

    const addImage = () => {
        if (imageUrl) {
            editor.chain().focus().setImage({ src: imageUrl }).run();
            setImageUrl('');
        }
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    className="toolbar-btn"
                    title="Chèn hình ảnh"
                    type="button"
                >
                    <ImageIcon size={18} />
                </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-2">
                <div className="flex flex-col gap-2">
                    <input
                        type="text"
                        placeholder="https://example.com/image.jpg"
                        className="w-full p-2 border border-gray-300 rounded-md"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addImage()}
                    />
                    <button
                        className="px-2 py-1 bg-blue-500 text-white rounded-md text-sm"
                        onClick={addImage}
                        type="button"
                    >
                        Chèn hình ảnh
                    </button>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default ImageToolbar;
