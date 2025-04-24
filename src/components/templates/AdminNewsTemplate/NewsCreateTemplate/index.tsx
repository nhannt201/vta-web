'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import NewsMetadataForm from './NewsMetadataForm';
import TipTapEditor from '@/components/molecules/TipTapEditor';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { PencilSquareIcon, EyeIcon, CheckIcon } from '@heroicons/react/24/outline';
import useAdminStore from '@/store/useAdminStore';
import AdminCard from '@/components/molecules/AdminCard';
import { createNewsArticle, generateUniqueSlug } from '@/actions/newsActions';

// Define a type for custom onChange events
interface CustomChangeEvent {
    name: string;
    value: string | boolean | string[];
}

const NewsCreateTemplate: React.FC = () => {
    const router = useRouter();
    const { isAuthenticated } = useAdminStore();
    const [isSaving, setIsSaving] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [htmlContent, setHtmlContent] = useState<string>('');
    const [editorKey, setEditorKey] = useState<number>(0);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const initialRender = useRef(true);
    const [currentAction, setCurrentAction] = useState<'draft' | 'publish' | null>(null);

    // Form state for news metadata
    const [newsData, setNewsData] = useState({
        title: '',
        excerpt: '',
        categoryId: '',
        tagIds: [] as string[],
        isHot: false,
        image: '',
        imageId: '',
        slug: '',
        status: 'draft' // Add status property with default value
    });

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
            return;
        }

        const target = e.target as HTMLInputElement;
        const { name, value, type, checked } = target;

        setNewsData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // If title changes, auto-generate slug
        if (name === 'title' && value && !newsData.slug) {
            generateSlug(value);
        }
    };

    // Handle content changes
    const handleContentChange = (content: string) => {
        setHtmlContent(content);
        setHasUnsavedChanges(true);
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
            // Validate required fields
            if (!newsData.title) {
                toast.error('Vui lòng nhập tiêu đề bài viết');
                setIsSaving(false);
                return;
            }

            if (!newsData.categoryId) {
                toast.error('Vui lòng chọn danh mục');
                setIsSaving(false);
                return;
            }

            if (!htmlContent) {
                toast.error('Vui lòng nhập nội dung bài viết');
                setIsSaving(false);
                return;
            }

            // Prepare data for API
            const articleData = {
                title: newsData.title,
                excerpt: newsData.excerpt,
                content: htmlContent,
                categoryId: newsData.categoryId,
                tagIds: newsData.tagIds.length > 0 ? newsData.tagIds : undefined,
                imageId: newsData.imageId ? newsData.imageId : undefined,
                isHot: newsData.isHot,
                slug: newsData.slug || undefined,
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
            const response = await createNewsArticle(articleData, statusParam);
            if (response) {
                // Show success message
                toast.success(status === 'publish'
                    ? 'Bài viết đã được xuất bản!'
                    : 'Bài viết đã được lưu nháp!');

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
                e.returnValue = ''; // Chrome requires returnValue to be set
                return ''; // This text is usually ignored by most browsers, which show their own message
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
                        variant: "outline",
                        onClick: () => handleSave('draft'),
                        loading: isSaving && currentAction === 'draft',
                    },
                    {
                        label: "Xuất bản",
                        icon: <CheckIcon className="h-4 w-4" />,
                        variant: "primary",
                        onClick: () => handleSave('publish'),
                        loading: isSaving && currentAction === 'publish',
                    }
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
                    </AdminCard>
                </div>

                {/* Right sidebar - metadata form */}
                {!previewMode && (
                    <div className="w-1/4">
                        <AdminCard title="Thông tin bài viết" className="bg-white">
                            <NewsMetadataForm
                                newsData={newsData}
                                onChange={handleMetadataChange}
                            />
                        </AdminCard>
                    </div>
                )}
            </div>

            {/* Unsaved changes indicator */}
            {hasUnsavedChanges && (
                <div className="fixed bottom-4 right-4 bg-amber-100 border border-amber-300 text-amber-700 px-4 py-2 rounded-md shadow-md">
                    <p className="text-sm font-medium">Bạn có thay đổi chưa được lưu</p>
                </div>
            )}
        </div>
    );
};

export default NewsCreateTemplate;
