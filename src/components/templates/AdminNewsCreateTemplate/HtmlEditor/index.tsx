'use client';
import React, { useState, useRef, useEffect } from 'react';
import EditorToolbar from './EditorToolbar';
import ContentSection from './ContentSection';
import {
    PlusCircleIcon,
    ArrowUpIcon,
    ArrowDownIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
// Import the new CSS file
import './EditorStyles.css';

export interface EditorSection {
    id: string;
    type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'ul' | 'ol' | 'blockquote' | 'table';
    content: string;
}

interface HtmlEditorProps {
    initialContent: string;
    onChange: (html: string) => void;
    previewMode?: boolean;
}

const HtmlEditor: React.FC<HtmlEditorProps> = ({
    initialContent,
    onChange,
    previewMode = false,
}) => {
    const [sections, setSections] = useState<EditorSection[]>([
        { id: '1', type: 'h1', content: 'Tiêu đề bài viết' },
        { id: '2', type: 'p', content: 'Nội dung của bài viết...' },
    ]);
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const [hoverControlId, setHoverControlId] = useState<string | null>(null);
    const editorRef = useRef<HTMLDivElement>(null);

    // Update parent component with HTML content whenever sections change
    useEffect(() => {
        const html = generateHtml();
        onChange(html);
    }, [sections, onChange]);

    // Generate HTML from sections
    const generateHtml = (): string => {
        return sections
            .map((section) => {
                return `<${section.type}>${section.content}</${section.type}>`;
            })
            .join('\n');
    };

    // Check if a section is empty (contains only whitespace or HTML tags with no text)
    const isSectionEmpty = (content: string): boolean => {
        // Remove HTML tags and trim whitespace
        const textContent = content.replace(/<[^>]*>/g, '').trim();
        return textContent === '';
    };

    // Update content of a section
    const updateSectionContent = (id: string, content: string) => {
        setSections((prev) =>
            prev.map((section) =>
                section.id === id ? { ...section, content } : section
            )
        );
    };

    // Update type of a section
    const updateSectionType = (id: string, type: EditorSection['type']) => {
        setSections((prev) =>
            prev.map((section) => {
                if (section.id !== id) return section;

                // Initialize proper content for lists
                let newContent = section.content;

                // If changing to a list and content is empty or not already formatted as a list
                if ((type === 'ul' || type === 'ol') &&
                    (!section.content.trim() || !section.content.includes('<li>'))) {
                    // If there's content, wrap it in list items
                    if (section.content.trim()) {
                        // Split content by line breaks and wrap each in li tags
                        const lines = section.content.split(/<br\s*\/?>/);
                        newContent = lines.map(line => `<li>${line}</li>`).join('');
                    } else {
                        // Empty content, add a single list item
                        newContent = '<li></li>';
                    }
                }

                return { ...section, type, content: newContent };
            })
        );
    };

    // Check and clean up empty sections
    const cleanupEmptySections = () => {
        if (sections.length <= 1) return; // Always keep at least one section

        const nonEmptySections = sections.filter(
            section => !isSectionEmpty(section.content) || section.id === activeSection
        );

        // If we filtered out everything, keep one section
        if (nonEmptySections.length === 0) {
            nonEmptySections.push(sections[0]);
        }

        if (nonEmptySections.length !== sections.length) {
            setSections(nonEmptySections);
        }
    };

    // Add a new section
    const addSection = (position: number, type: EditorSection['type'] = 'p') => {
        cleanupEmptySections();

        const newId = Date.now().toString();
        const newContent = (type === 'ul' || type === 'ol') ? '<li></li>' : '';

        const newSection: EditorSection = {
            id: newId,
            type,
            content: newContent,
        };

        const newSections = [...sections];
        newSections.splice(position + 1, 0, newSection);
        setSections(newSections);

        // Set the newly added section as active
        setTimeout(() => setActiveSection(newId), 100);
    };

    // Remove a section
    const removeSection = (id: string) => {
        // Prevent removing if only one section remains
        if (sections.length <= 1) return;

        setSections((prev) => prev.filter((section) => section.id !== id));
        setActiveSection(null);
    };

    // Move section up
    const moveSectionUp = (id: string) => {
        cleanupEmptySections();

        const index = sections.findIndex((section) => section.id === id);
        if (index <= 0) return;

        const newSections = [...sections];
        const temp = newSections[index];
        newSections[index] = newSections[index - 1];
        newSections[index - 1] = temp;
        setSections(newSections);
    };

    // Move section down
    const moveSectionDown = (id: string) => {
        cleanupEmptySections();

        const index = sections.findIndex((section) => section.id === id);
        if (index >= sections.length - 1) return;

        const newSections = [...sections];
        const temp = newSections[index];
        newSections[index] = newSections[index + 1];
        newSections[index + 1] = temp;
        setSections(newSections);
    };

    // Handle activation of a section
    const handleActivateSection = (id: string) => {
        if (!previewMode) {
            // Clean up empty sections when switching sections
            if (activeSection !== null && activeSection !== id) {
                cleanupEmptySections();
            }

            setActiveSection(id);
        }
    };

    // Handle click outside sections to deactivate
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                editorRef.current &&
                !editorRef.current.contains(event.target as Node)
            ) {
                cleanupEmptySections();
                setActiveSection(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeSection, sections]);

    // Handle copy to clipboard
    const handleCopyHtml = () => {
        const html = generateHtml();
        navigator.clipboard.writeText(html);
        alert('HTML copied to clipboard!');
    };

    return (
        <div className="border border-gray-300 rounded-lg" ref={editorRef}>
            {/* Editor toolbar */}
            {!previewMode && activeSection && (
                <EditorToolbar
                    sectionId={activeSection}
                    sectionType={sections.find(s => s.id === activeSection)?.type || 'p'}
                    onTypeChange={(type: EditorSection['type']) => updateSectionType(activeSection, type)}
                    onFormatText={(formatCommand: string) => {
                        console.log(`Format text: ${formatCommand}`);
                    }}
                />
            )}

            {/* Editor content - add the html-editor-content class */}
            <div className={`p-4 min-h-[500px] html-editor-content ${previewMode ? 'prose max-w-none' : ''}`}>
                {sections.map((section, index) => (
                    <div key={section.id} className="relative group mb-8">
                        <ContentSection
                            section={section}
                            isActive={activeSection === section.id}
                            onClick={() => handleActivateSection(section.id)}
                            onChange={(content: string) => updateSectionContent(section.id, content)}
                            readOnly={previewMode}
                            placeholder={
                                section.type === 'h1' ? 'Tiêu đề bài viết...' :
                                    section.type === 'h2' ? 'Tiêu đề phần...' :
                                        (section.type === 'ul' || section.type === 'ol') ? 'Danh sách...' :
                                            'Nhập nội dung...'
                            }
                        />

                        {/* Section controls positioned correctly */}
                        {!previewMode && (
                            <div className="absolute left-2/2 transform -translate-x-1/2 -bottom-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">

                                <div
                                    className={`absolute right-0 bottom-0 flex flex-row items-center bg-white border border-gray-200 rounded-md shadow-sm p-1 space-x-1
                                    ${(activeSection === section.id || hoverControlId === section.id)
                                            ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} 
                                    transition-opacity`}
                                    onMouseEnter={() => setHoverControlId(section.id)}
                                    onMouseLeave={() => setHoverControlId(null)}
                                >
                                    <button
                                        onClick={() => moveSectionUp(section.id)}
                                        disabled={index === 0}
                                        className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
                                        title="Di chuyển lên"
                                    >
                                        <ArrowUpIcon className="h-4 w-4 text-gray-600" />
                                    </button>
                                    <button
                                        onClick={() => moveSectionDown(section.id)}
                                        disabled={index === sections.length - 1}
                                        className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
                                        title="Di chuyển xuống"
                                    >
                                        <ArrowDownIcon className="h-4 w-4 text-gray-600" />
                                    </button>
                                    <button
                                        onClick={() => removeSection(section.id)}
                                        disabled={sections.length <= 1}
                                        className="p-1 rounded hover:bg-red-100 disabled:opacity-30 disabled:cursor-not-allowed"
                                        title="Xóa phần này"
                                    >
                                        <TrashIcon className="h-4 w-4 text-red-500" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Add section button */}
                        {!previewMode && (
                            <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <button
                                    onClick={() => addSection(index)}
                                    className="p-1 bg-white rounded-full border border-gray-300 hover:bg-gray-100 shadow-sm"
                                    title="Thêm phần mới"
                                >
                                    <PlusCircleIcon className="h-5 w-5 text-blue-500" />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Bottom toolbar */}
            {!previewMode && (
                <div className="border-t border-gray-300 p-3 bg-gray-50 flex justify-between items-center">
                    <button
                        onClick={() => addSection(sections.length - 1)}
                        className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 text-sm font-medium flex items-center"
                    >
                        <PlusCircleIcon className="h-4 w-4 mr-1" />
                        Thêm phần
                    </button>
                    <button
                        onClick={handleCopyHtml}
                        className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-sm"
                    >
                        Sao chép HTML
                    </button>
                </div>
            )}
        </div>
    );
};

export default HtmlEditor;