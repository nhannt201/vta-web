'use client';
import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { TableIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms/Popover';

interface TableToolbarProps {
    editor: Editor;
    showTableMenu: boolean;
    setShowTableMenu: (show: boolean) => void;
    tableMenuPosition: { top: number; left: number };
    tableMenuRef: React.RefObject<HTMLDivElement | null>;
}

const TableToolbar: React.FC<TableToolbarProps> = ({
    editor,
    showTableMenu,
    setShowTableMenu,
    tableMenuPosition,
    tableMenuRef
}) => {
    const [tableRows, setTableRows] = useState<number>(3);
    const [tableCols, setTableCols] = useState<number>(3);

    const addTable = () => {
        editor
            .chain()
            .focus()
            .insertTable({ rows: tableRows, cols: tableCols, withHeaderRow: true })
            .run();
    }; return (
        <>
            <Popover>
                <PopoverTrigger asChild>
                    <button
                        className={`toolbar-btn ${editor.isActive('table') ? 'active' : ''}`}
                        title="Bảng"
                        type="button"
                    >
                        <TableIcon size={18} />
                    </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-2">
                    {!editor.isActive('table') ? (
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm text-gray-700">Số hàng:</label>
                                <input
                                    type="number"
                                    min="1"
                                    max="10"
                                    value={tableRows}
                                    onChange={(e) => setTableRows(parseInt(e.target.value) || 3)}
                                    className="w-full p-1 border border-gray-300 rounded-md"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm text-gray-700">Số cột:</label>
                                <input
                                    type="number"
                                    min="1"
                                    max="10"
                                    value={tableCols}
                                    onChange={(e) => setTableCols(parseInt(e.target.value) || 3)}
                                    className="w-full p-1 border border-gray-300 rounded-md"
                                />
                            </div>
                            <button
                                className="px-2 py-1 bg-blue-500 text-white rounded-md text-sm mt-2"
                                onClick={addTable}
                                type="button"
                            >
                                Chèn bảng
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col">
                            <div className="text-sm font-bold border-b pb-1 mb-1">Tùy chọn bảng</div>
                            <button
                                onClick={() => editor.chain().focus().addColumnBefore().run()}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm cột trước
                            </button>
                            <button
                                onClick={() => editor.chain().focus().addColumnAfter().run()}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm cột sau
                            </button>
                            <button
                                onClick={() => editor.chain().focus().deleteColumn().run()}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Xóa cột
                            </button>
                            <div className="h-px bg-gray-200 my-1"></div>
                            <button
                                onClick={() => editor.chain().focus().addRowBefore().run()}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm hàng trước
                            </button>
                            <button
                                onClick={() => editor.chain().focus().addRowAfter().run()}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm"
                            >
                                Thêm hàng sau
                            </button>
                            <button
                                onClick={() => editor.chain().focus().deleteRow().run()}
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
                                }}
                                className={`px-2 py-1 hover:bg-gray-100 text-left text-sm ${!editor.can().splitCell() ? 'opacity-50' : ''}`}
                                disabled={!editor.can().splitCell()}
                            >
                                Tách ô
                            </button>
                            <div className="h-px bg-gray-200 my-1"></div>
                            <button
                                onClick={() => editor.chain().focus().deleteTable().run()}
                                className="px-2 py-1 hover:bg-gray-100 text-left text-sm text-red-600"
                            >
                                Xóa bảng
                            </button>
                        </div>
                    )}
                </PopoverContent>
            </Popover>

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
        </>
    );
};

export default TableToolbar;
