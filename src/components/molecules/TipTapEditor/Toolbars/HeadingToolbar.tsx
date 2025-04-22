'use client';
import React, { useEffect } from 'react';
import { Editor } from '@tiptap/react';
import { Type, Heading1Icon, Heading2Icon, Heading3Icon, ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms/Popover';

interface HeadingToolbarProps {
    editor: Editor;
    activeHeading: string;
    setActiveHeading: (heading: string) => void;
}

const HeadingToolbar: React.FC<HeadingToolbarProps> = ({
    editor,
    activeHeading,
    setActiveHeading
}) => {
    // Update active heading when editor state changes
    useEffect(() => {
        const updateActiveHeading = () => {
            if (editor.isActive('heading', { level: 1 })) {
                setActiveHeading('h1');
            } else if (editor.isActive('heading', { level: 2 })) {
                setActiveHeading('h2');
            } else if (editor.isActive('heading', { level: 3 })) {
                setActiveHeading('h3');
            } else if (editor.isActive('heading', { level: 4 })) {
                setActiveHeading('h4');
            } else if (editor.isActive('heading', { level: 5 })) {
                setActiveHeading('h5');
            } else if (editor.isActive('heading', { level: 6 })) {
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
            label: 'Văn bản thường',
            icon: <Type size={18} />,
            action: () => editor.chain().focus().setParagraph().run(),
        },
        {
            value: 'h1',
            label: 'Tiêu đề 1',
            icon: <Heading1Icon size={18} />,
            action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
        },
        {
            value: 'h2',
            label: 'Tiêu đề 2',
            icon: <Heading2Icon size={18} />,
            action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        },
        {
            value: 'h3',
            label: 'Tiêu đề 3',
            icon: <Heading3Icon size={18} />,
            action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
        },
        {
            value: 'h4',
            label: 'Tiêu đề 4',
            icon: <span className="text-xs font-bold">H4</span>,
            action: () => editor.chain().focus().toggleHeading({ level: 4 }).run(),
        },
        {
            value: 'h5',
            label: 'Tiêu đề 5',
            icon: <span className="text-xs font-bold">H5</span>,
            action: () => editor.chain().focus().toggleHeading({ level: 5 }).run(),
        },
        {
            value: 'h6',
            label: 'Tiêu đề 6',
            icon: <span className="text-xs font-bold">H6</span>,
            action: () => editor.chain().focus().toggleHeading({ level: 6 }).run(),
        },
    ];

    const getActiveHeadingLabel = () => {
        const active = headerOptions.find(option => option.value === activeHeading);
        return active ? active.label : 'Văn bản thường';
    };

    const getActiveHeadingIcon = () => {
        const active = headerOptions.find(option => option.value === activeHeading);
        return active ? active.icon : <Type size={18} />;
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    className={`toolbar-btn flex items-center gap-1 px-2 justify-between ${activeHeading !== 'paragraph' ? 'active' : ''}`}
                    title="Kiểu văn bản"
                    type="button"
                >
                    <span className="flex items-center gap-1">
                        {getActiveHeadingIcon()}
                    </span>
                    <ChevronDown size={14} />
                </button>
            </PopoverTrigger>
            <PopoverContent className="w-60 p-1">
                <div className="flex flex-col">
                    {headerOptions.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                option.action();
                                setActiveHeading(option.value);
                            }}
                            className={`flex items-center gap-2 p-2 hover:bg-gray-100 rounded ${activeHeading === option.value ? 'bg-blue-50 text-blue-600' : ''}`}
                            type="button"
                        >
                            {option.icon}
                            <span className={`${option.value === 'h1' ? 'text-2xl font-bold' :
                                option.value === 'h2' ? 'text-xl font-bold' :
                                    option.value === 'h3' ? 'text-lg font-semibold' :
                                        option.value === 'h4' ? 'text-base font-semibold' :
                                            option.value === 'h5' ? 'text-sm font-medium' :
                                                option.value === 'h6' ? 'text-xs font-medium' :
                                                    'text-sm'}`}>
                                {option.label}
                            </span>
                        </button>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default HeadingToolbar;
