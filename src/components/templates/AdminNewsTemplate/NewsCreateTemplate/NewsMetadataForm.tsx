import React, { useEffect, useState, useCallback } from 'react';
import { FireIcon } from '@heroicons/react/24/outline';
import Select from '@/components/atoms/Select';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import { getCategories } from '@/actions/categoryActions';
import { validateNewsSlug } from '@/actions/newsActions';
import { createSlug } from '@/utils/strapiUtils';
import debounce from 'lodash/debounce';
import TagSelector from './TagSelector';
import { MediaFile } from '@/types/media';

// Constants for SEO optimization
const SEO_TITLE_MAX_LENGTH = 70;
const SEO_EXCERPT_MAX_LENGTH = 160;
const SLUG_MAX_LENGTH = 100;

// Define interface for news data
interface NewsData {
    title: string;
    excerpt: string;
    categoryId: string;
    tagIds: string[];
    isHot: boolean;
    hideAuthor?: boolean;
    hideImage?: boolean;
    image: string;
    imageId?: string;
    slug?: string;
    status?: string;
}

// Define custom change event type
interface CustomChangeEvent {
    name: string;
    value: string | boolean | string[];
}

interface NewsMetadataFormProps {
    newsData: NewsData;
    onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> |
            CustomChangeEvent
    ) => void;
    onTagsSelect?: (tagIds: string[]) => void;
    onValidationChange?: (isValid: boolean) => void;
}

