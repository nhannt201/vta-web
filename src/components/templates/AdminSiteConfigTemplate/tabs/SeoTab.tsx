'use client';
import React, { useState } from 'react';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import { SaveIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { MediaFile } from '@/types/media';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';

interface SeoTabProps {
    siteConfig: {
        siteName: string;
        siteDescription: string;
        siteKeywords: string;
        siteUrl: string;
        siteAuthor: string;
        useTitleTemplate: boolean;
        titleTemplate: string;
        allowIndexing?: boolean;
        thumbnailId?: number;
        thumbnailUrl?: string;
    };
    setSiteConfig: (field: string, value: string | number | boolean | object) => void;
    setThumbnailImage: (mediaId: number) => void;
    isLoading: boolean;
    onSaveComplete?: () => void;
}

const SeoTab: React.FC<SeoTabProps> = ({
    siteConfig,
    setSiteConfig,
    setThumbnailImage,
    isLoading,
    onSaveComplete
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Handle text input changes
    const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        // Clear any error for this field
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }

        setSiteConfig(field, e.target.value);
    };

    // Handle checkbox changes
    const handleCheckboxChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setSiteConfig(field, e.target.checked);
    };    // Handle image selection
    const handleImageSelect = (url: string, metadata: MediaFile) => {
        // Store the media ID directly to link to Strapi's media library
        if (metadata && metadata.id) {
            console.log('Selected image for SEO with ID:', metadata.id);

            // Set the media reference using the ID
            // Lưu vào state của component cha để khi submit form sẽ gửi lên server
            setThumbnailImage(metadata.id);

            // Cập nhật giao diện người dùng để hiển thị hình ảnh đã chọn
            setSiteConfig('thumbnailId', metadata.id);
            setSiteConfig('thumbnailUrl', url);
        }
    };

    // Validate form before submission
    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!siteConfig.siteName) {
            newErrors.siteName = 'Tên trang web không được để trống';
        }

        if (!siteConfig.siteDescription) {
            newErrors.siteDescription = 'Mô tả trang web không được để trống';
        }

        if (!siteConfig.siteUrl) {
            newErrors.siteUrl = 'URL trang web không được để trống';
        } else if (!/^https?:\/\//.test(siteConfig.siteUrl)) {
            newErrors.siteUrl = 'URL phải bắt đầu bằng http:// hoặc https://';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error('Vui lòng kiểm tra lại thông tin đã nhập');
            return;
        }

        const saveToastId = toast.loading('Đang lưu cấu hình SEO...');
        setSaveStatus('saving');

        try {
            setIsSaving(true);

            // Động import hàm updateSeoConfigWithThumbnail để tối ưu bundle size
            const { updateSeoConfigWithThumbnail } = await import('@/actions/siteConfigActions');            // Cập nhật cấu hình SEO và hình ảnh thumbnail trong cùng một request
            // Sử dụng hàm này giúp giảm số lần gọi API và tránh tình trạng không đồng bộ
            await updateSeoConfigWithThumbnail({
                siteName: siteConfig.siteName,
                siteDescription: siteConfig.siteDescription,
                siteKeywords: siteConfig.siteKeywords,
                siteUrl: siteConfig.siteUrl,
                siteAuthor: siteConfig.siteAuthor,
                useTitleTemplate: siteConfig.useTitleTemplate,
                titleTemplate: siteConfig.titleTemplate
            }, siteConfig.thumbnailId);// Truyền thumbnailId lấy từ state

            toast.success('Đã cập nhật cấu hình SEO thành công', { id: saveToastId });
            setSaveStatus('success');

            if (onSaveComplete) {
                onSaveComplete();
            }
        } catch (err) {
            console.error('Error updating SEO configuration:', err);
            toast.error('Không thể cập nhật cấu hình SEO', { id: saveToastId });
            setSaveStatus('error');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <AdminCard title="Cấu hình SEO" description="Thiết lập thông tin SEO cho trang web">                <div className="space-y-6">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {/* Cột 1: Thông tin cơ bản */}
                    <div className="space-y-5">
                        <div className="border-b pb-2 mb-3">
                            <h3 className="text-lg font-medium">Thông tin trang web cơ bản</h3>
                        </div>

                        <div>
                            <Input
                                label="Tên trang web"
                                id="siteName"
                                name="siteName"
                                value={siteConfig.siteName}
                                onChange={handleInputChange('siteName')}
                                placeholder="VietNam Tickets"
                                required
                                error={errors.siteName}
                                className="mb-1"
                            />
                            <p className="text-xs text-gray-500">Tên ngắn gọn của trang web</p>
                        </div>

                        <div>
                            <TextArea
                                label="Mô tả trang web"
                                id="siteDescription"
                                name="siteDescription"
                                value={siteConfig.siteDescription}
                                onChange={handleInputChange('siteDescription')}
                                placeholder="Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam"
                                rows={3}
                                error={errors.siteDescription}
                                className="mb-1"
                            />
                            <p className="text-xs text-gray-500">Mô tả ngắn gọn về trang web, được sử dụng trong kết quả tìm kiếm</p>
                        </div>

                        <div>
                            <TextArea
                                label="Từ khóa"
                                id="siteKeywords"
                                name="siteKeywords"
                                value={siteConfig.siteKeywords}
                                onChange={handleInputChange('siteKeywords')}
                                placeholder="đặt vé máy bay, đặt phòng khách sạn, tour du lịch"
                                rows={2}
                                className="mb-1"
                            />
                            <p className="text-xs text-gray-500">Các từ khóa chính cho trang web, ngăn cách bởi dấu phẩy</p>
                        </div>
                    </div>

                    {/* Cột 2: URL và thông tin nâng cao */}
                    <div className="space-y-5">
                        <div className="border-b pb-2 mb-3">
                            <h3 className="text-lg font-medium">Thông tin metadata</h3>
                        </div>

                        <div>
                            <Input
                                label="URL trang web"
                                id="siteUrl"
                                name="siteUrl"
                                type="url"
                                value={siteConfig.siteUrl}
                                onChange={handleInputChange('siteUrl')}
                                placeholder="https://vietnamtickets.vn"
                                required
                                error={errors.siteUrl}
                                className="mb-1"
                            />
                            <p className="text-xs text-gray-500">Địa chỉ đầy đủ của trang web, bắt đầu bằng https://</p>
                        </div>                        <div>
                            <Input
                                label="Tác giả"
                                id="siteAuthor"
                                name="siteAuthor"
                                value={siteConfig.siteAuthor}
                                onChange={handleInputChange('siteAuthor')}
                                placeholder="VietNam Tickets Team"
                                className="mb-1"
                            />
                            <p className="text-xs text-gray-500">Tên tác giả hoặc tổ chức sở hữu trang web</p>
                        </div>

                        <div>
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="allowIndexing"
                                    checked={siteConfig.allowIndexing !== false}
                                    onChange={handleCheckboxChange('allowIndexing')}
                                    className="mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                                <label htmlFor="allowIndexing" className="text-sm font-medium text-gray-700">
                                    Cho phép công cụ tìm kiếm đánh index
                                </label>
                            </div>
                            <p className="mt-1 text-xs text-gray-500">Khi tắt tùy chọn này, các trang web sẽ không được đánh index bởi Google và các công cụ tìm kiếm khác</p>
                        </div>

                        <div>
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="useTitleTemplate"
                                    checked={siteConfig.useTitleTemplate}
                                    onChange={handleCheckboxChange('useTitleTemplate')}
                                    className="mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                                <label htmlFor="useTitleTemplate" className="text-sm font-medium text-gray-700">
                                    Sử dụng mẫu tiêu đề
                                </label>
                            </div>
                            <p className="mt-1 text-xs text-gray-500">Tự động thêm tên trang web vào tiêu đề các trang</p>
                        </div>

                        {siteConfig.useTitleTemplate && (
                            <div>
                                <Input
                                    label="Mẫu tiêu đề"
                                    id="titleTemplate"
                                    name="titleTemplate"
                                    value={siteConfig.titleTemplate}
                                    onChange={handleInputChange('titleTemplate')}
                                    placeholder="%s | VietNam Tickets"
                                    className="mb-1"
                                />
                                <p className="text-xs text-gray-500">%s sẽ được thay thế bằng tiêu đề của từng trang</p>
                            </div>
                        )}
                        <div className="mt-5 pt-5 border-t">
                            <h3 className="text-base font-medium mb-3">Ảnh chia sẻ mạng xã hội</h3>
                            <ImageSelector
                                imageUrl={siteConfig.thumbnailUrl || ''}
                                imageId={siteConfig.thumbnailId?.toString()}
                                onImageSelect={handleImageSelect}
                                thumbnailHeight={120}
                                label="Chọn ảnh chia sẻ"
                                required={false}
                                errorMessage={errors.thumbnail}
                            />
                            <p className="mt-2 text-xs text-gray-600">
                                Kích thước tối ưu: 1200x630px. Hệ thống sẽ tự động điều chỉnh kích thước.
                            </p>
                        </div>
                    </div>
                </div>                    {/* Submit button */}
                <div className="flex justify-end pt-5 border-t mt-4">
                    <Button
                        variant="primary"
                        type="submit"
                        disabled={isLoading || isSaving}
                        className="flex items-center"
                    >
                        {isSaving ? (
                            <>Đang lưu...</>
                        ) : (
                            <>
                                <SaveIcon size={16} className="mr-1" />
                                Lưu thay đổi
                            </>
                        )}
                    </Button>
                </div>
            </div>
            </AdminCard>

            {/* Save status indicator */}
            <SaveStatusIndicator status={saveStatus} />
        </form>
    );
};

export default SeoTab;
