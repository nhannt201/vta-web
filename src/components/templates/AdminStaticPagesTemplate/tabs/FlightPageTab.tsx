'use client';

import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { updateFlightPageWithThumbnail } from '@/actions/staticPageActions';
import { FlightPageSeoConfig } from '@/types/staticPage';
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

interface FlightPageTabProps {
    initialData: {
        flightPage: FlightPageSeoConfig;
        flightPageThumbnail?: MediaFile | null;
    };
    onUpdateSuccess?: () => void;
}

const FlightPageTab: React.FC<FlightPageTabProps> = ({ initialData, onUpdateSuccess }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState<FlightPageSeoConfig>({
        title: initialData?.flightPage?.title || 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
        description: initialData?.flightPage?.description || 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
        keywords: initialData?.flightPage?.keywords || 'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
        indexFollow: initialData?.flightPage?.indexFollow !== undefined ? initialData.flightPage.indexFollow : true,
        defaultOrigin: initialData?.flightPage?.defaultOrigin || 'HAN',
        defaultDestination: initialData?.flightPage?.defaultDestination || 'SGN',
        routeTitleFormat: initialData?.flightPage?.routeTitleFormat || 'Vé máy bay [origin] đi [destination]',
        oneWayText: initialData?.flightPage?.oneWayText || ' - Một chiều',
        roundTripText: initialData?.flightPage?.roundTripText || ' - Khứ hồi',
    });

    const [thumbnailId, setThumbnailId] = useState<number | null>(
        initialData?.flightPageThumbnail?.id || null
    );
    const [thumbnailUrl, setThumbnailUrl] = useState<string>(initialData?.flightPageThumbnail?.url || '');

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
            await updateFlightPageWithThumbnail(formData, thumbnailId);
            setSaveStatus('success');
            toast.success('Cập nhật cấu hình SEO trang vé máy bay thành công!');

            // Gọi callback nếu có
            if (onUpdateSuccess) {
                onUpdateSuccess();
            }
        } catch (error) {
            console.error('Error updating flight page SEO:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi cập nhật cấu hình SEO trang vé máy bay');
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
                <AdminCard title="Cấu hình SEO trang vé máy bay">
                    <div className="grid grid-cols-1 gap-6">
                        <Input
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
                        />                        <Input
                            label="Từ khóa (Keywords - phân cách bởi dấu phẩy)"
                            name="keywords"
                            id="keywords"
                            value={formData.keywords}
                            onChange={handleChange}
                            placeholder="Nhập từ khóa, phân cách bởi dấu phẩy"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Sân bay đi mặc định"
                                name="defaultOrigin"
                                id="defaultOrigin"
                                value={formData.defaultOrigin || ''}
                                onChange={handleChange}
                                placeholder="Ví dụ: HAN"
                            />

                            <Input
                                label="Sân bay đến mặc định"
                                name="defaultDestination"
                                id="defaultDestination"
                                value={formData.defaultDestination || ''}
                                onChange={handleChange}
                                placeholder="Ví dụ: SGN"
                            />
                        </div>                        <div className="flex items-center space-x-2">
                            <Switch
                                checked={formData.indexFollow}
                                onCheckedChange={handleToggleChange}
                                id="indexFollow"
                            />
                            <label htmlFor="indexFollow" className="text-sm font-medium">
                                Cho phép Google index và follow (robots)
                            </label>
                        </div>

                        {/* Cấu hình định dạng cho tuyến cụ thể */}
                        <AdminCard title="Định dạng hiển thị cho tuyến cụ thể" className="mt-4">
                            <div className="space-y-4">
                                <Input
                                    label="Định dạng tiêu đề cho tuyến cụ thể"
                                    name="routeTitleFormat"
                                    id="routeTitleFormat"
                                    value={formData.routeTitleFormat || ''}
                                    onChange={handleChange}
                                    placeholder="Ví dụ: Vé máy bay [origin] đi [destination]"
                                />

                                <div className="grid grid-cols-2 gap-4">                                    <Input
                                    label="Văn bản cho chuyến một chiều"
                                    name="oneWayText"
                                    id="oneWayText"
                                    value={formData.oneWayText || ''}
                                    onChange={handleChange}
                                    placeholder="Ví dụ: - Một chiều"
                                />

                                    <Input
                                        label="Văn bản cho chuyến khứ hồi"
                                        name="roundTripText"
                                        id="roundTripText"
                                        value={formData.roundTripText || ''}
                                        onChange={handleChange}
                                        placeholder="Ví dụ: - Khứ hồi"
                                    />                                </div>

                                <div className="bg-blue-50 p-3 rounded-md text-xs text-blue-700 mb-2">
                                    <p className="font-medium mb-1">Gợi ý: Bạn có thể sử dụng các placeholder động sau:</p>
                                    <ul className="list-disc list-inside space-y-1">
                                        <li>[origin] - Điểm khởi hành</li>
                                        <li>[destination] - Điểm đến</li>
                                        <li>[departDate] - Ngày đi</li>
                                        <li>[returnDate] - Ngày về</li>
                                        <li>[tripType] - Loại hành trình (một chiều/khứ hồi)</li>
                                        <li>[adults] - Số lượng người lớn</li>                                        <li>[children] - Số lượng trẻ em</li>
                                        <li>[infants] - Số lượng em bé</li>
                                    </ul>
                                    <p className="mt-2">Ví dụ: Với định dạng &quot;Vé máy bay [origin] đi [destination]&quot; và văn bản một chiều &quot;- Một chiều&quot;, kết quả sẽ là: &quot;Vé máy bay HAN đi SGN - Một chiều&quot;</p>
                                </div>
                            </div>
                        </AdminCard>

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

export default FlightPageTab;
