'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Editor } from '@tiptap/react';
import { Minus, Undo2Icon, Redo2Icon, BoldIcon, ItalicIcon, UnderlineIcon, StrikethroughIcon, RemoveFormattingIcon } from 'lucide-react';


// Import modular toolbar components
import {
    HeadingToolbar,
    LinkToolbar,
    ImageToolbar,
    TableToolbar,
    ColorToolbar,
    ListToolbar,
    AlignmentToolbar
} from './Toolbars';

interface EditorToolbarProps {
    editor: Editor;
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({ editor }) => {
    const [activeHeading, setActiveHeading] = useState<string>('paragraph');
    const [showTableMenu, setShowTableMenu] = useState<boolean>(false);
    const [textSelected, setTextSelected] = useState<boolean>(false);
    const tableMenuRef = useRef<HTMLDivElement>(null);
    const [tableMenuPosition, setTableMenuPosition] = useState({ top: 0, left: 0 });

    if (!editor) return null;

    // Setup table context menu
    useEffect(() => {
        // Handle right-click on table to show context menu
        const handleContextMenu = (e: MouseEvent) => {
            // Check if right-click target is inside a table
            const targetElement = e.target as HTMLElement;
            const isTable = targetElement.closest('table');

            if (isTable && editor.isActive('table')) {
                e.preventDefault();
                setTableMenuPosition({ top: e.clientY, left: e.clientX });
                setShowTableMenu(true);
            } else {
                setShowTableMenu(false);
            }
        };

        // Hide the context menu when clicking elsewhere
        const handleClick = () => {
            setShowTableMenu(false);
        };

        // Check for text selection
        const handleSelectionChange = () => {
            const { view } = editor;
            if (view && !view.state.selection.empty) {
                setTextSelected(true);
            } else {
                setTextSelected(false);
            }
        };

        // Add event listeners
        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('click', handleClick);
        editor.on('selectionUpdate', handleSelectionChange);
        editor.on('focus', handleSelectionChange);

        return () => {
            // Clean up
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('click', handleClick);
            editor.off('selectionUpdate', handleSelectionChange);
            editor.off('focus', handleSelectionChange);
        };
    }, [editor]);

    return (
        <>
            <div className="tiptap-toolbar border-b border-gray-200 p-1 bg-white rounded-t-lg flex flex-wrap items-center gap-1 shadow-sm">
                {/* Heading toolbar - giữ lại vì người dùng cần nhanh chóng chuyển đổi kiểu văn bản */}
                <HeadingToolbar
                    editor={editor}
                    activeHeading={activeHeading}
                    setActiveHeading={setActiveHeading}
                />

                <div className="h-6 w-px bg-gray-300 mx-1"></div>

                {/* Text formatting buttons */}
                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`toolbar-btn ${editor.isActive('bold') ? 'active bg-gray-200' : ''}`}
                    title="Đậm"
                    type="button"
                >
                    <BoldIcon size={18} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`toolbar-btn ${editor.isActive('italic') ? 'active bg-gray-200' : ''}`}
                    title="Nghiêng"
                    type="button"
                >
                    <ItalicIcon size={18} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    className={`toolbar-btn ${editor.isActive('underline') ? 'active bg-gray-200' : ''}`}
                    title="Gạch chân"
                    type="button"
                >
                    <UnderlineIcon size={18} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className={`toolbar-btn ${editor.isActive('strike') ? 'active bg-gray-200' : ''}`}
                    title="Gạch ngang"
                    type="button"
                >
                    <StrikethroughIcon size={18} />
                </button>
                <button
                    onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
                    className="toolbar-btn"
                    title="Xóa định dạng"
                    type="button"
                >
                    <RemoveFormattingIcon size={18} />
                </button>

                <div className="h-6 w-px bg-gray-300 mx-1"></div>

                {/* List controls */}
                <ListToolbar editor={editor} />

                {/* Alignment controls */}
                <AlignmentToolbar editor={editor} />

                <div className="h-6 w-px bg-gray-300 mx-1"></div>

                {/* Link toolbar */}
                <LinkToolbar editor={editor} />

