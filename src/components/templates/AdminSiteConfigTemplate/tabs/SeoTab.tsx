'use client';
import React, { useState } from 'react';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import { SaveIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { updateSeoConfig } from '@/actions/siteConfigActions';
import { MediaFile } from '@/types/media';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';

interface SeoTabProps {
    siteConfig: {
        siteName: string;
        siteTitle: string;
        siteDescription: string;
        siteKeywords: string;
        siteUrl: string;
        siteAuthor: string;
        siteLocale: string;
        socialImageUrl: string;
        socialImageWidth: number;
        socialImageHeight: number;
        socialImageAlt: string;
    };
    setSiteConfig: (field: string, value: string | number) => void;
    isLoading: boolean;
    onSaveComplete?: () => void;
}

const SeoTab: React.FC<SeoTabProps> = ({
    siteConfig,
    setSiteConfig,
    isLoading,
    onSaveComplete
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        // Clear any error for this field
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }

        setSiteConfig(field, e.target.value);
    };

    const handleNumberInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value ? parseInt(e.target.value, 10) : 0;
        setSiteConfig(field, value);
    }; const handleImageSelect = (url: string, metadata: MediaFile) => {
        // Set the social image URL
        setSiteConfig('socialImageUrl', url);

        // Use metadata from the selected image directly
        if (metadata.width) {
            setSiteConfig('socialImageWidth', metadata.width);
        }

        if (metadata.height) {
            setSiteConfig('socialImageHeight', metadata.height);
        }

        // Use the alternative text if provided, or generate one from the filename
        if (metadata.alternativeText) {
            setSiteConfig('socialImageAlt', metadata.alternativeText);
        } else if (!siteConfig.socialImageAlt) {
            const fileName = metadata.name || url.split('/').pop() || 'Social Image';
            setSiteConfig('socialImageAlt', fileName);
        }
    };

    // Validate form before submission
    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!siteConfig.siteName) {
            newErrors.siteName = 'Tên trang web không được để trống';
        }

        if (!siteConfig.siteTitle) {
            newErrors.siteTitle = 'Tiêu đề trang web không được để trống';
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
    }; const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error('Vui lòng kiểm tra lại thông tin đã nhập');
            return;
        }

        const saveToastId = toast.loading('Đang lưu cấu hình SEO...');
        setSaveStatus('saving');

        try {
            setIsSaving(true);

            // Tạo đối tượng socialImage từ dữ liệu riêng lẻ
            const socialImage = {
                url: siteConfig.socialImageUrl,
                width: siteConfig.socialImageWidth,
                height: siteConfig.socialImageHeight,
                alt: siteConfig.socialImageAlt
            };

            // Cập nhật cấu hình SEO với cấu trúc mới
            await updateSeoConfig({
                siteName: siteConfig.siteName,
                siteTitle: siteConfig.siteTitle,
                siteDescription: siteConfig.siteDescription,
                siteKeywords: siteConfig.siteKeywords,
                siteUrl: siteConfig.siteUrl,
                siteAuthor: siteConfig.siteAuthor,
                siteLocale: siteConfig.siteLocale,
                socialImage
            });

            toast.success('Đã cập nhật cấu hình SEO thành công', { id: saveToastId });
            setSaveStatus('success');

            // Call onSaveComplete callback if provided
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
    }; return (
        <form onSubmit={handleSubmit}>
            <AdminCard title="Cấu hình SEO" description="Thiết lập thông tin SEO cho trang web">
                <div className="space-y-6">
                    {/* Basic site information */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
                        </div>

                        <div>
                            <Input
                                label="Tiêu đề trang web"
                                id="siteTitle"
                                name="siteTitle"
                                value={siteConfig.siteTitle}
                                onChange={handleInputChange('siteTitle')}
                                placeholder="VietNam Tickets - Đặt vé máy bay, tour và khách sạn"
                                required
                                error={errors.siteTitle}
                                className="mb-1"
                            />
                        </div>
                    </div>

                    <div>
                        <TextArea
                            label="Mô tả trang web"
                            id="siteDescription"
                            name="siteDescription"
                            value={siteConfig.siteDescription}
                            onChange={handleInputChange('siteDescription')}
                            placeholder="Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam."
                            required
                            error={errors.siteDescription}
                            rows={3}
                        />
                    </div>

                    <div>
                        <TextArea
                            label="Từ khóa (cách nhau bởi dấu phẩy)"
                            id="siteKeywords"
                            name="siteKeywords"
                            value={siteConfig.siteKeywords}
                            onChange={handleInputChange('siteKeywords')}
                            placeholder="đặt vé máy bay, đặt phòng khách sạn, tour du lịch, vietnam tickets, vé máy bay giá rẻ"
                            rows={2}
                        />
                        <p className="mt-1 text-xs text-gray-500">Danh sách các từ khóa chính cho trang web, cách nhau bằng dấu phẩy</p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <Input
                                label="URL trang web"
                                id="siteUrl"
                                name="siteUrl"
                                value={siteConfig.siteUrl}
                                onChange={handleInputChange('siteUrl')}
                                placeholder="https://vietnamtickets.com"
                                required
                                error={errors.siteUrl}
                                className="mb-1"
                            />
                        </div>

                        <div>
                            <Input
                                label="Tác giả"
                                id="siteAuthor"
                                name="siteAuthor"
                                value={siteConfig.siteAuthor}
                                onChange={handleInputChange('siteAuthor')}
                                placeholder="VietNam Tickets Team"
                                className="mb-1"
                            />
                        </div>
                    </div>

                    <div>
                        <Input
                            label="Ngôn ngữ"
                            id="siteLocale"
                            name="siteLocale"
                            value={siteConfig.siteLocale}
                            onChange={handleInputChange('siteLocale')}
                            placeholder="vi_VN"
                            className="mb-1"
                        />
                        <p className="mt-1 text-xs text-gray-500">Mã ngôn ngữ và địa phương (ví dụ: vi_VN, en_US)</p>
                    </div>

                    {/* Social Image */}
                    <div className="border-t pt-6">
                        <h3 className="text-lg font-medium mb-4">Ảnh chia sẻ mạng xã hội</h3>

                        <div className="mb-4">
                            <ImageSelector
                                imageUrl={siteConfig.socialImageUrl}
                                onImageSelect={handleImageSelect}
                                thumbnailHeight={200}
                                label="Ảnh chia sẻ mạng xã hội"
                            />
                            <p className="mt-1 text-xs text-gray-500">Ảnh được hiển thị khi chia sẻ trang web lên mạng xã hội. Kích thước tối ưu: 1200x630px</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div>
                                <Input
                                    label="Chiều rộng ảnh"
                                    id="socialImageWidth"
                                    name="socialImageWidth"
                                    type="number"
                                    value={siteConfig.socialImageWidth.toString()}
                                    onChange={handleNumberInputChange('socialImageWidth')}
                                    placeholder="1200"
                                    className="mb-1"
                                />
                            </div>

                            <div>
                                <Input
                                    label="Chiều cao ảnh"
                                    id="socialImageHeight"
                                    name="socialImageHeight"
                                    type="number"
                                    value={siteConfig.socialImageHeight.toString()}
                                    onChange={handleNumberInputChange('socialImageHeight')}
                                    placeholder="630"
                                    className="mb-1"
                                />
                            </div>

                            <div>
                                <Input
                                    label="Alt text cho ảnh"
                                    id="socialImageAlt"
                                    name="socialImageAlt"
                                    value={siteConfig.socialImageAlt}
                                    onChange={handleInputChange('socialImageAlt')}
                                    placeholder="VietNam Tickets - Đặt vé máy bay, tour và khách sạn"
                                    className="mb-1"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end">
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
                        </Button>                    </div>
                </div>
            </AdminCard>

            {/* Save status indicator */}
            <SaveStatusIndicator status={saveStatus} />
        </form>
    );
};

export default SeoTab;
