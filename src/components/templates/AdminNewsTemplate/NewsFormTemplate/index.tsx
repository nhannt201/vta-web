'use client';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import TipTapEditor from '@/components/molecules/TipTapEditor';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { PencilSquareIcon, EyeIcon } from '@heroicons/react/24/outline';
import useAdminStore from '@/store/useAdminStore';
import AdminCard from '@/components/molecules/AdminCard';
import { canPublishNews } from '@/utils/roleUtils';
import { Loader2 } from 'lucide-react';
import NewsMetadataForm from './components/NewsMetadataForm';

// Define a type for custom onChange events
export interface CustomChangeEvent {
    name: string;
    value: string | boolean | string[];
}

// Define news data interface to be shared
export interface NewsFormData {
    title: string;
    excerpt: string;
    categoryId: string;
    tagIds: string[];
    isHot: boolean;
    hideAuthor: boolean;
    hideImage: boolean;
    image: string;
    imageId: string;
    slug: string;
    status: string;
    content?: string;
    id?: string;
    createdById?: string;
}

// Define form errors shape
export interface NewsFormErrors {
    title: boolean;
    excerpt: boolean;
    categoryId: boolean;
    imageId: boolean;
    slug: boolean;
    content: boolean;
}

// Props for the base component
export interface NewsFormTemplateProps {
    // Mode can be 'create' or 'edit'
    mode: 'create' | 'edit';
    // Initial data (optional, used if passed instead of articleId)
    initialData?: NewsFormData;
    // Page title
    pageTitle: string;
    // Handler for saving the form
    onSave: (
        data: NewsFormData,
        content: string,
        status: 'draft' | 'publish'
    ) => Promise<{ success: boolean, message?: string, documentId?: string }>;
    // Loading indicator for initial data
    isLoading?: boolean;
}

