'use client';
import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { TableIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms/Popover';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';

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
    };

    return (
        <>
            <Popover>
                <PopoverTrigger asChild>
                    <button
                        className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${editor.isActive('table') ? 'bg-sky-100 text-sky-600' : ''}`}
                        title="Bảng"
                        type="button"
                    >
                        <TableIcon size={18} />
                    </button>
                </PopoverTrigger>
                <PopoverContent className="w-64 p-4">
                    {!editor.isActive('table') ? (
                        <div className="flex flex-col gap-3">
                            <h3 className="text-sm font-medium text-gray-700">Tạo bảng mới</h3>

                            {/* Số hàng input */}
                            <Input
                                id="table-rows"
                                name="table-rows"
                                type="number"
                                label="Số hàng"
                                min={1}
                                max={10}
                                value={tableRows.toString()}
                                onChange={(e) => setTableRows(parseInt(e.target.value) || 3)}
                                className="text-sm"
                            />

                            {/* Số cột input */}
                            <Input
                                id="table-cols"
                                name="table-cols"
                                type="number"
                                label="Số cột"
                                min={1}
                                max={10}
                                value={tableCols.toString()}
                                onChange={(e) => setTableCols(parseInt(e.target.value) || 3)}
                                className="text-sm"
                            />

                            <Button
                                variant="primary"
                                size="sm"
                                onClick={addTable}
                                className="mt-1"
                            >
                                Chèn bảng
                            </Button>
                        </div>
                    ) : (
                        <div className="flex flex-col">
                            <h3 className="text-sm font-medium text-gray-700 border-b pb-1 mb-1">Tùy chọn bảng</h3>

                            <div className="flex flex-col">
                                <button
                                    onClick={() => editor.chain().focus().addColumnBefore().run()}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Thêm cột trước
                                </button>
                                <button
                                    onClick={() => editor.chain().focus().addColumnAfter().run()}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Thêm cột sau
                                </button>
                                <button
                                    onClick={() => editor.chain().focus().deleteColumn().run()}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Xóa cột
                                </button>
                                <div className="h-px bg-gray-200 my-1"></div>
                                <button
                                    onClick={() => editor.chain().focus().addRowBefore().run()}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Thêm hàng trên
                                </button>
                                <button
                                    onClick={() => editor.chain().focus().addRowAfter().run()}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Thêm hàng dưới
                                </button>
                                <button
                                    onClick={() => editor.chain().focus().deleteRow().run()}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Xóa hàng
                                </button>                                <div className="h-px bg-gray-200 my-1"></div>
                                <button
                                    onClick={() => {
                                        try {
                                            editor.chain().focus().mergeCells().run();
                                            editor.commands.focus();
                                        } catch (error) {
                                            console.error('Không thể hợp nhất ô:', error);
                                        }
                                    }}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Hợp nhất ô
                                </button>
                                <button
                                    onClick={() => {
                                        try {
                                            editor.chain().focus().splitCell().run();
                                            editor.commands.focus();
                                        } catch (error) {
                                            console.error('Không thể tách ô:', error);
                                        }
                                    }}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                >
                                    Tách ô
                                </button>
                                <div className="h-px bg-gray-200 my-1"></div>
                                <button
                                    onClick={() => editor.chain().focus().deleteTable().run()}
                                    className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm text-red-600"
                                >
                                    Xóa bảng
                                </button>
                            </div>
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
