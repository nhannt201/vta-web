'use client';
import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { TableIcon, PaintBucket } from 'lucide-react';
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

    // Định nghĩa bảng màu nền
    const colorPresets = [
        '#ffffff', '#f3f3f3', '#efefef', '#d9d9d9', '#cccccc', '#b7b7b7', '#999999', '#666666', '#434343', '#000000',
        '#f4cccc', '#fce5cd', '#fff2cc', '#d9ead3', '#d0e0e3', '#c9daf8', '#cfe2f3', '#d9d2e9', '#ead1dc', '#e6b8af',
        '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#4a86e8', '#0000ff', '#9900ff', '#ff00ff', '#980000',
    ];

    const addTable = () => {
        editor
            .chain()
            .focus()
            .insertTable({ rows: tableRows, cols: tableCols, withHeaderRow: true })
            .run();
    };    // Hàm để áp dụng màu nền cho các ô được chọn trong bảng
    const addTableCellBackgroundColor = (color: string) => {
        if (editor.isActive('table')) {
            try {

                // Áp dụng className của Tailwind CSS cho các ô đã chọn
                // Tạo mảng các lớp màu Tailwind phổ biến
                const tailwindColorMap: Record<string, string> = {
                    '#ffffff': 'bg-white',
                    '#f3f3f3': 'bg-gray-100',
                    '#efefef': 'bg-gray-100',
                    '#d9d9d9': 'bg-gray-200',
                    '#cccccc': 'bg-gray-300',
                    '#b7b7b7': 'bg-gray-400',
                    '#999999': 'bg-gray-500',
                    '#666666': 'bg-gray-600',
                    '#434343': 'bg-gray-700',
                    '#000000': 'bg-black',
                    '#ff0000': 'bg-red-500',
                    '#ff9900': 'bg-orange-500',
                    '#ffff00': 'bg-yellow-400',
                    '#00ff00': 'bg-green-500',
                    '#00ffff': 'bg-cyan-400',
                    '#4a86e8': 'bg-blue-500',
                    '#0000ff': 'bg-blue-700',
                    '#9900ff': 'bg-purple-600',
                    '#ff00ff': 'bg-pink-500',
                    '#980000': 'bg-red-800',
                    '#f4cccc': 'bg-red-200',
                    '#fce5cd': 'bg-orange-200',
                    '#fff2cc': 'bg-yellow-200',
                    '#d9ead3': 'bg-green-200',
                    '#d0e0e3': 'bg-cyan-200',
                    '#c9daf8': 'bg-blue-200',
                    '#cfe2f3': 'bg-sky-200',
                    '#d9d2e9': 'bg-purple-200',
                    '#ead1dc': 'bg-pink-200',
                    '#e6b8af': 'bg-red-300',
                };

                // Đặt thuộc tính backgroundColor
                editor.chain().focus().setCellAttribute('class', tailwindColorMap[color]).run()

                // Force cập nhật trạng thái của editor
                editor.commands.focus();
            } catch (error) {
                console.error('Không thể tô màu nền cho bảng:', error);
            }
        }
    };
    // Hàm để thiết lập thuộc tính colspan
    const setCellColspan = (span: number) => {
        if (editor.isActive('table') && editor.can().setCellAttribute('colspan', span)) {
            try {
                editor.chain().focus().setCellAttribute('colspan', span).run();
                editor.commands.focus();
            } catch (error) {
                console.error('Không thể thiết lập colspan:', error);
            }
        }
    };

    // Các tính năng bảng nâng cao
    const toggleHeaderColumn = () => {
        if (editor.isActive('table')) {
            editor.chain().focus().toggleHeaderColumn().run();
        }
    };

    const toggleHeaderRow = () => {
        if (editor.isActive('table')) {
            editor.chain().focus().toggleHeaderRow().run();
        }
    };

    const toggleHeaderCell = () => {
        if (editor.isActive('table')) {
            editor.chain().focus().toggleHeaderCell().run();
        }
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
                <PopoverContent className="w-64 p-0 max-h-[400px] overflow-hidden">
                    {!editor.isActive('table') ? (
                        <div className="flex flex-col gap-3 p-4">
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
                            <div className="sticky top-0 z-10 bg-white p-4 pb-2 border-b">
                                <h3 className="text-sm font-medium text-gray-700">Tùy chọn bảng</h3>
                            </div>
                            <div className="overflow-y-auto max-h-[350px] p-2">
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
                                    </button>
                                    <div className="h-px bg-gray-200 my-1"></div>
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

                                    {/* Các tùy chọn tiêu đề bảng - hiển thị dạng list thay vì nhóm buttons */}
                                    <button
                                        onClick={toggleHeaderRow}
                                        className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                        title="Chuyển đổi hàng tiêu đề"
                                    >
                                        Đặt hàng làm tiêu đề
                                    </button>
                                    <button
                                        onClick={toggleHeaderColumn}
                                        className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                        title="Chuyển đổi cột tiêu đề"
                                    >
                                        Đặt cột làm tiêu đề
                                    </button>
                                    <button
                                        onClick={toggleHeaderCell}
                                        className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm"
                                        title="Chuyển đổi ô tiêu đề"
                                    >
                                        Đặt ô làm tiêu đề
                                    </button>

                                    <div className="h-px bg-gray-200 my-1"></div>

                                    {/* Phần tô màu nền cho ô bảng */}
                                    <div className="px-3 py-1.5 text-left text-sm">
                                        <div className="flex items-center gap-1 mb-1">
                                            <PaintBucket size={14} />
                                            <span>Màu nền ô</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {colorPresets.slice(0, 10).map((color, index) => (
                                                <button
                                                    key={index}
                                                    className="w-5 h-5 rounded-sm border border-gray-300"
                                                    style={{ backgroundColor: color }}
                                                    onClick={() => addTableCellBackgroundColor(color)}
                                                    title={color}
                                                    type="button"
                                                />
                                            ))}
                                        </div>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {colorPresets.slice(10, 20).map((color, index) => (
                                                <button
                                                    key={index + 10}
                                                    className="w-5 h-5 rounded-sm border border-gray-300"
                                                    style={{ backgroundColor: color }}
                                                    onClick={() => addTableCellBackgroundColor(color)}
                                                    title={color}
                                                    type="button"
                                                />
                                            ))}
                                        </div>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {colorPresets.slice(20).map((color, index) => (
                                                <button
                                                    key={index + 20}
                                                    className="w-5 h-5 rounded-sm border border-gray-300"
                                                    style={{ backgroundColor: color }}
                                                    onClick={() => addTableCellBackgroundColor(color)}
                                                    title={color}
                                                    type="button"
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="h-px bg-gray-200 my-1"></div>
                                    <button
                                        onClick={() => editor.chain().focus().deleteTable().run()}
                                        className="px-3 py-1.5 hover:bg-gray-100 text-left text-sm rounded-sm text-red-600"
                                    >
                                        Xóa bảng
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </PopoverContent>
            </Popover>

            {/* Table Context Menu (right-click menu) */}
            {showTableMenu && (
                <div
                    ref={tableMenuRef}
                    className="fixed bg-white rounded shadow-lg border border-gray-200 z-50 max-h-[350px] overflow-hidden"
                    style={{ top: tableMenuPosition.top, left: tableMenuPosition.left }}
                >
                    <div className="sticky top-0 z-10 bg-white p-1 pb-1 border-b">
                        <div className="text-sm font-bold">Tùy chọn bảng</div>
                    </div>
                    <div className="overflow-y-auto max-h-[320px] p-1">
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
                </div>
            )}
        </>
    );
};

export default TableToolbar;
