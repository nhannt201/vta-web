'use client';

import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { updateFlightPageWithThumbnail } from '@/actions/staticPageActions';
import { FlightPageSeoConfig, DefaultFlightSearchContent, DefaultFlightSearchFeature } from '@/types/staticPage';
import { MediaFile } from '@/types/media';

// Components
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import { Save, Plus, Trash2 } from 'lucide-react';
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

    // Available icons for features
    const availableIcons = [
        { value: 'Sparkles', label: '✨ Lấp lánh' },
        { value: 'Clock', label: '🕐 Đồng hồ' },
        { value: 'CreditCard', label: '💳 Thẻ tín dụng' },
        { value: 'Plane', label: '✈️ Máy bay' },
        { value: 'Cloud', label: '☁️ Mây' },
        { value: 'Star', label: '⭐ Sao' },
        { value: 'Heart', label: '❤️ Trái tim' },
        { value: 'MapPin', label: '📍 Vị trí' },
        { value: 'Shield', label: '🛡️ Bảo vệ' },
        { value: 'Gift', label: '🎁 Quà tặng' },
        { value: 'Zap', label: '⚡ Nhanh chóng' },
        { value: 'Users', label: '👥 Khách hàng' }];    // Available gradient colors
    const availableGradients = [
        { from: 'blue-500', to: 'blue-600', label: 'Xanh dương' },
        { from: 'green-500', to: 'green-600', label: 'Xanh lá' },
        { from: 'purple-500', to: 'purple-600', label: 'Tím' },
        { from: 'red-500', to: 'red-600', label: 'Đỏ' },
        { from: 'yellow-500', to: 'yellow-600', label: 'Vàng' },
        { from: 'indigo-500', to: 'indigo-600', label: 'Xanh chàm' },
        { from: 'pink-500', to: 'pink-600', label: 'Hồng' },
        { from: 'gray-500', to: 'gray-600', label: 'Xám' },
        { from: 'orange-500', to: 'orange-600', label: 'Cam' },
        { from: 'teal-500', to: 'teal-600', label: 'Xanh ngọc' },
        { from: 'cyan-500', to: 'cyan-600', label: 'Xanh lơ' },
        { from: 'emerald-500', to: 'emerald-600', label: 'Xanh lục bảo' }
    ]; const [formData, setFormData] = useState<FlightPageSeoConfig>({
        title: initialData?.flightPage?.title || 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
        description: initialData?.flightPage?.description || 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
        keywords: initialData?.flightPage?.keywords || 'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
        indexFollow: initialData?.flightPage?.indexFollow !== undefined ? initialData.flightPage.indexFollow : true,
        defaultOrigin: initialData?.flightPage?.defaultOrigin || 'HAN',
        defaultDestination: initialData?.flightPage?.defaultDestination || 'SGN',
        routeTitleFormat: initialData?.flightPage?.routeTitleFormat || 'Vé máy bay [origin] đi [destination]',
        oneWayText: initialData?.flightPage?.oneWayText || ' - Một chiều',
        roundTripText: initialData?.flightPage?.roundTripText || ' - Khứ hồi',
        defaultFlightSearchContent: initialData?.flightPage?.defaultFlightSearchContent || {
            heroTitle: 'Tìm chuyến bay giá tốt nhất',
            heroDescription: 'So sánh và đặt vé máy bay giá rẻ từ nhiều hãng hàng không uy tín',
            roundTripTabText: 'Khứ hồi',
            oneWayTabText: 'Một chiều',
            features: [
                {
                    id: 'feature1',
                    title: 'Giá tốt nhất',
                    description: 'So sánh giá vé từ nhiều hãng hàng không để tìm giá tốt nhất cho chuyến bay của bạn.',
                    iconName: 'Sparkles',
                    gradientFrom: 'blue-500',
                    gradientTo: 'blue-600'
                },
                {
                    id: 'feature2',
                    title: 'Đặt vé nhanh chóng',
                    description: 'Quy trình đặt vé đơn giản, nhanh chóng giúp bạn tiết kiệm thời gian và công sức.',
                    iconName: 'Clock',
                    gradientFrom: 'blue-600',
                    gradientTo: 'blue-700'
                },
                {
                    id: 'feature3',
                    title: 'Thanh toán an toàn',
                    description: 'Thanh toán an toàn, bảo mật với nhiều phương thức thanh toán khác nhau.',
                    iconName: 'CreditCard',
                    gradientFrom: 'blue-700',
                    gradientTo: 'blue-800'
                }
            ]
        }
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
    };    // Handler cho việc thay đổi trạng thái index/follow
    const handleToggleChange = (checked: boolean) => {
        setFormData(prev => ({
            ...prev,
            indexFollow: checked
        }));
    };

    // Handler cho việc thay đổi content của DefaultFlightSearch
    const handleFlightSearchContentChange = (field: keyof DefaultFlightSearchContent, value: unknown) => {
        setFormData(prev => ({
            ...prev,
            defaultFlightSearchContent: {
                ...prev.defaultFlightSearchContent,
                [field]: value
            }
        }));
    };

    // Handler cho việc thay đổi feature
    const handleFeatureChange = (index: number, field: keyof DefaultFlightSearchFeature, value: string) => {
        setFormData(prev => ({
            ...prev,
            defaultFlightSearchContent: {
                ...prev.defaultFlightSearchContent,
                features: prev.defaultFlightSearchContent?.features?.map((feature, i) =>
                    i === index ? { ...feature, [field]: value } : feature
                ) || []
            }
        }));
    };

    // Handler để thêm feature mới
    const handleAddFeature = () => {
        const newFeature: DefaultFlightSearchFeature = {
            id: `feature${Date.now()}`,
            title: 'Tiêu đề mới',
            description: 'Mô tả mới',
            iconName: 'Sparkles',
            gradientFrom: 'blue-500',
            gradientTo: 'blue-600'
        };

        setFormData(prev => ({
            ...prev,
            defaultFlightSearchContent: {
                ...prev.defaultFlightSearchContent,
                features: [...(prev.defaultFlightSearchContent?.features || []), newFeature]
            }
        }));
    };

    // Handler để xóa feature
    const handleRemoveFeature = (index: number) => {
        setFormData(prev => ({
            ...prev,
            defaultFlightSearchContent: {
                ...prev.defaultFlightSearchContent,
                features: prev.defaultFlightSearchContent?.features?.filter((_, i) => i !== index) || []
            }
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
                            </div>                        </AdminCard>

                        {/* DefaultFlightSearch Content Configuration */}
                        <AdminCard title="Cấu hình nội dung trang tìm kiếm vé máy bay" className="mt-4">
                            <div className="space-y-6">
                                {/* Hero Section */}
                                <div className="space-y-4">
                                    <h4 className="text-sm font-medium text-gray-700">Hero Section</h4>

                                    <Input
                                        label="Tiêu đề chính (Hero Title)"
                                        name="heroTitle"
                                        id="heroTitle"
                                        value={formData.defaultFlightSearchContent?.heroTitle || ''}
                                        onChange={(e) => handleFlightSearchContentChange('heroTitle', e.target.value)}
                                        placeholder="Tìm chuyến bay giá tốt nhất"
                                    />

                                    <TextArea
                                        label="Mô tả (Hero Description)"
                                        name="heroDescription"
                                        id="heroDescription"
                                        value={formData.defaultFlightSearchContent?.heroDescription || ''}
                                        onChange={(e) => handleFlightSearchContentChange('heroDescription', e.target.value)}
                                        placeholder="So sánh và đặt vé máy bay giá rẻ từ nhiều hãng hàng không uy tín"
                                        rows={2}
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Text tab Khứ hồi"
                                            name="roundTripTabText"
                                            id="roundTripTabText"
                                            value={formData.defaultFlightSearchContent?.roundTripTabText || ''}
                                            onChange={(e) => handleFlightSearchContentChange('roundTripTabText', e.target.value)}
                                            placeholder="Khứ hồi"
                                        />

                                        <Input
                                            label="Text tab Một chiều"
                                            name="oneWayTabText"
                                            id="oneWayTabText"
                                            value={formData.defaultFlightSearchContent?.oneWayTabText || ''}
                                            onChange={(e) => handleFlightSearchContentChange('oneWayTabText', e.target.value)}
                                            placeholder="Một chiều"
                                        />
                                    </div>
                                </div>

                                {/* Features Section */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-medium text-gray-700">Tính năng nổi bật</h4>                                        <Button
                                            type="button"
                                            onClick={handleAddFeature}
                                            variant="outline"
                                            size="sm"
                                            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300 hover:bg-blue-50"
                                        >
                                            <Plus size={16} />
                                            Thêm tính năng
                                        </Button>
                                    </div>

                                    {formData.defaultFlightSearchContent?.features?.map((feature, index) => (
                                        <div key={feature.id} className="border border-gray-200 rounded-lg p-4 space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h5 className="text-sm font-medium text-gray-600">Tính năng {index + 1}</h5>                                                {(formData.defaultFlightSearchContent?.features?.length || 0) > 1 && (
                                                    <Button
                                                        type="button"
                                                        onClick={() => handleRemoveFeature(index)}
                                                        variant="outline"
                                                        size="sm"
                                                        className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300 hover:bg-red-50 flex items-center gap-1"
                                                    >
                                                        <Trash2 size={14} />
                                                        Xóa
                                                    </Button>
                                                )}
                                            </div>

                                            <div className="grid grid-cols-1 gap-4">                                                <Input
                                                label="Tiêu đề"
                                                id={`feature-title-${index}`}
                                                name={`feature-title-${index}`}
                                                value={feature.title}
                                                onChange={(e) => handleFeatureChange(index, 'title', e.target.value)}
                                                placeholder="Nhập tiêu đề tính năng"
                                            />

                                                <TextArea
                                                    label="Mô tả"
                                                    id={`feature-description-${index}`}
                                                    name={`feature-description-${index}`}
                                                    value={feature.description}
                                                    onChange={(e) => handleFeatureChange(index, 'description', e.target.value)}
                                                    placeholder="Nhập mô tả tính năng"
                                                    rows={2}
                                                />                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                                            Icon
                                                        </label>
                                                        <select
                                                            value={feature.iconName}
                                                            onChange={(e) => handleFeatureChange(index, 'iconName', e.target.value)}
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                        >
                                                            {availableIcons.map(icon => (
                                                                <option key={icon.value} value={icon.value}>
                                                                    {icon.label}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                                            Màu gradient
                                                        </label>
                                                        <select
                                                            value={`${feature.gradientFrom}_${feature.gradientTo}`}
                                                            onChange={(e) => {
                                                                const [from, to] = e.target.value.split('_');
                                                                handleFeatureChange(index, 'gradientFrom', from);
                                                                handleFeatureChange(index, 'gradientTo', to);
                                                            }}
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                        >
                                                            {availableGradients.map(gradient => (
                                                                <option key={`${gradient.from}_${gradient.to}`} value={`${gradient.from}_${gradient.to}`}>
                                                                    {gradient.label}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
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
