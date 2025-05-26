'use client';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { updateHomePageWithThumbnail } from '@/actions/staticPageActions';
import { HomePageSeoConfig, HomePageSeoUpdateRequest, TestimonialItem } from '@/types/staticPage';
import { MediaFile } from '@/types/media';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import AdminCard from '@/components/molecules/AdminCard';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import { Save, PlusCircle, Trash, Star } from 'lucide-react';

interface HomePageTabProps {
    initialData: {
        homePage: HomePageSeoConfig;
        heroImage?: MediaFile | null;
    };
    onUpdateSuccess?: () => void;
}

const HomePageTab: React.FC<HomePageTabProps> = ({
    initialData,
    onUpdateSuccess
}) => {
    const [formData, setFormData] = useState<HomePageSeoUpdateRequest>(initialData.homePage);
    const [isLoading, setIsLoading] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [thumbnailImage, setThumbnailImage] = useState<MediaFile | null>(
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
    };

    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    };    // Testimonials management
    const addTestimonial = () => {
        const newTestimonial: TestimonialItem = {
            id: Date.now().toString(),
            name: '',
            position: '',
            company: '',
            rating: 5,
            comment: ''
        };
        setFormData(prev => ({
            ...prev,
            testimonialsContent: {
                ...prev.testimonialsContent,
                testimonials: [...(prev.testimonialsContent?.testimonials || []), newTestimonial]
            }
        }));
    };

    const removeTestimonial = (index: number) => {
        setFormData(prev => ({
            ...prev,
            testimonialsContent: {
                ...prev.testimonialsContent,
                testimonials: prev.testimonialsContent?.testimonials?.filter((_, i) => i !== index) || []
            }
        }));
    };

    const updateTestimonial = (index: number, field: keyof TestimonialItem, value: string | number) => {
        setFormData(prev => ({
            ...prev,
            testimonialsContent: {
                ...prev.testimonialsContent,
                testimonials: prev.testimonialsContent?.testimonials?.map((testimonial, i) =>
                    i === index ? { ...testimonial, [field]: value } : testimonial
                ) || []
            }
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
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
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Page Title Configuration */}
            <AdminCard title="Cấu hình tên trang chủ">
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

            {/* Global Destinations Section Configuration */}
            <AdminCard title="Cấu hình phần Điểm đến toàn cầu">
                <div className="space-y-4">
                    <Input
                        id="globalDestinationSubtitle"
                        label="Tiêu đề phụ"
                        name="globalDestinationContent.subtitle"
                        value={formData.globalDestinationContent?.subtitle || 'Khám phá thế giới'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            globalDestinationContent: {
                                ...prev.globalDestinationContent,
                                subtitle: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: Khám phá thế giới"
                    />

                    <Input
                        id="globalDestinationMainTitle"
                        label="Tiêu đề chính"
                        name="globalDestinationContent.mainTitle"
                        value={formData.globalDestinationContent?.mainTitle || 'KHÁM PHÁ THẾ GIỚI CÙNG VIETNAM TICKETS'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            globalDestinationContent: {
                                ...prev.globalDestinationContent,
                                mainTitle: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: KHÁM PHÁ THẾ GIỚI CÙNG VIETNAM TICKETS"
                    />

                    <TextArea
                        id="globalDestinationDescription"
                        label="Mô tả"
                        name="globalDestinationContent.description"
                        value={formData.globalDestinationContent?.description || 'Với hơn 500 điểm đến hấp dẫn trên toàn thế giới, Vietnam Tickets mang đến cho bạn những trải nghiệm du lịch tuyệt vời với giá cả phải chăng nhất.'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            globalDestinationContent: {
                                ...prev.globalDestinationContent,
                                description: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: Với hơn 500 điểm đến hấp dẫn trên toàn thế giới..."
                        rows={3}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            id="globalDestinationButtonText"
                            label="Văn bản nút bấm"
                            name="globalDestinationContent.buttonText"
                            value={formData.globalDestinationContent?.buttonText || 'Đặt vé ngay'}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                globalDestinationContent: {
                                    ...prev.globalDestinationContent,
                                    buttonText: e.target.value
                                }
                            }))}
                            placeholder="Ví dụ: Đặt vé ngay"
                        />

                        <Input
                            id="globalDestinationPopularSubtitle"
                            label="Tiêu đề phụ điểm đến phổ biến"
                            name="globalDestinationContent.popularSubtitle"
                            value={formData.globalDestinationContent?.popularSubtitle || 'Điểm đến phổ biến'}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                globalDestinationContent: {
                                    ...prev.globalDestinationContent,
                                    popularSubtitle: e.target.value
                                }
                            }))}
                            placeholder="Ví dụ: Điểm đến phổ biến"
                        />
                    </div>

                    <Input
                        id="globalDestinationPopularTitle"
                        label="Tiêu đề điểm đến phổ biến"
                        name="globalDestinationContent.popularTitle"
                        value={formData.globalDestinationContent?.popularTitle || 'Những điểm đến hấp dẫn nhất'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            globalDestinationContent: {
                                ...prev.globalDestinationContent,
                                popularTitle: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: Những điểm đến hấp dẫn nhất"
                    />
                </div>
            </AdminCard>

            {/* VN Destinations Section Configuration */}
            <AdminCard title="Cấu hình phần Điểm đến Việt Nam">
                <div className="space-y-4">
                    <Input
                        id="vnDestinationSubtitle"
                        label="Tiêu đề phụ"
                        name="vnDestinationContent.subtitle"
                        value={formData.vnDestinationContent?.subtitle || 'Điểm đến nổi bật'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            vnDestinationContent: {
                                ...prev.vnDestinationContent,
                                subtitle: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: Điểm đến nổi bật"
                    />

                    <Input
                        id="vnDestinationTitle"
                        label="Tiêu đề chính"
                        name="vnDestinationContent.title"
                        value={formData.vnDestinationContent?.title || 'Khám phá Việt Nam'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            vnDestinationContent: {
                                ...prev.vnDestinationContent,
                                title: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: Khám phá Việt Nam"
                    />

                    <TextArea
                        id="vnDestinationDescription"
                        label="Mô tả"
                        name="vnDestinationContent.description"
                        value={formData.vnDestinationContent?.description || 'Việt Nam với vẻ đẹp thiên nhiên đa dạng và văn hóa phong phú, từ vịnh Hạ Long huyền thoại đến những bãi biển tuyệt đẹp miền Trung và Nam.'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            vnDestinationContent: {
                                ...prev.vnDestinationContent,
                                description: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: Việt Nam với vẻ đẹp thiên nhiên đa dạng và văn hóa phong phú..."
                        rows={3}
                    />
                </div>
            </AdminCard>

            {/* Testimonials Section Configuration */}
            <AdminCard
                title="Cấu hình phần Đánh giá khách hàng"
                titleRight={
                    <Button
                        type="button"
                        onClick={addTestimonial}
                        size="sm"
                        variant="secondary"
                        className="flex items-center gap-1"
                    >
                        <PlusCircle className="h-4 w-4" />
                        <span>Thêm đánh giá</span>
                    </Button>
                }
            >
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            id="testimonialsSubtitle"
                            label="Tiêu đề phụ"
                            name="testimonialsContent.subtitle"
                            value={formData.testimonialsContent?.subtitle || 'Đánh giá từ khách hàng'}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                testimonialsContent: {
                                    ...prev.testimonialsContent,
                                    subtitle: e.target.value
                                }
                            }))}
                            placeholder="Ví dụ: Đánh giá từ khách hàng"
                        />

                        <Input
                            id="testimonialsTitle"
                            label="Tiêu đề chính"
                            name="testimonialsContent.title"
                            value={formData.testimonialsContent?.title || 'Khách hàng nghĩ gì về chúng tôi?'}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                testimonialsContent: {
                                    ...prev.testimonialsContent,
                                    title: e.target.value
                                }
                            }))}
                            placeholder="Ví dụ: Khách hàng nghĩ gì về chúng tôi?"
                        />
                    </div>

                    <TextArea
                        id="testimonialsDescription"
                        label="Mô tả"
                        name="testimonialsContent.description"
                        value={formData.testimonialsContent?.description || 'Khám phá những trải nghiệm thực tế từ khách hàng đã sử dụng dịch vụ của chúng tôi.'}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            testimonialsContent: {
                                ...prev.testimonialsContent,
                                description: e.target.value
                            }
                        }))}
                        placeholder="Ví dụ: Khám phá những trải nghiệm thực tế từ khách hàng..."
                        rows={3}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            id="testimonialsStatsTitle"
                            label="Tiêu đề thống kê"
                            name="testimonialsContent.statsTitle"
                            value={formData.testimonialsContent?.statsTitle || 'Đánh giá xuất sắc'}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                testimonialsContent: {
                                    ...prev.testimonialsContent,
                                    statsTitle: e.target.value
                                }
                            }))}
                            placeholder="Ví dụ: Đánh giá xuất sắc"
                        />

                        <Input
                            id="testimonialsStatsSubtitle"
                            label="Tiêu đề phụ thống kê"
                            name="testimonialsContent.statsSubtitle"
                            value={formData.testimonialsContent?.statsSubtitle || 'Trên 95% khách hàng hài lòng'}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                testimonialsContent: {
                                    ...prev.testimonialsContent,
                                    statsSubtitle: e.target.value
                                }
                            }))}
                            placeholder="Ví dụ: Trên 95% khách hàng hài lòng"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">                        <Input
                        id="testimonialsRating"
                        label="Điểm đánh giá"
                        name="testimonialsContent.rating"
                        type="text"
                        value={(formData.testimonialsContent?.rating || 4.9).toString()}
                        onChange={(e) => {
                            const value = e.target.value;
                            // Allow only numbers and one decimal point
                            if (value === '' || /^\d*\.?\d*$/.test(value)) {
                                if (value === '') {
                                    setFormData(prev => ({
                                        ...prev,
                                        testimonialsContent: {
                                            ...prev.testimonialsContent,
                                            rating: 4.9
                                        }
                                    }));
                                } else {
                                    const numValue = parseFloat(value);
                                    if (!isNaN(numValue)) {
                                        // Clamp value between 0 and 5
                                        const clampedValue = Math.min(Math.max(numValue, 0), 5);
                                        setFormData(prev => ({
                                            ...prev,
                                            testimonialsContent: {
                                                ...prev.testimonialsContent,
                                                rating: clampedValue
                                            }
                                        }));
                                    }
                                }
                            }
                        }}
                        placeholder="Nhập từ 0.0 đến 5.0"
                    />

                        <Input
                            id="testimonialsRatingText"
                            label="Văn bản đánh giá"
                            name="testimonialsContent.ratingText"
                            value={formData.testimonialsContent?.ratingText || '4.9/5'}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                testimonialsContent: {
                                    ...prev.testimonialsContent,
                                    ratingText: e.target.value
                                }
                            }))}
                            placeholder="Ví dụ: 4.9/5"
                        />
                    </div>

                    {/* Testimonials List */}
                    <div className="space-y-4">
                        <h4 className="font-medium text-gray-700">Danh sách đánh giá khách hàng</h4>
                        {formData.testimonialsContent?.testimonials?.map((testimonial, index) => (
                            <div key={testimonial.id} className="bg-gray-50 p-4 rounded-md">
                                <div className="flex justify-between items-center mb-3">
                                    <h5 className="font-medium">Đánh giá {index + 1}</h5>
                                    <Button
                                        type="button"
                                        onClick={() => removeTestimonial(index)}
                                        size="sm"
                                        variant="danger"
                                        className="flex items-center gap-1"
                                    >
                                        <Trash className="h-4 w-4" />
                                        <span>Xóa</span>
                                    </Button>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <Input
                                        label="Tên khách hàng"
                                        id={`testimonialName-${index}`}
                                        name={`testimonialName-${index}`}
                                        value={testimonial.name}
                                        onChange={(e) => updateTestimonial(index, 'name', e.target.value)}
                                        placeholder="Ví dụ: Nguyễn Văn A"
                                    />

                                    <Input
                                        label="Chức vụ"
                                        id={`testimonialPosition-${index}`}
                                        name={`testimonialPosition-${index}`}
                                        value={testimonial.position}
                                        onChange={(e) => updateTestimonial(index, 'position', e.target.value)}
                                        placeholder="Ví dụ: Giám đốc"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <Input
                                        label="Công ty"
                                        id={`testimonialCompany-${index}`}
                                        name={`testimonialCompany-${index}`}
                                        value={testimonial.company}
                                        onChange={(e) => updateTestimonial(index, 'company', e.target.value)}
                                        placeholder="Ví dụ: ABC Company"
                                    />

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Điểm đánh giá
                                        </label>
                                        <div className="flex items-center space-x-2">                                            <Input
                                            id={`testimonialRating-${index}`}
                                            name={`testimonialRating-${index}`}
                                            type="text"
                                            value={testimonial.rating.toString()}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                // Allow only numbers and one decimal point
                                                if (value === '' || /^\d*\.?\d*$/.test(value)) {
                                                    if (value === '') {
                                                        updateTestimonial(index, 'rating', 5);
                                                    } else {
                                                        const numValue = parseFloat(value);
                                                        if (!isNaN(numValue)) {
                                                            // Clamp value between 1 and 5
                                                            const clampedValue = Math.min(Math.max(numValue, 1), 5);
                                                            updateTestimonial(index, 'rating', clampedValue);
                                                        }
                                                    }
                                                }
                                            }}
                                            placeholder="Nhập từ 1.0 đến 5.0"
                                        /><div className="flex">
                                                {[1, 2, 3, 4, 5].map((star) => {
                                                    const rating = testimonial.rating;
                                                    const isFullStar = star <= rating;
                                                    const isHalfStar = star - 0.5 <= rating && star > rating;

                                                    return (
                                                        <Star
                                                            key={star}
                                                            className={`h-4 w-4 ${isFullStar
                                                                ? 'text-yellow-400 fill-current'
                                                                : isHalfStar
                                                                    ? 'text-yellow-400 fill-current opacity-50'
                                                                    : 'text-gray-300'
                                                                }`}
                                                        />
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>                                </div>

                                <TextArea
                                    label="Nội dung đánh giá"
                                    id={`testimonialComment-${index}`}
                                    name={`testimonialComment-${index}`}
                                    value={testimonial.comment}
                                    onChange={(e) => updateTestimonial(index, 'comment', e.target.value)}
                                    placeholder="Ví dụ: Dịch vụ tuyệt vời, nhân viên hỗ trợ nhiệt tình..."
                                    rows={3}
                                />
                            </div>
                        ))}

                        {(!formData.testimonialsContent?.testimonials || formData.testimonialsContent.testimonials.length === 0) && (
                            <div className="text-center py-8 text-gray-500">
                                Chưa có đánh giá nào. Nhấn &quot;Thêm đánh giá&quot; để bắt đầu.
                            </div>
                        )}
                    </div>
                </div>
            </AdminCard>

            {/* Trust Section Configuration */}
            <AdminCard
                title="Cấu hình phần Thống kê tin cậy"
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
                        placeholder="Nhập tiêu đề phần thống kê tin cậy"
                    />

                    <Input
                        label="Tiêu đề phụ"
                        name="trustSectionSubtitle"
                        id="trustSectionSubtitle"
                        value={formData.trustSectionSubtitle || ''}
                        onChange={handleChange}
                        placeholder="Nhập tiêu đề phụ phần thống kê tin cậy"
                    />

                    {/* Trust Stats */}
                    <div className="space-y-4">
                        <h4 className="font-medium text-gray-700">Danh sách thống kê</h4>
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
                                </div>
                                <div className="grid grid-cols-2 gap-4">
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
