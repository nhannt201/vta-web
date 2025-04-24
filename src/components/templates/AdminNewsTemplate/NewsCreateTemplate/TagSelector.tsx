import React, { useState, useCallback, useEffect } from 'react';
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

    // Fetch selected tags on component mount
    useEffect(() => {
        const fetchSelectedTags = async () => {
            if (selectedTags.length === 0) {
                setSelectedTagEntities([]);
                return;
            }

            try {
                const promises = selectedTags.map(async (tagId) => {
                    // Look for the tag in our existing options first
                    const existingTag = tagOptions.find(tag => tag.value === tagId);
                    if (existingTag) return existingTag;

                    // If not found, fetch specific tag details
                    try {
                        const response = await getTags(null, 1, 100);
                        const foundTag = response?.data.find(tag => tag.documentId === tagId);
                        if (foundTag) {
                            return { value: foundTag.documentId, label: foundTag.name };
                        }
                        return null;
                    } catch (error) {
                        console.error('Error fetching specific tag:', error);
                        return null;
                    }
                });

                const results = await Promise.all(promises);
                const validResults = results.filter(tag => tag !== null) as TagOption[];
                setSelectedTagEntities(validResults);
            } catch (error) {
                console.error('Error fetching selected tags:', error);
            }
        };

        fetchSelectedTags();
    }, [selectedTags, tagOptions]);

    // Create the debounced function outside useCallback
    const performSearch = debounce(async (searchTerm: string, setters: {
        setSearchResults: React.Dispatch<React.SetStateAction<TagOption[]>>,
        setInputError: React.Dispatch<React.SetStateAction<string | undefined>>,
        setIsLoading: React.Dispatch<React.SetStateAction<boolean>>,
        setTagOptions: React.Dispatch<React.SetStateAction<TagOption[]>>
    }) => {
        const { setSearchResults, setInputError, setIsLoading, setTagOptions } = setters;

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
                setTagOptions(prev => {
                    // Merge with existing options, avoiding duplicates
                    const existingIds = new Set(prev.map(t => t.value));
                    const newOptions = options.filter(opt => !existingIds.has(opt.value));
                    return [...prev, ...newOptions];
                });
                setInputError(undefined);
            }
        } catch (error) {
            console.error('Error searching tags:', error);
            setInputError('Không thể tìm kiếm tags. Vui lòng thử lại sau.');
        } finally {
            setIsLoading(false);
        }
    }, 300);

    // Debounced search function to avoid too many API calls
    const debouncedSearch = useCallback((searchTerm: string) => {
        performSearch(searchTerm, {
            setSearchResults,
            setInputError,
            setIsLoading,
            setTagOptions
        });
    }, [performSearch, setSearchResults, setInputError, setIsLoading, setTagOptions]);

    // Clean up the debounced function on component unmount
    useEffect(() => {
        return () => {
            performSearch.cancel();
        };
    }, [performSearch]);

    useEffect(() => {
        debouncedSearch(searchInput);

        // If search input is empty, close dropdown
        if (!searchInput) {
            setDropdownOpen(false);
        } else if (searchInput.length >= 2) {
            setDropdownOpen(true);
        }
    }, [searchInput, debouncedSearch]);

    // Handle new tag creation
    const handleCreateTag = async () => {
        if (!searchInput.trim()) {
            setInputError('Vui lòng nhập tên tag');
            return;
        }

        setIsCreatingTag(true);
        try {
            // Check if tag already exists
            const existingTag = searchResults.find(
                tag => tag.label.toLowerCase() === searchInput.toLowerCase()
            );

            if (existingTag) {
                // If tag exists but not selected, select it
                if (!selectedTags.includes(existingTag.value)) {
                    handleTagSelect(existingTag.value);
                }
            } else {
                // Create new tag
                const response = await createTag(searchInput.trim());
                if (response?.data) {
                    const newTag = {
                        value: response.data.documentId,
                        label: response.data.name
                    };

                    // Add to options and select it
                    setTagOptions(prev => [...prev, newTag]);
                    handleTagSelect(newTag.value);
                }
            }

            // Clear search input and errors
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
        const newSelection = selectedTags.includes(tagId)
            ? selectedTags // Don't change if already selected
            : [...selectedTags, tagId]; // Add if not selected

        onChange(newSelection);
    };

    // Handle tag removal
    const handleTagRemove = (tagId: string) => {
        const newSelection = selectedTags.filter(id => id !== tagId);
        onChange(newSelection);
    };

    // Handle input key events
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleCreateTag();
        } else if (e.key === 'Escape') {
            setDropdownOpen(false);
        } else if (e.key === ',' || e.key === ';') {
            e.preventDefault();
            if (searchInput.trim()) {
                handleCreateTag();
            }
        }
    };

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchInput(e.target.value);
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

            {/* Search input and add button - Stacked layout */}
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