                {/* Image toolbar */}
                <ImageToolbar editor={editor} />



                {/* Table toolbar */}
                <TableToolbar
                    editor={editor}
                    showTableMenu={showTableMenu}
                    setShowTableMenu={setShowTableMenu}
                    tableMenuPosition={tableMenuPosition}
                    tableMenuRef={tableMenuRef}
                />

                <div className="h-6 w-px bg-gray-300 mx-1"></div>

                {/* Color and Highlight toolbar */}
                <ColorToolbar editor={editor} />

                <div className="h-6 w-px bg-gray-300 mx-1"></div>

                <button
                    onClick={() => editor.chain().focus().setHorizontalRule().run()}
                    className="toolbar-btn"
                    title="Chèn đường kẻ ngang"
                    type="button"
                >
                    <Minus size={18} />
                </button>

                <div className="flex-grow"></div>

                <button
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editor.can().undo()}
                    className="toolbar-btn"
                    title="Hoàn tác"
                    type="button"
                >
                    <Undo2Icon size={18} />
                </button>
                <button
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editor.can().redo()}
                    className="toolbar-btn"
                    title="Làm lại"
                    type="button"
                >
                    <Redo2Icon size={18} />
                </button>

                {/* Table Context Menu (right-click menu) */}
                {showTableMenu && (
                    <div
                        ref={tableMenuRef}
                        className="fixed bg-white rounded shadow-lg border border-gray-200 p-1 z-50"
                        style={{ top: tableMenuPosition.top, left: tableMenuPosition.left }}
                    >
                        <div className="text-sm font-bold border-b pb-1 mb-1">Tùy chọn bảng</div>
                        <div className="flex flex-col">
                            <button
                                onClick={() => {
                                    editor.chain().focus().addColumnBefore().run();
                                    setShowTableMenu(false);
                                }}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm cột trước
                            </button>
                            <button
                                onClick={() => {
                                    editor.chain().focus().addColumnAfter().run();
                                    setShowTableMenu(false);
                                }}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm cột sau
                            </button>
                            <button
                                onClick={() => {
                                    editor.chain().focus().deleteColumn().run();
                                    setShowTableMenu(false);
                                }}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Xóa cột
                            </button>
                            <div className="h-px bg-gray-200 my-1"></div>
                            <button
                                onClick={() => {
                                    editor.chain().focus().addRowBefore().run();
                                    setShowTableMenu(false);
                                }}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm hàng trước
                            </button>
                            <button
                                onClick={() => {
                                    editor.chain().focus().addRowAfter().run();
                                    setShowTableMenu(false);
                                }}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm hàng sau
                            </button>
                            <button
                                onClick={() => {
                                    editor.chain().focus().deleteRow().run();
                                    setShowTableMenu(false);
                                }}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Xóa hàng
                            </button>
                            <div className="h-px bg-gray-200 my-1"></div>
                            <button
                                onClick={() => {
                                    if (editor.can().mergeCells()) {
                                        editor.chain().focus().mergeCells().run();
                                    }
                                    setShowTableMenu(false);
                                }}
                                className={`px-2 py-1 hover:bg-gray-100 text-left text-sm ${!editor.can().mergeCells() ? 'opacity-50' : ''}`}
                                disabled={!editor.can().mergeCells()}
                            >
                                Hợp nhất ô
                            </button>
                            <button
                                onClick={() => {
                                    if (editor.can().splitCell()) {
                                        editor.chain().focus().splitCell().run();
                                    }
                                    setShowTableMenu(false);
                                }}
                                className={`px-2 py-1 hover:bg-gray-100 text-left text-sm ${!editor.can().splitCell() ? 'opacity-50' : ''}`}
                                disabled={!editor.can().splitCell()}
                            >
                                Tách ô
                            </button>
                            <div className="h-px bg-gray-200 my-1"></div>
                            <button
                                onClick={() => {
                                    editor.chain().focus().deleteTable().run();
                                    setShowTableMenu(false);
                                }}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm text-red-600"
                            >
                                Xóa bảng
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default EditorToolbar;
