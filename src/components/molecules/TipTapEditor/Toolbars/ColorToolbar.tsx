'use client';
import React from 'react';
import { Editor } from '@tiptap/react';
import { PaletteIcon, Highlighter } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms/Popover';

interface ColorToolbarProps {
    editor: Editor;
}

const ColorToolbar: React.FC<ColorToolbarProps> = ({ editor }) => {
    const colorPresets = [
        '#000000', '#434343', '#666666', '#999999', '#b7b7b7', '#cccccc', '#d9d9d9', '#efefef', '#f3f3f3', '#ffffff',
        '#980000', '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#4a86e8', '#0000ff', '#9900ff', '#ff00ff',
        '#e6b8af', '#f4cccc', '#fce5cd', '#fff2cc', '#d9ead3', '#d0e0e3', '#c9daf8', '#cfe2f3', '#d9d2e9', '#ead1dc',
    ];

    const addColorStyle = (color: string) => {
        editor.chain().focus().setColor(color).run();
    };

    const addHighlightStyle = (color: string) => {
        editor.chain().focus().toggleHighlight({ color }).run();
    };

    return (
        <div className="flex items-center gap-1">
            {/* Text Color */}
            <Popover>
                <PopoverTrigger asChild>                    <button
                    className="p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100"
                    title="Chọn màu văn bản"
                    type="button"
                >
                    <PaletteIcon size={18} />
                </button>
                </PopoverTrigger>
                <PopoverContent className="w-64 p-2">
                    <div className="flex flex-wrap gap-1">
                        {colorPresets.map((color, index) => (
                            <button
                                key={index}
                                className="w-6 h-6 rounded-sm border border-gray-300"
                                style={{ backgroundColor: color }}
                                onClick={() => addColorStyle(color)}
                                title={color}
                                type="button"
                            />
                        ))}
                    </div>
                </PopoverContent>
            </Popover>

            {/* Highlight Color */}
            <Popover>
                <PopoverTrigger asChild>                    <button
                    className="p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100"
                    title="Đánh dấu văn bản"
                    type="button"
                >
                    <Highlighter size={18} />
                </button>
                </PopoverTrigger>
                <PopoverContent className="w-64 p-2">
                    <div className="flex flex-wrap gap-1">
                        {colorPresets.map((color, index) => (
                            <button
                                key={index}
                                className="w-6 h-6 rounded-sm border border-gray-300"
                                style={{ backgroundColor: color }}
                                onClick={() => addHighlightStyle(color)}
                                title={color}
                                type="button"
                            />
                        ))}
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
};

export default ColorToolbar;
