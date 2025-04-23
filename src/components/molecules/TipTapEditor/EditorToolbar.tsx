'use client';
import React, { useState, useRef } from 'react';
import { Editor } from '@tiptap/react';
import {
    HeadingToolbar,
    FormatToolbar,
    AlignmentToolbar,
    ListToolbar,
    ColorToolbar,
    LinkToolbar,
    TableToolbar,
    ImageToolbar,
    VideoToolbar
} from './toolbars';


interface EditorToolbarProps {
    editor: Editor;
    editImageData?: { mediaId?: number; format?: string } | null;
    editVideoData?: { src?: string; width?: number; height?: number; mediaId?: number } | null;
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({
    editor,
    editImageData = null,
    editVideoData = null
}) => {
    const [activeHeading, setActiveHeading] = useState<string>('paragraph');
    const [showTableMenu, setShowTableMenu] = useState<boolean>(false);
    const [tableMenuPosition, setTableMenuPosition] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
    const tableMenuRef = useRef<HTMLDivElement>(null);

    if (!editor) {
        return null;
    }

    return (
        <div className="editor-toolbar flex flex-wrap items-center p-1 gap-1 border-b border-gray-200 sticky top-0 bg-white z-10">
            <HeadingToolbar
                editor={editor}
                activeHeading={activeHeading}
                setActiveHeading={setActiveHeading}
            />
            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            <FormatToolbar editor={editor} />
            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            <AlignmentToolbar editor={editor} />
            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            <ListToolbar editor={editor} />
            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            <ColorToolbar editor={editor} />
            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            <div className="flex items-center gap-1">
                <LinkToolbar editor={editor} />
                <ImageToolbar
                    editor={editor}
                    editMode={!!editImageData}
                    editImageData={editImageData}
                />
                <VideoToolbar
                    editor={editor}
                    editMode={!!editVideoData}
                    editVideoData={editVideoData}
                />
                <TableToolbar
                    editor={editor}
                    showTableMenu={showTableMenu}
                    setShowTableMenu={setShowTableMenu}
                    tableMenuPosition={tableMenuPosition}
                    tableMenuRef={tableMenuRef}
                />
            </div>
        </div>
    );
};

export default EditorToolbar;