const NewsFormTemplate: React.FC<NewsFormTemplateProps> = ({
    mode,
    initialData,
    pageTitle,
    onSave,
    isLoading = false
}) => {
    const router = useRouter();
    const { isAuthenticated, user } = useAdminStore();
    const [isSaving, setIsSaving] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [htmlContent, setHtmlContent] = useState<string>('');
    const [editorKey, setEditorKey] = useState<number>(0);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const initialRender = useRef(true);
    const [currentAction, setCurrentAction] = useState<'draft' | 'publish' | null>(null);
    const canPublish = canPublishNews(user); const [loading, setLoading] = useState(isLoading);

    // Form state for news metadata
    const [newsData, setNewsData] = useState<NewsFormData>(() => {
        return initialData || {
            title: '',
            excerpt: '',
            categoryId: '',
            tagIds: [],
            isHot: false,
            hideAuthor: false,
            hideImage: false,
            image: '',
            imageId: '',
            slug: '',
            status: 'draft'
        };
    });

    // Form validation state
    const [formErrors, setFormErrors] = useState<NewsFormErrors>({
        title: false,
        excerpt: false,
        categoryId: false,
        imageId: false,
        slug: false,
        content: false
    });

    // Validation states
    const [metadataIsValid, setMetadataIsValid] = useState(false);
    const [contentIsValid, setContentIsValid] = useState(false);

    // Check if form is valid - simplified approach
    const isFormValid = useMemo(() => {
        return metadataIsValid && contentIsValid;
    }, [metadataIsValid, contentIsValid]);    // Set loading state from props
    useEffect(() => {
        setLoading(isLoading);
    }, [isLoading]);

    // Update form data if initialData changes
    useEffect(() => {
        if (initialData) {
            console.log('Updating form with initial data:', initialData);
            setNewsData(initialData);

            // Initialize content validation if content is provided
            if (initialData.content) {
                // Set the HTML content directly
                setHtmlContent(initialData.content);

                // Validate the content
                const isValid = initialData.content.trim() !== '' && initialData.content !== '<p></p>';
                setContentIsValid(isValid);
                setFormErrors(prev => ({
                    ...prev,
                    content: !isValid
                }));

                // Reset editor key to ensure content is refreshed when in edit mode
                if (mode === 'edit') {
                    setEditorKey(prev => prev + 1);
                }
            }
        }
    }, [initialData, mode]);

    // Callback to receive validation state from metadata form
    const handleMetadataValidationChange = (isValid: boolean) => {
        setMetadataIsValid(isValid);
    };

    // Handle metadata form changes
    const handleMetadataChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> |
            CustomChangeEvent,
    ) => {
        // Mark that we have unsaved changes
        setHasUnsavedChanges(true);

        // Handle custom onChange events (e.g., from ImageSelector or tag selection)
        if ('name' in e && 'value' in e) {
            setNewsData(prev => ({
                ...prev,
                [e.name]: e.value
            }));

            // Update form errors based on field validation
            if (e.name === 'title' || e.name === 'excerpt' || e.name === 'categoryId' || e.name === 'imageId' || e.name === 'slug') {
                setFormErrors(prev => ({
                    ...prev,
                    [e.name]: e.value === '' || (typeof e.value === 'string' && e.value.trim() === '')
                }));
            }

            return;
        }

        const target = e.target as HTMLInputElement;
        const { name, value, type, checked } = target;

        const newValue = type === 'checkbox' ? checked : value;

        setNewsData(prev => ({
            ...prev,
            [name]: newValue
        }));

        // Update form errors for normal inputs
        if (name === 'title' || name === 'excerpt' || name === 'categoryId' || name === 'slug') {
            setFormErrors(prev => ({
                ...prev,
                [name]: value === '' || value.trim() === ''
            }));
        }
    };

    // Handle content changes with validation
    const handleContentChange = (content: string) => {
        setHtmlContent(content);
        setHasUnsavedChanges(true);

        // Simple content validation
        const isContentValid = content.trim() !== '' && content !== '<p></p>';
        setContentIsValid(isContentValid);

        // Also update formErrors for showing error message below editor
        setFormErrors(prev => ({
            ...prev,
            content: !isContentValid
        }));
    };

    // Handle save action
    const handleSave = async (status: 'draft' | 'publish' = 'draft') => {
        setIsSaving(true);
        setCurrentAction(status);

        try {
            // Enhanced validation with specific error messages
            if (!newsData.title.trim()) {
                toast.error('Vui lòng nhập tiêu đề bài viết');
                setIsSaving(false);
                setCurrentAction(null);
                return;
            }

            if (!newsData.slug || newsData.slug.trim() === '') {
                toast.error('Vui lòng nhập slug cho bài viết');
                setIsSaving(false);
                setCurrentAction(null);
                return;
            }

            if (!newsData.excerpt.trim()) {
                toast.error('Vui lòng nhập tóm tắt bài viết');
                setIsSaving(false);
                setCurrentAction(null);
                return;
            }

            if (!newsData.categoryId) {
                toast.error('Vui lòng chọn danh mục');
                setIsSaving(false);
                setCurrentAction(null);
                return;
            }

            if (!newsData.imageId) {
                toast.error('Vui lòng chọn ảnh đại diện');
                setIsSaving(false);
                setCurrentAction(null);
                return;
            }

            // Validate content
            if (!htmlContent.trim() || htmlContent === '<p></p>') {
                toast.error('Vui lòng nhập nội dung bài viết');
                setIsSaving(false);
                setCurrentAction(null);
                return;
            }

            // Show saving notification
            const toastId = toast.loading(status === 'publish'
                ? 'Đang xuất bản bài viết...'
                : 'Đang lưu bản nháp...');

            // Save the article using the provided onSave function
            const result = await onSave(newsData, htmlContent, status);

            // Handle the result
            if (result.success) {
                // Success
                toast.success(status === 'publish'
                    ? 'Bài viết đã được xuất bản thành công!'
                    : 'Bài viết đã được lưu nháp thành công!',
                    { id: toastId });

                // Clear the unsaved changes flag
                setHasUnsavedChanges(false);

                // Redirect based on action status
                if (status === 'publish') {
                    router.push('/admin/news');
                } else if (status === 'draft' && result.documentId) {
                    // For drafts, redirect to the edit page with the ID
                    router.push(`/admin/news/edit/${result.documentId}`);
                }
            } else {
                // Error
                toast.error(result.message || 'Có lỗi xảy ra khi lưu bài viết', { id: toastId });
            }
        } catch (error) {
            console.error('Error saving news:', error);
            toast.error('Có lỗi xảy ra khi lưu bài viết. Vui lòng thử lại.');
        } finally {
            setIsSaving(false);
            setCurrentAction(null);
        }
    };

    // Add warning when trying to close or navigate away with unsaved changes
    useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (hasUnsavedChanges) {
                // Standard way of showing a confirmation dialog before closing tab
                e.preventDefault();
                return; // This text is usually ignored by most browsers, which show their own message
            }
        };

        // Skip setting up the handler on initial render
        if (initialRender.current) {
            initialRender.current = false;
            return;
        }

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [hasUnsavedChanges]);

    // Redirect if not authenticated
    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/admin/login');
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) {
        return null;
    }

    if (loading && mode === 'edit') {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
                <span className="ml-3 text-gray-600">Đang tải bài viết...</span>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header section */}
            <AdminPageHeader
                title={pageTitle}
                actionButtons={[
                    {
                        label: previewMode ? "Chỉnh sửa" : "Xem trước",
                        icon: previewMode ? <PencilSquareIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />,
                        variant: "outline",
                        onClick: () => {
                            setPreviewMode(!previewMode);
                            setEditorKey(prev => prev + 1);
                        }
                    },
                    {
                        label: "Lưu nháp",
                        variant: "outline" as const,
                        onClick: () => { void handleSave('draft'); },
                        loading: isSaving && currentAction === 'draft',
                        disabled: !isFormValid || isSaving,
                    },
                    // Only show publish button for admins and editors
                    ...(canPublish ? [{
                        label: "Xuất bản",
                        variant: "primary" as const,
                        onClick: () => { void handleSave('publish'); },
                        loading: isSaving && currentAction === 'publish',
                        disabled: !isFormValid || isSaving,
                    }] : [])
                ]}
            />

            {/* Main content area with editor and metadata */}
            <div className="flex gap-6">
                {/* Main editor area */}
                <div className={`${previewMode ? 'w-full' : 'w-3/4'}`}>                    <AdminCard noPadding={true} className="bg-white">
                    <TipTapEditor
                        key={editorKey}
                        initialContent={htmlContent}
                        onChange={handleContentChange}
                        previewMode={previewMode}
                        saveAsJson={false}
                    />
                    {formErrors.content && !previewMode && (
                        <div className="px-4 py-2 bg-red-50 text-red-700 text-sm">
                            Vui lòng nhập nội dung bài viết
                        </div>
                    )}
                </AdminCard>
                </div>

                {/* Right sidebar - metadata form */}
                {!previewMode && (
                    <div className="w-1/4">
                        <AdminCard title="Thông tin bài viết" className="bg-white">
                            <NewsMetadataForm
                                newsData={newsData}
                                onChange={handleMetadataChange}
                                onValidationChange={handleMetadataValidationChange}
                            />
                        </AdminCard>
                    </div>
                )}
            </div>

            {/* Simple validation error message */}
            {!isFormValid && !previewMode && (
                <div className="fixed bottom-4 right-4 bg-red-100 border border-red-300 text-red-700 px-4 py-2 rounded-md shadow-md">
                    <p className="text-sm font-medium">
                        Vui lòng điền đầy đủ thông tin trước khi lưu bài viết
                    </p>
                </div>
            )}

            {/* Unsaved changes indicator */}
            {hasUnsavedChanges && isFormValid && (
                <div
                    className="fixed bottom-4 right-4 bg-amber-100 border border-amber-300 text-amber-700 px-4 py-2 rounded-md shadow-md cursor-pointer"
                    onClick={() => toast.success('Hãy nhấn "Lưu nháp" hoặc "Xuất bản" để lưu thay đổi của bạn')}
                >
                    <p className="text-sm font-medium">Bạn có thay đổi chưa được lưu</p>
                </div>
            )}
        </div>
    );
};

export default NewsFormTemplate;
