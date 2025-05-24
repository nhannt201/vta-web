'use client';

import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { updateSearchPageWithThumbnail } from '@/actions/staticPageActions';
import { SearchPageSeoConfig } from '@/types/staticPage';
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

interface SearchPageTabProps {
    initialData: {
        searchPage: SearchPageSeoConfig;
        searchPageThumbnail?: MediaFile | null;
    };
    onUpdateSuccess?: () => void;
}

const SearchPageTab: React.FC<SearchPageTabProps> = ({ initialData, onUpdateSuccess }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState<SearchPageSeoConfig>({
        title: initialData?.searchPage?.title || 'Tìm kiếm - Vietnam Tickets',
        description: initialData?.searchPage?.description || 'Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets',
        keywords: initialData?.searchPage?.keywords || 'tìm kiếm, vé máy bay, khách sạn, tour du lịch',
        indexFollow: initialData?.searchPage?.indexFollow !== undefined ? initialData.searchPage.indexFollow : false,
        searchResultText: initialData?.searchPage?.searchResultText || 'Kết quả tìm kiếm cho "[keyword]"',
    });

    const [thumbnailId, setThumbnailId] = useState<number | null>(
        initialData?.searchPageThumbnail?.id || null
    );
    const [thumbnailUrl, setThumbnailUrl] = useState<string>(initialData?.searchPageThumbnail?.url || '');

    // Handler cho việc thay đổi thông tin chính
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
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
            await updateSearchPageWithThumbnail(formData, thumbnailId);
            setSaveStatus('success');
            toast.success('Cập nhật cấu hình SEO trang tìm kiếm thành công!');

            // Gọi callback nếu có
            if (onUpdateSuccess) {
                onUpdateSuccess();
            }
        } catch (error) {
            console.error('Error updating search page SEO:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi cập nhật cấu hình SEO trang tìm kiếm');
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
                <AdminCard title="Cấu hình SEO trang tìm kiếm">                    <div className="grid grid-cols-1 gap-6">                        <Input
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
                        label="Văn bản kết quả tìm kiếm"
                        name="searchResultText"
                        id="searchResultText"
                        value={formData.searchResultText}
                        onChange={handleChange}
                        placeholder="Văn bản hiển thị cho kết quả tìm kiếm"
                    />

                    <div className="bg-blue-50 p-3 rounded-md text-xs text-blue-700 mb-2">
                        <p className="font-medium mb-1">Gợi ý: Bạn có thể sử dụng placeholder sau:</p>                        <ul className="list-disc list-inside space-y-1">
                            <li>[keyword] - Từ khóa tìm kiếm của người dùng</li>
                        </ul>
                        <p className="mt-1">Ví dụ: &quot;Kết quả cho [keyword] - Tìm kiếm&quot; sẽ hiển thị &quot;Kết quả cho vé máy bay - Tìm kiếm&quot; khi người dùng tìm từ khóa &quot;vé máy bay&quot;</p>
                    </div><div className="flex items-center space-x-2">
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

export default SearchPageTab;
