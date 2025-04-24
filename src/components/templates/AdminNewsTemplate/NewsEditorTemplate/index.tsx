'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import NewsMetadataForm from '../NewsCreateTemplate/NewsMetadataForm';
import TipTapEditor from '@/components/molecules/TipTapEditor';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { PencilSquareIcon, EyeIcon, CheckIcon } from '@heroicons/react/24/outline';
import useAdminStore from '@/store/useAdminStore';
import AdminCard from '@/components/molecules/AdminCard';
import { updateNewsArticle, getNewsArticleById } from '@/actions/newsActions';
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
    const { isAuthenticated } = useAdminStore();
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [htmlContent, setHtmlContent] = useState<string>('');
    const [editorKey, setEditorKey] = useState<number>(0);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const initialRender = useRef(true);
    const [currentAction, setCurrentAction] = useState<'draft' | 'publish'>('draft');
    const [notFound, setNotFound] = useState(false);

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
        status: 'draft'
    });    // Fetch article data on component mount
    useEffect(() => {
        const fetchArticle = async () => {
            try {
                setLoading(true);
                console.log('Fetching article with ID:', articleId);
                // Không chỉ định status để lấy bài viết bất kể trạng thái
                const response = await getNewsArticleById(articleId, { status: 'draft' });

                if (!response || !response.data) {
                    console.error('Article not found or data is empty');
                    setNotFound(true);
                    return;
                }

                const article = response.data;                // Update form state with article data based on the actual API response structure
                setNewsData({
                    title: article.title || '',
                    excerpt: article.excerpt || '',
                    categoryId: article.category?.documentId?.toString() || '',
                    tagIds: article.tags?.map(tag => tag.documentId.toString()) || [],
                    isHot: article.isHot || false,
                    image: article.image?.url || '',
                    imageId: article.image?.id?.toString() || '',
                    slug: article.slug || '',
                    status: article.publishedAt ? 'published' : 'draft'
                });

                // Set editor content
                setHtmlContent(article.content || '');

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
    }, [articleId]);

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

    // Handle content changes
    const handleContentChange = (content: string) => {
        setHtmlContent(content);
        setHasUnsavedChanges(true);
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

            // Call the update API instead of create
            const response = await updateNewsArticle(articleId, articleData, statusParam);

            if (response) {
                // Show success message
                toast.success(status === 'publish'
                    ? 'Bài viết đã được cập nhật và xuất bản!'
                    : 'Bài viết đã được cập nhật và lưu nháp!');

                // Clear the unsaved changes flag
                setHasUnsavedChanges(false);

                // Redirect to news list for published articles
                if (status === 'publish') {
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
    }, [notFound, loading, router]);

    if (!isAuthenticated) {
        return null;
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
        <div className="space-y-6">
            {/* Header section */}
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
        </div>
    );
};

export default NewsEditorTemplate;
