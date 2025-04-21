'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import NewsMetadataForm from './NewsMetadataForm';
import HtmlEditor from './HtmlEditor';
import {
    ArrowLeftIcon,
    DocumentTextIcon,
    CheckIcon,
} from '@heroicons/react/24/outline';
import Select from '@/components/atoms/Select';
import useAdminStore from '@/store/useAdminStore';

const AdminNewsCreateTemplate: React.FC = () => {
    const router = useRouter();
    const { isAuthenticated } = useAdminStore();
    const [isSaving, setIsSaving] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [htmlContent, setHtmlContent] = useState<string>('');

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
    };

    // Handle save
    const handleSave = async (status: 'draft' | 'publish' = 'draft') => {
        setIsSaving(true);

        try {
            // Update status based on parameter
            const finalData = {
                ...newsData,
                status,
                content: htmlContent,
            };

            // Mock API call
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
    };

    // Redirect if not authenticated
    React.useEffect(() => {
        if (!isAuthenticated) {
            router.push('/admin/login');
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="bg-white shadow-sm rounded-lg">
            {/* Header section with controls */}
            <div className="border-b border-gray-200 p-4 flex justify-between items-center">
                <div className="flex items-center">
                    <button
                        onClick={() => router.push('/admin/news')}
                        className="mr-4 text-gray-500 hover:text-gray-700"
                        aria-label="Back to news list"
                    >
                        <ArrowLeftIcon className="h-5 w-5" />
                    </button>
                    <h1 className="text-xl font-semibold text-gray-800 flex items-center">
                        <DocumentTextIcon className="h-6 w-6 mr-2 text-blue-600" />
                        Tạo bài viết mới
                    </h1>
                </div>

                <div className="flex items-center space-x-3">
                    <Select
                        id="view-mode"
                        name="view-mode"
                        options={[
                            { value: 'edit', label: 'Chế độ chỉnh sửa' },
                            { value: 'preview', label: 'Xem trước' },
                        ]}
                        value={previewMode ? 'preview' : 'edit'}
                        onChange={(e) => setPreviewMode(e.target.value === 'preview')}
                        className="text-sm h-9 bg-gray-50"
                    />

                    <button
                        onClick={() => handleSave('draft')}
                        disabled={isSaving}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 border border-gray-300 text-sm font-medium flex items-center disabled:opacity-50"
                    >
                        {isSaving ? 'Đang lưu...' : 'Lưu nháp'}
                    </button>

                    <button
                        onClick={() => handleSave('publish')}
                        disabled={isSaving}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium flex items-center disabled:opacity-50"
                    >
                        <CheckIcon className="h-4 w-4 mr-1" />
                        {isSaving ? 'Đang xuất bản...' : 'Xuất bản'}
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row">
                {/* Left column - HTML Editor */}
                <div className={`${previewMode ? 'w-full' : 'lg:w-2/3'} p-4`}>
                    <HtmlEditor
                        initialContent=""
                        onChange={setHtmlContent}
                        previewMode={previewMode}
                    />
                </div>

                {/* Right column - Metadata form */}
                {!previewMode && (
                    <div className="lg:w-1/3 border-l border-gray-200 p-4 bg-gray-50">
                        <NewsMetadataForm
                            newsData={newsData}
                            onChange={handleMetadataChange}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminNewsCreateTemplate;
