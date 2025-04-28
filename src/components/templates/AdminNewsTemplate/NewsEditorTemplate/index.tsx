'use client';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import NewsMetadataForm from '../NewsCreateTemplate/NewsMetadataForm';
import TipTapEditor from '@/components/molecules/TipTapEditor';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { PencilSquareIcon, EyeIcon, CheckIcon } from '@heroicons/react/24/outline';
import useAdminStore from '@/store/useAdminStore';
import AdminCard from '@/components/molecules/AdminCard';
import { updateNewsArticle, getNewsArticleById } from '@/actions/newsActions';
import { canPublishNews, isNewsOwner } from '@/utils/roleUtils';
// Thay thế component LoadingSpinner bằng một giải pháp loading tạm thời
import { Loader2 } from 'lucide-react';

interface NewsEditorTemplateProps {
    articleId: string;
}

// Define a type for custom onChange events
interface CustomChangeEvent {
    name: string;
    value: string | boolean | string[];
}

const NewsEditorTemplate: React.FC<NewsEditorTemplateProps> = ({ articleId }) => {
    const router = useRouter();
    const { isAuthenticated, user } = useAdminStore();
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [htmlContent, setHtmlContent] = useState<string>('');
    const [editorKey, setEditorKey] = useState<number>(0);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const initialRender = useRef(true);
    const [currentAction, setCurrentAction] = useState<'draft' | 'publish'>('draft');
    const [notFound, setNotFound] = useState(false);
    const [accessDenied, setAccessDenied] = useState(false);
    const canPublish = canPublishNews(user);

    // Add form validation state
    const [metadataIsValid, setMetadataIsValid] = useState(false);
    const [contentIsValid, setContentIsValid] = useState(false);
    const [formErrors, setFormErrors] = useState({
        title: false,
        excerpt: false,
        categoryId: false,
        imageId: false,
        slug: false,
        content: false
    });

    // Check if form is valid - simplified approach
    const isFormValid = useMemo(() => {
        return metadataIsValid && contentIsValid;
    }, [metadataIsValid, contentIsValid]);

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
        status: 'draft'
    });    // Fetch article data on component mount
    useEffect(() => {
        const fetchArticle = async () => {
            try {
                setLoading(true);

                // Không chỉ định status để lấy bài viết bất kể trạng thái
                const response = await getNewsArticleById(articleId, { status: 'draft' });

                if (!response || !response.data) {
                    console.error('Article not found or data is empty');
                    setNotFound(true);
                    return;
                }

                const article = response.data;

                // Check permissions for collaborators
                if (user?.role === 'collaborator') {
                    const creatorId = article.createdByUser?.id;

                    // Collaborators can only edit their own articles
                    if (!isNewsOwner(user, creatorId)) {
                        console.error('Permission denied: Collaborators can only edit their own articles');
                        setAccessDenied(true);
                        return;
                    }
                }

                // Update form state with article data based on the actual API response structure
                setNewsData({
                    title: article.title || '',
                    excerpt: article.excerpt || '',
                    categoryId: article.category?.documentId?.toString() || '',
                    tagIds: article.tags?.map(tag => tag.documentId.toString()) || [],
                    isHot: article.isHot || false,
                    hideAuthor: article.hideAuthor || false,
                    hideImage: article.hideImage || false,
                    image: article.image?.url || '',
                    imageId: article.image?.id?.toString() || '',
                    slug: article.slug || '',
                    status: article.publishedAt ? 'published' : 'draft'
                });

                // Set editor content
                const content = article.content || '';
                setHtmlContent(content);

                // Initialize content validation state
                const isContentValid = content.trim() !== '' && content !== '<p></p>';
                setContentIsValid(isContentValid);

                // Also update formErrors for showing error message below editor
                setFormErrors(prev => ({
                    ...prev,
                    content: !isContentValid
                }));

            } catch (error) {
                console.error('Error fetching article:', error);
                toast.error('Không thể tải bài viết. Vui lòng thử lại sau.');
                setNotFound(true);
            } finally {
                setLoading(false);
            }
        };

        if (articleId) {
            fetchArticle();
        } else {
            setNotFound(true);
            setLoading(false);
        }
    }, [articleId, user]);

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
            return;
        }

        const target = e.target as HTMLInputElement;
        const { name, value, type, checked } = target;

        setNewsData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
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
    };    // Handle save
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

            // Enforce collaborators can only save as draft
            const actualStatus = (!canPublish && status === 'publish') ? 'draft' : status;

            // Prepare data for API
            const articleData = {
                title: newsData.title,
                excerpt: newsData.excerpt,
                content: htmlContent,
                categoryId: newsData.categoryId,
                tagIds: newsData.tagIds.length > 0 ? newsData.tagIds : undefined,
                imageId: newsData.imageId ? newsData.imageId : undefined,
                isHot: newsData.isHot,
                hideAuthor: newsData.hideAuthor,
                hideImage: newsData.hideImage,
                slug: newsData.slug || undefined
            };

            // Update newsData status based on the action
            setNewsData(prev => ({
                ...prev,
                status: actualStatus === 'publish' ? 'published' : 'draft'
            }));

            // Send to Strapi with appropriate publishing status
            const statusParam = {
                status: actualStatus === 'publish' ? 'published' as const : 'draft' as const
            };

            // Show saving notification
            const toastId = toast.loading(actualStatus === 'publish'
                ? 'Đang cập nhật và xuất bản bài viết...'
                : 'Đang cập nhật và lưu nháp...');

            // Call the update API instead of create
            const response = await updateNewsArticle(articleId, articleData, statusParam);

            if (response) {
                // Show success message
                toast.success(actualStatus === 'publish'
                    ? 'Bài viết đã được cập nhật và xuất bản!'
                    : 'Bài viết đã được cập nhật và lưu nháp!',
                    { id: toastId });

                // Clear the unsaved changes flag
                setHasUnsavedChanges(false);

                // Redirect to news list for published articles
                if (actualStatus === 'publish') {
                    router.push('/admin/news');
                }
            }
        } catch (error) {
            console.error('Error updating news:', error);
            toast.error('Có lỗi xảy ra khi cập nhật bài viết. Vui lòng thử lại.');
        } finally {
            setIsSaving(false);
            setCurrentAction('draft');
        }
    };

    // Add warning when trying to close or navigate away with unsaved changes
    useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (hasUnsavedChanges) {
                e.preventDefault();
                e.returnValue = '';
                return '';
            }
        };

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

    // Redirect if article not found
    useEffect(() => {
        if (notFound && !loading) {
            toast.error('Không tìm thấy bài viết hoặc bạn không có quyền truy cập');
            router.push('/admin/news/create');
        }
    }, [notFound, loading, router]); if (!isAuthenticated) {
        return null;
    }

    // Show access denied message for collaborators trying to edit others' articles
    if (accessDenied) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white rounded-lg p-8 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <h2 className="text-xl font-semibold text-gray-700 mb-2">Không có quyền chỉnh sửa</h2>
                <p className="text-gray-500 mb-6">Bạn chỉ có thể chỉnh sửa bài viết do chính bạn tạo ra.</p>
                <button
                    onClick={() => router.push('/admin/news')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Quay lại danh sách bài viết
                </button>
            </div>
        );
    }

    // Show error state if article not found
    if (notFound) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white rounded-lg p-8 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-xl font-semibold text-gray-700 mb-2">Không tìm thấy bài viết</h2>
                <p className="text-gray-500 mb-6">Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
                <button
                    onClick={() => router.push('/admin/news')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Quay lại danh sách bài viết
                </button>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
                <span className="ml-3 text-gray-600">Đang tải bài viết...</span>
            </div>
        );
    }

    return (
        <div className="space-y-6">            {/* Header section */}
            <AdminPageHeader
                title="Chỉnh sửa bài viết"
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
                        disabled: !isFormValid || isSaving,
                    },
                    // Only show Publish button if user has permission
                    ...(canPublish ? [{
                        label: "Xuất bản",
                        icon: <CheckIcon className="h-4 w-4" />,
                        variant: "primary",
                        onClick: () => handleSave('publish'),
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

export default NewsEditorTemplate;
