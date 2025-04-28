'use client';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import NewsMetadataForm from './NewsMetadataForm';
import TipTapEditor from '@/components/molecules/TipTapEditor';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { PencilSquareIcon, EyeIcon } from '@heroicons/react/24/outline';
import useAdminStore from '@/store/useAdminStore';
import AdminCard from '@/components/molecules/AdminCard';
import { createNewsArticle, generateUniqueSlug } from '@/actions/newsActions';
import { canPublishNews } from '@/utils/roleUtils';

// Define a type for custom onChange events
interface CustomChangeEvent {
    name: string;
    value: string | boolean | string[];
}

const NewsCreateTemplate: React.FC = () => {
    const router = useRouter();
    const { isAuthenticated, user } = useAdminStore();
    const [isSaving, setIsSaving] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [htmlContent, setHtmlContent] = useState<string>('');
    const [editorKey, setEditorKey] = useState<number>(0);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const initialRender = useRef(true);
    const [currentAction, setCurrentAction] = useState<'draft' | 'publish' | null>(null);
    const canPublish = canPublishNews(user);

    // Form state for news metadata
    const [newsData, setNewsData] = useState({
        title: '',
        excerpt: '',
        categoryId: '',
        tagIds: [] as string[],
        isHot: false,
        hideAuthor: false,
        hideImage: false,
        image: '',
        imageId: '',
        slug: '',
        status: 'draft' // Add status property with default value
    });

    // Add form validation state
    const [formErrors, setFormErrors] = useState({
        title: false,
        excerpt: false,
        categoryId: false,
        imageId: false,
        slug: false,
        content: false
    });

    // Simplified form validation state
    const [metadataIsValid, setMetadataIsValid] = useState(false);
    const [contentIsValid, setContentIsValid] = useState(false);

    // Check if form is valid - simplified approach
    const isFormValid = useMemo(() => {
        return metadataIsValid && contentIsValid;
    }, [metadataIsValid, contentIsValid]);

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
            const { name, value } = e;

            setNewsData(prev => ({
                ...prev,
                [name]: value
            }));

            // Update form errors based on field validation
            if (name === 'title' || name === 'excerpt' || name === 'categoryId' || name === 'imageId' || name === 'slug') {
                setFormErrors(prev => ({
                    ...prev,
                    [name]: value === '' || (typeof value === 'string' && value.trim() === '')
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

        // If title changes, auto-generate slug
        if (name === 'title' && value && !newsData.slug) {
            generateSlug(value);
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

    // Generate slug from title
    const generateSlug = async (title: string) => {
        try {
            const generatedSlug = await generateUniqueSlug(title);
            setNewsData(prev => ({
                ...prev,
                slug: generatedSlug
            }));
        } catch (error) {
            console.error('Error generating slug:', error);
        }
    };

    // Handle save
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
                toast.error('Vui lòng chọn danh mục cho bài viết');
                setIsSaving(false);
                setCurrentAction(null);
                return;
            }

            if (!newsData.imageId) {
                toast.error('Vui lòng chọn ảnh đại diện cho bài viết');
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
            }            // Prepare data for API
            const articleData = {
                title: newsData.title.trim(),
                excerpt: newsData.excerpt.trim(),
                content: htmlContent,
                categoryId: newsData.categoryId,
                tagIds: newsData.tagIds.length > 0 ? newsData.tagIds : undefined,
                imageId: newsData.imageId ? newsData.imageId : undefined,
                isHot: newsData.isHot,
                hideAuthor: newsData.hideAuthor,
                hideImage: newsData.hideImage,
                slug: newsData.slug.trim() || undefined
                // Remove createdByUserId as it will be automatically handled by the server action
            };

            // Update newsData status based on the action
            setNewsData(prev => ({
                ...prev,
                status: status === 'publish' ? 'published' : 'draft'
            }));

            // Send to Strapi with appropriate publishing status
            const statusParam = {
                status: status === 'publish' ? 'published' as const : 'draft' as const
            };

            // Show saving notification
            const toastId = toast.loading(status === 'publish'
                ? 'Đang xuất bản bài viết...'
                : 'Đang lưu bản nháp...');

            const response = await createNewsArticle(articleData, statusParam);

            if (response) {
                // Update the loading toast with success message
                toast.success(status === 'publish'
                    ? 'Bài viết đã được xuất bản thành công!'
                    : 'Bài viết đã được lưu nháp thành công!',
                    { id: toastId });

                // Clear the unsaved changes flag
                setHasUnsavedChanges(false);

                // Redirect based on action status
                if (status === 'publish') {
                    router.push('/admin/news');
                } else if (status === 'draft' && response.data && response.data.documentId) {
                    // For drafts, redirect to the edit page with the ID
                    router.push(`/admin/news/edit/${response.data.documentId}`);
                }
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

    return (
        <div className="space-y-6">
            {/* Header section */}
            <AdminPageHeader
                title="Tạo bài viết mới"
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
                <div className={`${previewMode ? 'w-full' : 'w-3/4'}`}>
                    <AdminCard noPadding={true} className="bg-white">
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

export default NewsCreateTemplate;