const NewsMetadataForm: React.FC<NewsMetadataFormProps> = ({
    newsData,
    onChange,
    onTagsSelect,
    onValidationChange,
}) => {
    // State for categories and tags
    const [categories, setCategories] = useState<Array<{ value: string; label: string }>>([]);
    const [selectedTags, setSelectedTags] = useState<string[]>(newsData.tagIds || []);
    const [isLoading, setIsLoading] = useState(true);
    const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
    const [slugErrorMessage, setSlugErrorMessage] = useState<string | null>(null);
    const [titleLength, setTitleLength] = useState(newsData.title.length);
    const [excerptLength, setExcerptLength] = useState(newsData.excerpt.length);
    const [titleChanged, setTitleChanged] = useState(false);

    // Fetch categories and tags from Strapi
    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                // Fetch categories
                const categoryResponse = await getCategories();
                if (categoryResponse?.data) {
                    const categoryOptions = categoryResponse.data.map(cat => ({
                        value: cat.documentId,
                        label: cat.name
                    }));
                    setCategories([{ value: '', label: 'Chọn danh mục' }, ...categoryOptions]);
                }
            } catch (error) {
                console.error('Error fetching categories:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    // Immediately update validation state when component mounts
    useEffect(() => {
        const isFormValid =
            newsData.title.trim() !== '' &&
            newsData.excerpt.trim() !== '' &&
            newsData.categoryId !== '' &&
            newsData.imageId !== '' &&
            newsData.slug !== '' &&
            !slugErrorMessage;

        if (onValidationChange) {
            onValidationChange(isFormValid);
        }
    }, [newsData, slugErrorMessage, onValidationChange]);

    // Create a validation state updater function with logging
    const updateValidationState = useCallback(() => {
        const isFormValid =
            newsData.title.trim() !== '' &&
            newsData.excerpt.trim() !== '' &&
            newsData.categoryId !== '' &&
            newsData.imageId !== '' &&
            newsData.slug !== '' &&
            !slugErrorMessage;

        if (onValidationChange) {
            onValidationChange(isFormValid);
        }
    }, [
        newsData.title,
        newsData.excerpt,
        newsData.categoryId,
        newsData.imageId,
        newsData.slug,
        slugErrorMessage,
        onValidationChange
    ]);

    // Create a better debounced validation function with a longer delay for typing fields
    const debouncedValidationUpdate = useCallback(
        debounce(() => {
            updateValidationState();
        }, 800), // Increase debounce time for better typing experience
        [updateValidationState]
    );

    // Separate debouncer for title/content typing with even longer delay
    const debouncedTypingValidation = useCallback(
        debounce(() => {
            updateValidationState();
        }, 1200), // Even longer delay for typing fields
        [updateValidationState]
    );

    // Run validation check when data changes
    useEffect(() => {
        debouncedValidationUpdate();
        return () => {
            debouncedValidationUpdate.cancel();
        };
    }, [
        newsData.title,
        newsData.excerpt,
        newsData.categoryId,
        newsData.imageId,
        newsData.slug,
        slugErrorMessage,
        debouncedValidationUpdate
    ]);

    // Create debounced slug validator with improved error reporting
    const validateSlug = debounce(async (slug: string) => {
        if (!slug) {
            setSlugErrorMessage(null);
            updateValidationState();
            return;
        }

        try {
            const isValid = await validateNewsSlug(slug);
            if (!isValid) {
                setSlugErrorMessage('Slug này đã tồn tại, vui lòng chọn slug khác');
            } else {
                setSlugErrorMessage(null);
            }
            updateValidationState();
        } catch (error) {
            console.error('Error validating slug:', error);
            setSlugErrorMessage('Không thể kiểm tra slug. Vui lòng thử lại sau.');
            updateValidationState();
        }
    }, 500);

    // Debounced slug generation from title
    const updateSlugFromTitle = debounce((title: string) => {
        if (isSlugManuallyEdited || !titleChanged) return;

        const newSlug = createSlug(title);
        if (newSlug) {
            onChange({
                name: 'slug',
                value: newSlug.substring(0, SLUG_MAX_LENGTH)
            });

            // Reset title changed flag
            setTitleChanged(false);

            // Validate the new slug
            validateSlug(newSlug);
        }
    }, 1000);

    // Handle title change with improved validation - optimized to prevent lag
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newTitle = e.target.value;

        // Just update the value immediately without triggering validation
        onChange(e);
        setTitleLength(newTitle.length);

        // Only handle slug update when needed
        if (!isSlugManuallyEdited) {
            setTitleChanged(true);
            // Using the debounced function for slug generation
            updateSlugFromTitle(newTitle);
        }

        // Use the longer debounce for typing validation
        debouncedTypingValidation();
    };

    // Handle slug change with improved validation
    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsSlugManuallyEdited(true);

        // Get input value directly from the event
        const inputValue = e.target.value;

        // Allow direct hyphen input but clean up other characters
        const sanitizedSlug = createSlug(inputValue);
        onChange({
            name: 'slug',
            value: sanitizedSlug
        });

        // Validate the new slug
        validateSlug(sanitizedSlug);

        // Use debounced validation update
        debouncedValidationUpdate();
    };

    // Handle excerpt change with improved validation
    const handleExcerptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e);
        setExcerptLength(e.target.value.length);

        // Use debounced validation update
        debouncedValidationUpdate();
    };

    // Handle tag selection changes
    const handleTagsChange = (tagIds: string[]) => {
        setSelectedTags(tagIds);

        // Update parent component if callback exists
        if (onTagsSelect) {
            onTagsSelect(tagIds);
        }

        // Update form data
        onChange({
            name: 'tagIds',
            value: tagIds
        });
    };

    // Handle image selection with validation update
    const handleImageSelect = (url: string, metadata: MediaFile) => {
        if (!metadata || !metadata.id) return;

        // Use the URL and ID from metadata
        onChange({
            name: 'image',
            value: url
        });

        onChange({
            name: 'imageId',
            value: metadata.id.toString()
        });

        // Use debounced validation update
        debouncedValidationUpdate();
    };

    return (
        <div className="space-y-5">
            {isLoading ? (
                <div className="py-4 text-center">Đang tải dữ liệu...</div>
            ) : (
                <>
                    {/* Title */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                            Tiêu đề <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={newsData.title}
                            onChange={handleTitleChange}
                            required
                            maxLength={SEO_TITLE_MAX_LENGTH}
                            className={`w-full px-3 py-2 border ${!newsData.title.trim() ? 'border-red-300' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                            placeholder="Nhập tiêu đề bài viết"
                        />
                        <p className={`mt-1 text-xs ${titleLength > SEO_TITLE_MAX_LENGTH * 0.9 ? 'text-orange-500' : !newsData.title.trim() ? 'text-red-500' : 'text-gray-500'}`}>
                            {!newsData.title.trim() ? 'Tiêu đề là bắt buộc' : `${titleLength}/${SEO_TITLE_MAX_LENGTH} ký tự - Tiêu đề tốt nhất dưới ${SEO_TITLE_MAX_LENGTH} ký tự để tối ưu SEO`}
                        </p>
                    </div>

                    {/* Slug */}
                    <div>
                        <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-1">
                            Slug <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="slug"
                            name="slug"
                            value={newsData.slug || ''}
                            onChange={handleSlugChange}
                            required
                            maxLength={SLUG_MAX_LENGTH}
                            className={`w-full px-3 py-2 border ${slugErrorMessage ? 'border-red-500' : !newsData.slug ? 'border-red-300' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                            placeholder="Slug URL sẽ được tạo tự động từ tiêu đề"
                        />
                        {slugErrorMessage ? (
                            <p className="mt-1 text-xs text-red-500">{slugErrorMessage}</p>
                        ) : !newsData.slug ? (
                            <p className="mt-1 text-xs text-red-500">Slug là bắt buộc</p>
                        ) : (
                            <p className="mt-1 text-xs text-gray-500">
                                URL thân thiện cho bài viết. {isSlugManuallyEdited ? 'Đã chỉnh sửa thủ công.' : titleChanged ? 'Đang cập nhật...' : 'Tự động tạo từ tiêu đề.'}
                            </p>
                        )}
                    </div>

                    {/* Excerpt */}
                    <div>
                        <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">
                            Tóm tắt <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            id="excerpt"
                            name="excerpt"
                            value={newsData.excerpt}
                            onChange={handleExcerptChange}
                            required
                            rows={3}
                            maxLength={SEO_EXCERPT_MAX_LENGTH}
                            className={`w-full px-3 py-2 border ${!newsData.excerpt.trim() ? 'border-red-300' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                            placeholder="Nhập tóm tắt nội dung bài viết"
                        />
                        <p className={`mt-1 text-xs ${excerptLength > SEO_EXCERPT_MAX_LENGTH * 0.9 ? 'text-orange-500' : !newsData.excerpt.trim() ? 'text-red-500' : 'text-gray-500'}`}>
                            {!newsData.excerpt.trim() ? 'Tóm tắt là bắt buộc' : `${excerptLength}/${SEO_EXCERPT_MAX_LENGTH} ký tự - Mô tả tốt nhất dưới ${SEO_EXCERPT_MAX_LENGTH} ký tự để tối ưu SEO`}
                        </p>
                    </div>

                    {/* Category */}
                    <div>
                        <Select
                            id="categoryId"
                            name="categoryId"
                            label="Danh mục"
                            value={newsData.categoryId}
                            onChange={onChange}
                            options={categories}
                            required
                            className={!newsData.categoryId ? 'border-red-300' : ''}
                        />
                        {!newsData.categoryId && (
                            <p className="mt-1 text-xs text-red-500">Vui lòng chọn danh mục</p>
                        )}
                    </div>

                    {/* Tags - Using custom TagSelector component */}
                    <TagSelector
                        selectedTags={selectedTags}
                        onChange={handleTagsChange}
                        label="Tags"
                        helpText="Thêm các từ khóa liên quan đến bài viết. Nhập để tìm kiếm hoặc tạo tag mới."
                    />

                    {/* Hot News Toggle */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="isHot"
                            name="isHot"
                            checked={newsData.isHot}
                            onChange={onChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="isHot" className="ml-2 flex items-center text-sm text-gray-700">
                            <FireIcon className="h-4 w-4 text-red-500 mr-1" />
                            Đánh dấu là tin nổi bật
                        </label>
                    </div>

                    {/* Hide Author Toggle */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="hideAuthor"
                            name="hideAuthor"
                            checked={newsData.hideAuthor || false}
                            onChange={onChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="hideAuthor" className="ml-2 flex items-center text-sm text-gray-700">
                            Ẩn thông tin tác giả bài viết
                        </label>
                    </div>

                    {/* Hide Image Toggle */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="hideImage"
                            name="hideImage"
                            checked={newsData.hideImage || false}
                            onChange={onChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="hideImage" className="ml-2 flex items-center text-sm text-gray-700">
                            Ẩn ảnh đại diện trên bài viết
                        </label>
                    </div>

                    {/* Featured Image - Using updated ImageSelector */}
                    <ImageSelector
                        imageUrl={newsData.image}
                        imageId={newsData.imageId}
                        onImageSelect={handleImageSelect}
                        required={true}
                        label="Ảnh đại diện"
                        errorMessage={!newsData.imageId ? "Vui lòng chọn ảnh đại diện" : undefined}
                    />
                </>
            )}
        </div>
    );
};

export default NewsMetadataForm;
