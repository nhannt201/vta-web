import React, { useRef, useEffect } from 'react';
import { EditorSection } from './index';
import { execCommand } from './utils';

interface ContentSectionProps {
    section: EditorSection;
    isActive: boolean;
    onClick: () => void;
    onChange: (content: string) => void;
    readOnly?: boolean;
    placeholder?: string;
}

const ContentSection: React.FC<ContentSectionProps> = ({
    section,
    isActive,
    onClick,
    onChange,
    readOnly = false,
    placeholder = 'Nhập nội dung...'
}) => {
    const contentRef = useRef<HTMLDivElement>(null);

    // Update div content when section content changes
    useEffect(() => {
        if (contentRef.current && contentRef.current.innerHTML !== section.content) {
            contentRef.current.innerHTML = section.content || '';
        }
    }, [section.content]);

    // Initialize or fix list content if needed
    useEffect(() => {
        if (contentRef.current && (section.type === 'ul' || section.type === 'ol')) {
            // Check if the content already has proper list structure
            if (!contentRef.current.querySelector('li') && contentRef.current.textContent?.trim()) {
                // Convert plain text to list items
                const textContent = contentRef.current.textContent || '';
                contentRef.current.innerHTML = `<li>${textContent}</li>`;
                onChange(contentRef.current.innerHTML);
            } else if (!contentRef.current.innerHTML.trim()) {
                // Initialize empty list with a list item
                contentRef.current.innerHTML = '<li></li>';
                onChange(contentRef.current.innerHTML);
            }
        }
    }, [section.type, onChange]);

    // Apply the correct element styling based on type
    const getElementStyle = () => {
        // Note: These styles will be supplemented by EditorStyles.css for consistent 
        // heading appearances within list items
        switch (section.type) {
            case 'h1':
                return 'text-3xl font-bold mb-4';
            case 'h2':
                return 'text-2xl font-bold mb-3';
            case 'h3':
                return 'text-xl font-bold mb-2';
            case 'h4':
                return 'text-lg font-bold mb-2';
            case 'h5':
                return 'text-base font-bold mb-2';
            case 'h6':
                return 'text-sm font-bold mb-2';
            case 'p':
                return 'text-base mb-4';
            case 'ul':
                return 'list-disc pl-5 mb-4';
            case 'ol':
                return 'list-decimal pl-5 mb-4';
            case 'blockquote':
                return 'pl-4 border-l-4 border-gray-300 italic text-gray-700 mb-4';
            default:
                return 'text-base mb-4';
        }
    };

    // Check if content is empty for placeholder logic
    const isEmpty = () => {
        return !section.content || section.content.trim() === '' ||
            (section.content === '<li></li>' && (section.type === 'ul' || section.type === 'ol'));
    };

    // Handle content changes
    const handleInput = () => {
        if (contentRef.current) {
            // For lists, make sure we always have at least one list item
            if ((section.type === 'ul' || section.type === 'ol') &&
                !contentRef.current.querySelector('li')) {
                contentRef.current.innerHTML = '<li></li>';
            }

            onChange(contentRef.current.innerHTML);
        }
    };

    // Handle keyboard shortcuts
    const handleKeyDown = (e: React.KeyboardEvent) => {
        // Handle tab in lists for indentation
        if (e.key === 'Tab' && (section.type === 'ul' || section.type === 'ol')) {
            e.preventDefault();
            if (e.shiftKey) {
                execCommand('outdent');
            } else {
                execCommand('indent');
            }
            return;
        }

        // Handle enter in lists
        if (e.key === 'Enter' && !e.shiftKey && (section.type === 'ul' || section.type === 'ol')) {
            // Let browser handle this naturally for lists
            return;
        }

        // Handle shift+enter for linebreak
        if (e.key === 'Enter' && e.shiftKey) {
            e.preventDefault();
            execCommand('insertHTML', false, '<br>');
        }
    };

    return (
        <div
            ref={contentRef}
            className={`${getElementStyle()} ${isActive && !readOnly ? 'ring-2 ring-blue-500 rounded p-1' : ''}
                ${readOnly ? '' : 'hover:bg-blue-50 cursor-text'}
                ${isEmpty() && !isActive ? 'min-h-[1em]' : ''}`}
            contentEditable={isActive && !readOnly}
            onInput={handleInput}
            onClick={onClick}
            onKeyDown={handleKeyDown}
            data-section-type={section.type}
            suppressContentEditableWarning={true}
            data-placeholder={isEmpty() ? placeholder : ''}
            style={{
                position: 'relative',
            }}
        >
        </div>
    );
};

// Add CSS for placeholder support and proper list rendering
const styleEl = typeof document !== 'undefined' ? document.createElement('style') : null;
if (styleEl) {
    styleEl.innerHTML = `
        [contenteditable][data-placeholder]:empty:before {
            content: attr(data-placeholder);
            color: #94a3b8;
            font-style: italic;
            pointer-events: none;
        }
        
        /* List styling for contenteditable */
        [data-section-type="ul"] {
            list-style-type: disc !important;
            padding-left: 1.5rem !important;
        }
        
        [data-section-type="ul"] li {
            display: list-item !important;
            list-style-type: disc !important;
            margin-left: 1em !important;
        }
        
        [data-section-type="ol"] {
            list-style-type: decimal !important;
            padding-left: 1.5rem !important;
        }
        
        [data-section-type="ol"] li {
            display: list-item !important;
            list-style-type: decimal !important;
            margin-left: 1em !important;
        }
        
        [contenteditable] ul {
            list-style-type: disc !important;
            padding-left: 1em !important;
        }
        
        [contenteditable] ol {
            list-style-type: decimal !important;
            padding-left: 1em !important;
        }
        
        [contenteditable] li {
            display: list-item !important;
        }
    `;
    document.head.appendChild(styleEl);
}

export default ContentSection;
