'use client';

import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { updateNewsPageWithThumbnail } from '@/actions/staticPageActions';
import { NewsPageSeoConfig } from '@/types/staticPage';
import { MediaFile } from '@/types/media';

// Components
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import { Save } from 'lucide-react';
import { Switch } from '@/components/atoms/Switch';

interface NewsPageTabProps {
    initialData: {
        newsPage: NewsPageSeoConfig;
        newsPageThumbnail?: MediaFile | null;
    };
    onUpdateSuccess?: () => void;
}

const NewsPageTab: React.FC<NewsPageTabProps> = ({ initialData, onUpdateSuccess }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState<NewsPageSeoConfig>({
        title: initialData?.newsPage?.title || 'Tin tức du lịch - Vietnam Tickets',
        description: initialData?.newsPage?.description || 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
        keywords: initialData?.newsPage?.keywords || 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
        indexFollow: initialData?.newsPage?.indexFollow !== undefined ? initialData.newsPage.indexFollow : true,
        postsPerPage: initialData?.newsPage?.postsPerPage || 8
    });

    const [thumbnailId, setThumbnailId] = useState<string | null>(
        initialData?.newsPageThumbnail?.id || null
    );
    const [thumbnailUrl, setThumbnailUrl] = useState<string>(initialData?.newsPageThumbnail?.url || '');

    // Handler cho việc thay đổi thông tin chính
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        // Handle number fields
        if (name === 'postsPerPage') {
            const numberValue = parseInt(value, 10);
            if (!isNaN(numberValue)) {
                setFormData(prev => ({
                    ...prev,
                    [name]: numberValue
                }));
            }
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    // Handler cho việc thay đổi trạng thái index/follow
    const handleToggleChange = (checked: boolean) => {
        setFormData(prev => ({
            ...prev,
            indexFollow: checked
        }));
    };

    // Handler cho việc chọn ảnh thumbnail
    const handleImageSelect = (url: string, metadata: MediaFile) => {
        setThumbnailUrl(url);
        setThumbnailId(metadata.id);
    };

    // Submit form
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSaveStatus('saving');

        try {
            // Gửi dữ liệu cập nhật lên server
            await updateNewsPageWithThumbnail(formData, thumbnailId);
            setSaveStatus('success');
            toast.success('Cập nhật cấu hình SEO trang tin tức thành công!');

            // Gọi callback nếu có
            if (onUpdateSuccess) {
                onUpdateSuccess();
            }
        } catch (error) {
            console.error('Error updating news page SEO:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi cập nhật cấu hình SEO trang tin tức');
        } finally {
            setIsSubmitting(false);

            // Reset status sau một thời gian
            setTimeout(() => {
                setSaveStatus('idle');
            }, 3000);
        }
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Phần thông tin SEO */}
                <AdminCard title="Cấu hình SEO trang tin tức">
                    <div className="grid grid-cols-1 gap-6">                        <Input
                        label="Tiêu đề trang (Title)"
                        name="title"
                        id="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Nhập tiêu đề trang"
                        required
                    />

                        <TextArea
                            label="Mô tả trang (Description)"
                            name="description"
                            id="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Nhập mô tả trang"
                            required
                            rows={3}
                        />

                        <Input
                            label="Từ khóa (Keywords - phân cách bởi dấu phẩy)"
                            name="keywords"
                            id="keywords"
                            value={formData.keywords}
                            onChange={handleChange}
                            placeholder="Nhập từ khóa, phân cách bởi dấu phẩy"
                        />

                        <Input
                            label="Số bài viết mỗi trang"
                            name="postsPerPage"
                            id="postsPerPage"
                            type="number"
                            value={formData.postsPerPage || 8}
                            onChange={handleChange}
                            min={1}
                            max={50}
                        />                        <div className="flex items-center space-x-2">
                            <Switch
                                checked={formData.indexFollow}
                                onCheckedChange={handleToggleChange}
                                id="indexFollow"
                            />
                            <label htmlFor="indexFollow" className="text-sm font-medium">
                                Cho phép Google index và follow (robots)
                            </label>
                        </div>

                        {/* Thumbnail image */}
                        <div className="mt-2">
                            <ImageSelector
                                imageUrl={thumbnailUrl}
                                imageId={thumbnailId?.toString()}
                                onImageSelect={handleImageSelect}
                                label="Ảnh đại diện trang (thumbnail)"
                            />
                        </div>
                    </div>
                </AdminCard>

                {/* Nút lưu */}
                <div className="flex justify-end">
                    <SaveStatusIndicator status={saveStatus} />
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        loading={isSubmitting}
                        className="px-6 flex items-center gap-2"
                    >
                        <Save size={18} />
                        {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default NewsPageTab;
