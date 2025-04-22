'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import NewsMetadataForm from './NewsMetadataForm';
import TipTapEditor from './TipTapEditor';
import { CheckIcon, EyeIcon, PencilSquareIcon } from '@heroicons/react/24/outline';
import useAdminStore from '@/store/useAdminStore';
import AdminCard from '@/components/molecules/AdminCard';
import Button from '@/components/atoms/Button';

const AdminNewsCreateTemplate: React.FC = () => {
    const router = useRouter();
    const { isAuthenticated } = useAdminStore();
    const [isSaving, setIsSaving] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [htmlContent, setHtmlContent] = useState<string>('');
    const [editorKey, setEditorKey] = useState<number>(0); // Add a key to force remounting the editor
    const [savedData, setSavedData] = useState<any>(null); // State to store saved data

    // Form state for news metadata
    const [newsData, setNewsData] = useState({
        title: '',
        excerpt: '',
        category: '',
        tags: '',
        isHot: false,
        image: '',
        author: '',
        publishDate: '',
        status: 'draft',
    });

    // Handle metadata form changes
    const handleMetadataChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
        const { name, value, type } = e.target as HTMLInputElement;
        setNewsData({
            ...newsData,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        });
    };    // Handle save
    const handleSave = async (status: 'draft' | 'publish' = 'draft') => {
        setIsSaving(true);

        try {
            // Update status based on parameter
            const finalData = {
                ...newsData,
                status,
                content: htmlContent,
                savedAt: new Date().toISOString(),
            };

            // Store the data locally for potential restoration
            setSavedData(finalData);

            // Store in localStorage for persistence across page refreshes
            localStorage.setItem('savedNewsData', JSON.stringify(finalData));

            // Show what's being saved in console for debugging
            console.log('Saving news with data:', finalData);

            // Show success message
            alert(status === 'publish' ? 'Bài viết đã được xuất bản!' : 'Bài viết đã được lưu nháp!');

            // Redirect to news list
            if (status === 'publish') {
                router.push('/admin/news');
            }
        } catch (error) {
            console.error('Error saving news:', error);
            alert('Có lỗi xảy ra khi lưu bài viết. Vui lòng thử lại.');
        } finally {
            setIsSaving(false);
        }
    };    // Redirect if not authenticated and load saved data if available
    React.useEffect(() => {
        if (!isAuthenticated) {
            router.push('/admin/login');
        } else {
            // Try to load previously saved data
            try {
                const savedContent = localStorage.getItem('savedNewsData');
                if (savedContent) {
                    const parsedData = JSON.parse(savedContent);
                    setSavedData(parsedData);

                    // Restore content if available
                    if (parsedData.content) {
                        setHtmlContent(parsedData.content);
                    }

                    // Restore metadata if available
                    if (parsedData.title || parsedData.excerpt) {
                        setNewsData(prevData => ({
                            ...prevData,
                            title: parsedData.title || prevData.title,
                            excerpt: parsedData.excerpt || prevData.excerpt,
                            category: parsedData.category || prevData.category,
                            tags: parsedData.tags || prevData.tags,
                            isHot: parsedData.isHot || prevData.isHot,
                            image: parsedData.image || prevData.image,
                            author: parsedData.author || prevData.author,
                            publishDate: parsedData.publishDate || prevData.publishDate,
                            status: parsedData.status || prevData.status,
                        }));
                    }

                    console.log('Restored saved content from:', parsedData.savedAt || 'unknown time');
                }
            } catch (error) {
                console.error('Error restoring saved content:', error);
            }
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="space-y-6">
            {/* Header section */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">
                    Tạo bài viết mới
                </h1>

                <div className="flex items-center space-x-3">
                    <Button
                        variant="outline"
                        size="md"
                        onClick={() => {
                            setPreviewMode(!previewMode);
                            setEditorKey(prev => prev + 1);
                        }}
                        className="bg-white"
                    >
                        {previewMode ? (
                            <>
                                <PencilSquareIcon className="h-4 w-4 mr-1" />
                                Chỉnh sửa
                            </>
                        ) : (
                            <>
                                <EyeIcon className="h-4 w-4 mr-1" />
                                Xem trước
                            </>
                        )}
                    </Button>

                    <Button
                        variant="outline"
                        size="md"
                        onClick={() => handleSave('draft')}
                        disabled={isSaving}
                        isLoading={isSaving && newsData.status === 'draft'}
                        loadingText="Đang lưu..."
                    >
                        Lưu nháp
                    </Button>

                    <Button
                        variant="primary"
                        size="md"
                        onClick={() => handleSave('publish')}
                        disabled={isSaving}
                        isLoading={isSaving && newsData.status === 'publish'}
                        loadingText="Đang xuất bản..."
                    >
                        <CheckIcon className="h-4 w-4 mr-1" />
                        Xuất bản
                    </Button>
                </div>
            </div>

            {/* Main content area with editor and metadata */}
            <div className="flex gap-6">
                {/* Main editor area */}
                <div className={`${previewMode ? 'w-full' : 'w-3/4'}`}>
                    <AdminCard noPadding={true} className="bg-white">
                        <TipTapEditor
                            key={editorKey}
                            initialContent={htmlContent}
                            onChange={setHtmlContent}
                            previewMode={previewMode}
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

export default AdminNewsCreateTemplate;
