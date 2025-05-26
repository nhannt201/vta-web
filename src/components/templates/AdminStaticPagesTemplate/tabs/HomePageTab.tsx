'use client';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { updateHomePageWithThumbnail } from '@/actions/staticPageActions';
import { HomePageSeoConfig, HomePageSeoUpdateRequest } from '@/types/staticPage';
import { MediaFile } from '@/types/media';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import AdminCard from '@/components/molecules/AdminCard';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import { Save, PlusCircle, Trash } from 'lucide-react';

interface HomePageTabProps {
    initialData: {
        homePage: HomePageSeoConfig;
        heroImage?: MediaFile | null; // Ảnh nền Hero Section (đổi từ homePageThumbnail)
    };
    onUpdateSuccess?: () => void;
}

const HomePageTab: React.FC<HomePageTabProps> = ({
    initialData,
    onUpdateSuccess
}) => {
    const [formData, setFormData] = useState<HomePageSeoUpdateRequest>(initialData.homePage);
    const [isLoading, setIsLoading] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle'); const [thumbnailImage, setThumbnailImage] = useState<MediaFile | null>(
        initialData.heroImage || null
    );

    // Update form data when initialData changes
    useEffect(() => {
        setFormData(initialData.homePage);
        setThumbnailImage(initialData.heroImage || null);
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }; const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const numValue = parseFloat(value);
        setFormData(prev => ({
            ...prev,
            [name]: isNaN(numValue) ? 0 : Math.max(0, Math.min(1, numValue))
        }));
    };

    const handleImageSelect = (url: string, metadata: MediaFile) => {
        setThumbnailImage(metadata);
    };

    // Trust stats management
    const addTrustStat = () => {
        const newStat = {
            id: Date.now().toString(),
            label: '',
            count: ''
        };
        setFormData(prev => ({
            ...prev,
            trustStats: [...(prev.trustStats || []), newStat]
        }));
    };

    const removeTrustStat = (index: number) => {
        setFormData(prev => ({
            ...prev,
            trustStats: prev.trustStats?.filter((_, i) => i !== index) || []
        }));
    };

    const updateTrustStat = (index: number, field: 'label' | 'count', value: string) => {
        setFormData(prev => ({
            ...prev,
            trustStats: prev.trustStats?.map((stat, i) =>
                i === index ? { ...stat, [field]: value } : stat
            ) || []
        }));
    }; const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation for required hero fields only
        if (!formData.heroTitle || !formData.heroDescription) {
            toast.error('Vui lòng điền đầy đủ tiêu đề và mô tả Hero Section');
            return;
        }

        setIsLoading(true);
        setSaveStatus('saving');

        try {
            await updateHomePageWithThumbnail(
                formData,
                thumbnailImage?.id || null
            );

            setSaveStatus('success');
            toast.success('Đã cập nhật cấu hình trang chủ thành công!');
            onUpdateSuccess?.();

            // Reset save status after 3 seconds
            setTimeout(() => setSaveStatus('idle'), 3000);
        } catch (error) {
            console.error('Error updating home page config:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi cập nhật cấu hình trang chủ');
        } finally {
            setIsLoading(false);
        }
    }; return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Page Title Configuration */}
            <AdminCard
                title="Cấu hình tên trang chủ"
            >
                <div className="space-y-4">
                    <Input
                        label="Tên trang chủ (không bắt buộc)"
                        name="homePageTitle"
                        id="homePageTitle"
                        value={formData.homePageTitle || ''}
                        onChange={handleChange}
                        placeholder="Để trống sẽ sử dụng tên từ cấu hình chung"
                    />
                    <p className="text-sm text-gray-500">
                        * Nếu để trống, hệ thống sẽ sử dụng tên từ cấu hình chung trong SeoTab
                    </p>
                </div>
            </AdminCard>

            {/* Hero Section Configuration */}
            <AdminCard title="Cấu hình Hero Section">
                <div className="space-y-4">
                    <Input
                        label="Tiêu đề Hero *"
                        name="heroTitle"
                        id="heroTitle"
                        value={formData.heroTitle || ''}
                        onChange={handleChange}
                        placeholder="Nhập tiêu đề hero section"
                        required
                    />

                    <TextArea
                        label="Mô tả Hero *"
                        name="heroDescription"
                        id="heroDescription"
                        value={formData.heroDescription || ''}
                        onChange={handleChange}
                        placeholder="Nhập mô tả hero section"
                        rows={2}
                        required
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Độ trong suốt của text (0-1)"
                            name="heroTextOpacity"
                            id="heroTextOpacity"
                            type="number"
                            min="0"
                            max="1"
                            value={formData.heroTextOpacity || 1}
                            onChange={handleNumberChange}
                            placeholder="1"
                        />
                    </div>

                    {/* Hero Background Image */}
                    <div>
                        <ImageSelector
                            imageUrl={thumbnailImage?.url || ''}
                            imageId={thumbnailImage?.id?.toString()}
                            onImageSelect={handleImageSelect}
                            label="Ảnh nền Hero Section"
                            thumbnailHeight={200}
                        />
                    </div>
                </div>
            </AdminCard>

            {/* Trust Section Configuration */}
            <AdminCard
                title="Cấu hình Trust Section"
                titleRight={
                    <Button
                        type="button"
                        onClick={addTrustStat}
                        size="sm"
                        variant="secondary"
                        className="flex items-center gap-1"
                    >
                        <PlusCircle className="h-4 w-4" />
                        <span>Thêm thống kê</span>
                    </Button>
                }
            >
                <div className="space-y-4">
                    <Input
                        label="Tiêu đề chính"
                        name="trustSectionTitle"
                        id="trustSectionTitle"
                        value={formData.trustSectionTitle || ''}
                        onChange={handleChange}
                        placeholder="Nhập tiêu đề trust section"
                    />

                    <Input
                        label="Tiêu đề phụ"
                        name="trustSectionSubtitle"
                        id="trustSectionSubtitle"
                        value={formData.trustSectionSubtitle || ''}
                        onChange={handleChange}
                        placeholder="Nhập tiêu đề phụ trust section"
                    />

                    {/* Trust Stats */}
                    <div className="space-y-4">
                        <h4 className="font-medium text-gray-700">Thống kê tin cậy</h4>
                        {formData.trustStats?.map((stat, index) => (
                            <div key={stat.id} className="bg-gray-50 p-4 rounded-md">
                                <div className="flex justify-between items-center mb-3">
                                    <h5 className="font-medium">Thống kê {index + 1}</h5>
                                    <Button
                                        type="button"
                                        onClick={() => removeTrustStat(index)}
                                        size="sm"
                                        variant="danger"
                                        className="flex items-center gap-1"
                                    >
                                        <Trash className="h-4 w-4" />
                                        <span>Xóa</span>
                                    </Button>
                                </div>                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="Nhãn"
                                        id={`trustStatLabel-${index}`}
                                        name={`trustStatLabel-${index}`}
                                        value={stat.label}
                                        onChange={(e) => updateTrustStat(index, 'label', e.target.value)}
                                        placeholder="Ví dụ: Khách hàng"
                                    />

                                    <Input
                                        label="Số liệu"
                                        id={`trustStatCount-${index}`}
                                        name={`trustStatCount-${index}`}
                                        value={stat.count}
                                        onChange={(e) => updateTrustStat(index, 'count', e.target.value)}
                                        placeholder="Ví dụ: 150K+"
                                    />
                                </div>
                            </div>
                        ))}

                        {(!formData.trustStats || formData.trustStats.length === 0) && (
                            <div className="text-center py-8 text-gray-500">
                                Chưa có thống kê nào. Nhấn &quot;Thêm thống kê&quot; để bắt đầu.
                            </div>
                        )}
                    </div>
                </div>
            </AdminCard>

            {/* Action buttons */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                    * Những trường có dấu sao là bắt buộc
                </div>

                <div className="flex items-center space-x-4">
                    <SaveStatusIndicator status={saveStatus} />
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="flex items-center space-x-2"
                    >
                        <Save size={16} />
                        <span>{isLoading ? 'Đang lưu...' : 'Lưu cấu hình'}</span>
                    </Button>
                </div>
            </div>
        </form>
    );
};

export default HomePageTab;
