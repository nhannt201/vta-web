import React, { useState, useEffect, useRef } from 'react';
import { XCircleIcon, PlusIcon, TagIcon } from '@heroicons/react/24/outline';
import debounce from 'lodash/debounce';
import { getTags, createTag } from '@/actions/tagActions';

interface TagSelectorProps {
    selectedTags: string[];
    onChange: (tagIds: string[]) => void;
    label?: string;
    required?: boolean;
    helpText?: string;
}

interface TagOption {
    value: string;
    label: string;
}

const TagSelector: React.FC<TagSelectorProps> = ({
    selectedTags,
    onChange,
    label,
    required = false,
    helpText,
}) => {
    const [searchInput, setSearchInput] = useState('');
    const [isCreatingTag, setIsCreatingTag] = useState(false);
    const [searchResults, setSearchResults] = useState<TagOption[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [tagOptions, setTagOptions] = useState<TagOption[]>([]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [selectedTagEntities, setSelectedTagEntities] = useState<TagOption[]>([]);
    const [inputError, setInputError] = useState<string | undefined>(undefined);

    // Use useRef to store the debounced function so it doesn't get recreated
    const debouncedSearchRef = useRef<ReturnType<typeof debounce> | null>(null);

    // Initialize the debounced search function once
    useEffect(() => {
        debouncedSearchRef.current = debounce(async (searchTerm: string) => {
            if (!searchTerm || searchTerm.length < 2) {
                setSearchResults([]);
                setInputError(undefined);
                return;
            }

            setIsLoading(true);
            try {
                const response = await getTags(searchTerm, 1, 10);
                if (response?.data) {
                    const options = response.data.map(tag => ({
                        value: tag.documentId,
                        label: tag.name
                    }));

                    setSearchResults(options);

                    // Add new options to the existing options list
                    setTagOptions(prev => {
                        const existingIds = new Set(prev.map(t => t.value));
                        const newOptions = options.filter(opt => !existingIds.has(opt.value));
                        return [...prev, ...newOptions];
                    });
                }
            } catch (error) {
                console.error('Error searching tags:', error);
                setInputError('Không thể tìm kiếm tags. Vui lòng thử lại sau.');
            } finally {
                setIsLoading(false);
            }
        }, 500);

        // Clean up the debounced function on component unmount
        return () => {
            debouncedSearchRef.current?.cancel();
        };
    }, []);

    // Fetch and populate selected tags data
    useEffect(() => {
        const fetchSelectedTags = async () => {
            if (!selectedTags.length) {
                setSelectedTagEntities([]);
                return;
            }

            // Check if we already have the tags in our options
            const knownTags = selectedTags
                .map(id => tagOptions.find(tag => tag.value === id))
                .filter(Boolean) as TagOption[];

            // If we have all tags in our options, no need to fetch
            if (knownTags.length === selectedTags.length) {
                setSelectedTagEntities(knownTags);
                return;
            }

            // For unknown tags, fetch them
            try {
                const unknownTagIds = selectedTags.filter(
                    id => !tagOptions.some(tag => tag.value === id)
                );

                if (unknownTagIds.length > 0) {
                    const response = await getTags(null, 1, 100);
                    if (response?.data) {
                        const fetchedTags = response.data
                            .filter(tag => unknownTagIds.includes(tag.documentId))
                            .map(tag => ({
                                value: tag.documentId,
                                label: tag.name
                            }));

                        // Add new tags to options
                        setTagOptions(prev => [...prev, ...fetchedTags]);

                        // Update selected entities
                        setSelectedTagEntities([...knownTags, ...fetchedTags]);
                    }
                } else {
                    setSelectedTagEntities(knownTags);
                }
            } catch (error) {
                console.error('Error fetching selected tags:', error);
            }
        };

        fetchSelectedTags();
    }, [selectedTags, tagOptions]);

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchInput(value);

        if (value.length >= 2) {
            debouncedSearchRef.current?.(value);
            setDropdownOpen(true);
        } else {
            setDropdownOpen(false);
            setSearchResults([]);
        }
    };

    // Handle tag creation
    const handleCreateTag = async () => {
        const trimmedInput = searchInput.trim();
        if (!trimmedInput) {
            setInputError('Vui lòng nhập tên tag');
            return;
        }

        setIsCreatingTag(true);
        try {
            // Check if tag already exists in current search results
            const existingTag = searchResults.find(
                tag => tag.label.toLowerCase() === trimmedInput.toLowerCase()
            );

            if (existingTag) {
                // If tag exists but not selected, select it
                if (!selectedTags.includes(existingTag.value)) {
                    handleTagSelect(existingTag.value);
                }
            } else {
                // Create new tag
                const response = await createTag(trimmedInput);
                if (response?.data) {
                    const newTag = {
                        value: response.data.documentId,
                        label: response.data.name
                    };

                    setTagOptions(prev => [...prev, newTag]);
                    handleTagSelect(newTag.value);
                }
            }

            setSearchInput('');
            setInputError(undefined);
            setDropdownOpen(false);
        } catch (error) {
            console.error('Error creating tag:', error);
            setInputError('Không thể tạo tag. Vui lòng thử lại sau.');
        } finally {
            setIsCreatingTag(false);
        }
    };

    // Handle tag selection
    const handleTagSelect = (tagId: string) => {
        if (!selectedTags.includes(tagId)) {
            onChange([...selectedTags, tagId]);
        }
    };

    // Handle tag removal
    const handleTagRemove = (tagId: string) => {
        onChange(selectedTags.filter(id => id !== tagId));
    };

    // Handle keyboard events
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        switch (e.key) {
            case 'Enter':
                e.preventDefault();
                handleCreateTag();
                break;
            case 'Escape':
                setDropdownOpen(false);
                break;
            case ',':
            case ';':
                e.preventDefault();
                if (searchInput.trim()) {
                    handleCreateTag();
                }
                break;
        }
    };

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            {/* Selected tags display */}
            <div className="flex flex-wrap gap-2 mb-2 min-h-[32px] border-b border-gray-200 pb-3">
                {selectedTagEntities.length > 0 ? (
                    selectedTagEntities.map(tag => (
                        <span
                            key={tag.value}
                            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 transition-colors hover:bg-blue-200"
                        >
                            <TagIcon className="h-3 w-3 mr-1" />
                            {tag.label}
                            <button
                                type="button"
                                onClick={() => handleTagRemove(tag.value)}
                                className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full hover:bg-blue-300 hover:text-blue-900"
                                aria-label={`Remove tag ${tag.label}`}
                            >
                                <XCircleIcon className="h-3 w-3" />
                            </button>
                        </span>
                    ))
                ) : (
                    <span className="text-gray-500 text-sm">Chưa có tag nào được chọn</span>
                )}
            </div>

            {/* Search input and add button */}
            <div className="relative">
                <div className="flex flex-col gap-2">
                    <div className="relative w-full">
                        <input
                            type="text"
                            id="tag-search"
                            name="tag-search"
                            value={searchInput}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                            onFocus={() => searchInput.length >= 2 && setDropdownOpen(true)}
                            placeholder="Tìm kiếm hoặc thêm tag mới..."
                            className={`w-full h-10 px-3 py-2 border ${inputError ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:z-10`}
                        />
                        {inputError && <p className="mt-1 text-sm text-red-500">{inputError}</p>}
                    </div>

                    <button
                        type="button"
                        onClick={handleCreateTag}
                        disabled={isCreatingTag || !searchInput.trim()}
                        className={`
                            inline-flex items-center justify-center px-4 py-2 h-10
                            border border-gray-300 rounded-md text-xs
                            ${isCreatingTag || !searchInput.trim()
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }
                            transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500
                        `}
                    >
                        {isCreatingTag ? (
                            <div className="flex items-center">
                                <svg className="animate-spin -ml-0.5 mr-1.5 h-3 w-3 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>Đang thêm...</span>
                            </div>
                        ) : (
                            <div className="flex items-center">
                                <PlusIcon className="h-3 w-3 mr-1" />
                                <span>Thêm tag</span>
                            </div>
                        )}
                    </button>
                </div>

                {/* Search results dropdown */}
                {dropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base overflow-auto focus:outline-none sm:text-sm border border-gray-200">
                        {isLoading ? (
                            <div className="px-4 py-3 text-sm text-gray-500 flex items-center">
                                <svg className="animate-spin h-4 w-4 mr-2 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Đang tìm kiếm...
                            </div>
                        ) : searchResults.length > 0 ? (
                            searchResults.map(tag => (
                                <div
                                    key={tag.value}
                                    onClick={() => {
                                        handleTagSelect(tag.value);
                                        setSearchInput('');
                                        setDropdownOpen(false);
                                    }}
                                    className={`cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-gray-100 ${selectedTags.includes(tag.value) ? 'bg-blue-50' : ''
                                        }`}
                                >
                                    <div className="flex items-center">
                                        <TagIcon className="h-4 w-4 mr-2 text-gray-400" />
                                        <span className="block truncate">{tag.label}</span>
                                    </div>
                                    {selectedTags.includes(tag.value) && (
                                        <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-blue-600">
                                            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </span>
                                    )}
                                </div>
                            ))
                        ) : searchInput.length >= 2 ? (
                            <div className="px-4 py-3 text-sm text-gray-500 flex items-center">
                                <span className="mr-2">🔍</span>
                                Không tìm thấy tag. Nhấn &lsquo;Thêm tag&rsquo; để tạo mới.
                            </div>
                        ) : null}
                    </div>
                )}
            </div>

            {helpText && <p className="mt-2 text-xs text-gray-500">{helpText}</p>}
        </div>
    );
};

export default TagSelector;
