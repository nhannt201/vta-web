import React, { useState } from 'react';
import {
    BoltIcon,
    DocumentTextIcon,
    LinkIcon,
    ListBulletIcon,
    PaintBrushIcon,
    TableCellsIcon,
    ArrowsRightLeftIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { EditorSection } from './index';
import { execCommand, insertHtml } from './utils';

interface EditorToolbarProps {
    sectionId: string;
    sectionType: EditorSection['type'];
    onTypeChange: (type: EditorSection['type']) => void;
    onFormatText: (command: string) => void;
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({
    sectionId,
    sectionType,
    onTypeChange,
    onFormatText,
}) => {
    const [showTableOptions, setShowTableOptions] = useState(false);
    // Add states to track active formatting
    const [activeFormats, setActiveFormats] = useState<{
        bold: boolean;
        italic: boolean;
        underline: boolean;
        alignment: 'left' | 'center' | 'right' | 'justify';
        list: 'ul' | 'ol' | null;
        blockquote: boolean;
        heading: string | null;
    }>({
        bold: false,
        italic: false,
        underline: false,
        alignment: 'left',
        list: null,
        blockquote: false,
        heading: null,
    });

    // Update active formats based on current selection
    const updateActiveFormats = () => {
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;

        const node = selection.anchorNode;
        if (!node) return;

        // Find parent elements to check for formatting
        let parentElement = node.nodeType === Node.TEXT_NODE
            ? node.parentElement
            : node as Element;

        if (!parentElement) return;

        // Check formatting within the selection
        const isBold = document.queryCommandState('bold');
        const isItalic = document.queryCommandState('italic');
        const isUnderline = document.queryCommandState('underline');

        // Check alignment
        let alignment: 'left' | 'center' | 'right' | 'justify' = 'left';
        if (document.queryCommandState('justifyCenter')) alignment = 'center';
        if (document.queryCommandState('justifyRight')) alignment = 'right';
        if (document.queryCommandState('justifyFull')) alignment = 'justify';

        // Check for list and blockquote
        let listType: 'ul' | 'ol' | null = null;
        let isBlockquote = false;
        let headingLevel: string | null = null;

        // Check parent elements for list, blockquote, and heading
        let currentNode: Element | null = parentElement;
        while (currentNode && currentNode.tagName !== 'BODY') {
            const tagName = currentNode.tagName.toLowerCase();

            if (tagName === 'ul') listType = 'ul';
            else if (tagName === 'ol') listType = 'ol';
            else if (tagName === 'blockquote') isBlockquote = true;
            else if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName)) {
                headingLevel = tagName;
            }

            currentNode = currentNode.parentElement;
        }

        setActiveFormats({
            bold: isBold,
            italic: isItalic,
            underline: isUnderline,
            alignment,
            list: listType,
            blockquote: isBlockquote,
            heading: headingLevel,
        });
    };

    // Attach the selection change listener
    React.useEffect(() => {
        const handleSelectionChange = () => {
            updateActiveFormats();
        };

        document.addEventListener('selectionchange', handleSelectionChange);
        return () => {
            document.removeEventListener('selectionchange', handleSelectionChange);
        };
    }, []);

    // Enhanced text formatting for headings and paragraphs that works within lists
    const formatHeadingOrParagraph = (tagType: EditorSection['type']) => {
        if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].includes(tagType)) {
            const selection = window.getSelection();
            if (selection && selection.rangeCount > 0) {
                const range = selection.getRangeAt(0);

                // Find the list item if we're inside one
                let parentListItem = null;
                let currentNode = range.commonAncestorContainer;

                // Find any existing heading or paragraph element that contains the selection
                let existingHeaderElement = null;
                let nodeToCheck: Node | null = currentNode;

                while (nodeToCheck && nodeToCheck.nodeName !== 'BODY') {
                    // Check if this is a heading or paragraph element we should replace
                    const nodeName = nodeToCheck.nodeName.toLowerCase();
                    if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].includes(nodeName)) {
                        existingHeaderElement = nodeToCheck;
                    }

                    // Also track if we're inside a list item
                    if (nodeToCheck.nodeName === 'LI') {
                        parentListItem = nodeToCheck;
                    }

                    nodeToCheck = nodeToCheck.parentNode;
                }

                if (parentListItem) {
                    // We're inside a list item
                    try {
                        // Type assertion to fix TypeScript errors
                        const listItemElement = parentListItem as HTMLLIElement;

                        // Check if the list item already has any heading or p elements
                        const allExistingFormats = Array.from(
                            listItemElement.querySelectorAll('h1, h2, h3, h4, h5, h6, p')
                        );

                        if (allExistingFormats.length > 0) {
                            // Replace all existing formatting elements with the new one
                            const newElement = document.createElement(tagType);

                            // Combine all content from existing format elements
                            const combinedContent = allExistingFormats
                                .map(el => el.innerHTML)
                                .join(' ');

                            newElement.innerHTML = combinedContent;

                            // Remove all existing format elements
                            allExistingFormats.forEach(el => {
                                if (el.parentNode) {
                                    el.parentNode.removeChild(el);
                                }
                            });

                            // Add the new element
                            listItemElement.appendChild(newElement);
                        } else {
                            // If no formatting exists, wrap all content in the new element
                            const newElement = document.createElement(tagType);
                            newElement.innerHTML = listItemElement.innerHTML;
                            listItemElement.innerHTML = '';
                            listItemElement.appendChild(newElement);
                        }

                        onFormatText(`formatAs${tagType}`);
                        updateActiveFormats();
                        return;
                    } catch (e) {
                        console.error("Error applying format to list item:", e);
                    }
                } else if (existingHeaderElement) {
                    // We're inside an existing heading or paragraph, replace it
                    try {
                        const newElement = document.createElement(tagType);
                        newElement.innerHTML = (existingHeaderElement as HTMLElement).innerHTML;

                        if (existingHeaderElement.parentNode) {
                            existingHeaderElement.parentNode.replaceChild(newElement, existingHeaderElement);

                            // Update selection to the new element
                            selection.removeAllRanges();
                            const newRange = document.createRange();
                            newRange.selectNodeContents(newElement);
                            selection.addRange(newRange);

                            onFormatText(`formatAs${tagType}`);
                            updateActiveFormats();
                            return;
                        }
                    } catch (e) {
                        console.error("Error replacing heading:", e);
                    }
                } else {
                    // Not in a list item or existing heading, apply to selected text
                    const selectedText = range.toString();

                    if (selectedText) {
                        const newElement = document.createElement(tagType);

                        try {
                            const fragment = range.extractContents();
                            newElement.appendChild(fragment);
                            range.insertNode(newElement);

                            selection.removeAllRanges();
                            const newRange = document.createRange();
                            newRange.selectNodeContents(newElement);
                            selection.addRange(newRange);

                            onFormatText(`formatAs${tagType}`);
                            updateActiveFormats();
                            return;
                        } catch (e) {
                            console.error("Error applying format:", e);
                        }
                    }
                }
            }
        }

        // If no text is selected or there was an error, default to changing the whole section
        onTypeChange(tagType);
    };

    // Modify formatList to better handle list items with headings/paragraphs
    const formatList = (type: 'ul' | 'ol') => {
        const command = type === 'ul' ? 'insertUnorderedList' : 'insertOrderedList';

        // Check if we have selected text
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const selectedText = range.toString();

            if (selectedText) {
                // If text is selected, convert just that text to a list
                execCommand(command);
                updateActiveFormats();
                onFormatText(command);
                return;
            }
        }

        // If no text is selected, convert the whole section
        execCommand(command);

        // Update section type only if the section isn't already this type
        if (sectionType !== type) {
            onTypeChange(type);
        }

        onFormatText(command);
        updateActiveFormats();
    };

    // Format text functions
    const formatBold = () => {
        execCommand('bold');
        onFormatText('bold');
    };

    const formatItalic = () => {
        execCommand('italic');
        onFormatText('italic');
    };

    const formatUnderline = () => {
        execCommand('underline');
        onFormatText('underline');
    };

    const formatLink = () => {
        const url = prompt('Nhập đường dẫn URL:', 'https://');
        if (url) {
            execCommand('createLink', false, url);
            onFormatText('createLink');
        }
    };

    const formatColor = () => {
        const color = prompt('Nhập mã màu (ví dụ: red, #FF0000):', '#3B82F6');
        if (color) {
            execCommand('foreColor', false, color);
            onFormatText('foreColor');
        }
    };

    const formatClear = () => {
        execCommand('removeFormat');
        onFormatText('removeFormat');
    };

    // Text alignment functions
    const formatAlign = (alignment: 'left' | 'center' | 'right' | 'justify') => {
        const command = `justify${alignment}`;
        execCommand(command);
        onFormatText(command);
    };

    // Blockquote function
    const formatBlockquote = () => {
        if (sectionType === 'blockquote') {
            onTypeChange('p');
        } else {
            onTypeChange('blockquote');
        }
        onFormatText('blockquote');
    };

    // Table creation
    const insertTable = (rows: number, cols: number) => {
        let tableHTML = '<table class="border-collapse border border-gray-300 w-full mb-4">';

        // Create header row
        tableHTML += '<thead class="bg-gray-100"><tr>';
        for (let j = 0; j < cols; j++) {
            tableHTML += '<th class="border border-gray-300 p-2">Tiêu đề</th>';
        }
        tableHTML += '</tr></thead><tbody>';

        // Create table body
        for (let i = 0; i < rows - 1; i++) {
            tableHTML += '<tr>';
            for (let j = 0; j < cols; j++) {
                tableHTML += '<td class="border border-gray-300 p-2">Nội dung</td>';
            }
            tableHTML += '</tr>';
        }

        tableHTML += '</tbody></table>';

        insertHtml(tableHTML);
        setShowTableOptions(false);
        onFormatText('insertTable');
    };

    return (
        <div className="bg-gray-50 p-2 border-b border-gray-300 flex flex-wrap gap-1">
            {/* Section type selector with Vietnamese labels */}
            <select
                value={activeFormats.heading || sectionType}
                onChange={(e) => formatHeadingOrParagraph(e.target.value as EditorSection['type'])}
                className="px-2 py-1 border border-gray-300 rounded text-sm bg-white mr-2"
                aria-label="Kiểu đoạn văn"
            >
                <option value="p">Đoạn văn</option>
                <option value="h1">Tiêu đề 1</option>
                <option value="h2">Tiêu đề 2</option>
                <option value="h3">Tiêu đề 3</option>
                <option value="h4">Tiêu đề 4</option>
                <option value="h5">Tiêu đề 5</option>
                <option value="h6">Tiêu đề 6</option>
                <option value="blockquote">Trích dẫn</option>
            </select>

            {/* Text formatting buttons with active states */}
            <div className="flex border border-gray-300 rounded overflow-hidden">
                <button
                    onClick={formatBold}
                    className={`px-2 py-1 hover:bg-gray-200 ${activeFormats.bold ? 'bg-blue-100' : 'bg-white'}`}
                    title="In đậm"
                >
                    <span className="font-bold">B</span>
                </button>
                <button
                    onClick={formatItalic}
                    className={`px-2 py-1 hover:bg-gray-200 border-l border-gray-300 ${activeFormats.italic ? 'bg-blue-100' : 'bg-white'}`}
                    title="In nghiêng"
                >
                    <span className="italic">I</span>
                </button>
                <button
                    onClick={formatUnderline}
                    className={`px-2 py-1 hover:bg-gray-200 border-l border-gray-300 ${activeFormats.underline ? 'bg-blue-100' : 'bg-white'}`}
                    title="Gạch chân"
                >
                    <span className="underline">U</span>
                </button>
            </div>

            {/* Lists with active states */}
            <div className="flex border border-gray-300 rounded overflow-hidden">
                <button
                    onClick={() => formatList('ul')}
                    className={`px-2 py-1 hover:bg-gray-200 ${activeFormats.list === 'ul' ? 'bg-blue-100' : 'bg-white'}`}
                    title="Danh sách có dấu chấm"
                >
                    <ListBulletIcon className="h-4 w-4" />
                </button>
                <button
                    onClick={() => formatList('ol')}
                    className={`px-2 py-1 hover:bg-gray-200 border-l border-gray-300 ${activeFormats.list === 'ol' ? 'bg-blue-100' : 'bg-white'}`}
                    title="Danh sách có số thứ tự"
                >
                    <DocumentTextIcon className="h-4 w-4" />
                </button>
            </div>

            {/* Text alignment options with active states */}
            <div className="flex border border-gray-300 rounded overflow-hidden">
                <button
                    onClick={() => formatAlign('left')}
                    className={`px-2 py-1 hover:bg-gray-200 ${activeFormats.alignment === 'left' ? 'bg-blue-100' : 'bg-white'}`}
                    title="Canh trái"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h10M4 18h14" />
                    </svg>
                </button>
                <button
                    onClick={() => formatAlign('center')}
                    className={`px-2 py-1 hover:bg-gray-200 border-l border-gray-300 ${activeFormats.alignment === 'center' ? 'bg-blue-100' : 'bg-white'}`}
                    title="Canh giữa"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M7 12h10M6 18h12" />
                    </svg>
                </button>
                <button
                    onClick={() => formatAlign('right')}
                    className={`px-2 py-1 hover:bg-gray-200 border-l border-gray-300 ${activeFormats.alignment === 'right' ? 'bg-blue-100' : 'bg-white'}`}
                    title="Canh phải"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M10 12h10M6 18h14" />
                    </svg>
                </button>
                <button
                    onClick={() => formatAlign('justify')}
                    className={`px-2 py-1 hover:bg-gray-200 border-l border-gray-300 ${activeFormats.alignment === 'justify' ? 'bg-blue-100' : 'bg-white'}`}
                    title="Canh đều"
                >
                    <ArrowsRightLeftIcon className="h-4 w-4" />
                </button>
            </div>

            {/* Additional formatting */}
            <button
                onClick={formatLink}
                className="px-2 py-1 hover:bg-gray-200 bg-white border border-gray-300 rounded"
                title="Chèn liên kết"
            >
                <LinkIcon className="h-4 w-4" />
            </button>

            <button
                onClick={formatBlockquote}
                className={`px-2 py-1 hover:bg-gray-200 border border-gray-300 rounded ${sectionType === 'blockquote' ? 'bg-blue-100' : 'bg-white'}`}
                title="Trích dẫn"
            >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
            </button>

            {/* Table insertion with dropdown */}
            <div className="relative">
                <button
                    onClick={() => setShowTableOptions(!showTableOptions)}
                    className="px-2 py-1 hover:bg-gray-200 bg-white border border-gray-300 rounded"
                    title="Chèn bảng"
                >
                    <TableCellsIcon className="h-4 w-4" />
                </button>

                {showTableOptions && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 shadow-lg rounded-md z-10 p-2">
                        <div className="text-xs font-medium mb-1 text-gray-700">Kích thước bảng:</div>
                        <div className="grid grid-cols-3 gap-1">
                            {[2, 3, 4].map(rows => (
                                [2, 3, 4].map(cols => (
                                    <button
                                        key={`${rows}x${cols}`}
                                        onClick={() => insertTable(rows, cols)}
                                        className="px-2 py-1 hover:bg-blue-100 text-xs border border-gray-200 rounded"
                                    >
                                        {rows}x{cols}
                                    </button>
                                ))
                            ))}
                        </div>
                        <div className="mt-2 pt-1 border-t border-gray-200">
                            <button
                                onClick={() => {
                                    const rows = prompt('Số hàng:', '3');
                                    const cols = prompt('Số cột:', '3');
                                    if (rows && cols) {
                                        insertTable(parseInt(rows), parseInt(cols));
                                    }
                                }}
                                className="w-full text-center text-xs text-blue-600 hover:text-blue-800 py-1"
                            >
                                Tùy chỉnh...
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <button
                onClick={formatColor}
                className="px-2 py-1 hover:bg-gray-200 bg-white border border-gray-300 rounded flex items-center"
                title="Màu chữ"
            >
                <PaintBrushIcon className="h-4 w-4" />
            </button>

            <button
                onClick={formatClear}
                className="px-2 py-1 hover:bg-gray-200 bg-white border border-gray-300 rounded flex items-center ml-auto"
                title="Xóa định dạng"
            >
                <TrashIcon className="h-4 w-4 text-red-500" />
            </button>
        </div>
    );
};

export default EditorToolbar;
