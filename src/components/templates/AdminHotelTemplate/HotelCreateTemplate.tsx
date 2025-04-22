'use client';
import React, { useState } from 'react';
import { Save, RefreshCw } from 'lucide-react';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';

// Define interface for form data structure
interface HotelFormData {
    title: string;
    location: string;
    description: string;
    starHotel: number;
    keywords: string;
    slug: string;
    priceRange: {
        min: number;
        max: number;
    };
    checkInTime: string;
    checkOutTime: string;
    amenities: string[];
}

const HotelCreateTemplate: React.FC = () => {
    const [formData, setFormData] = useState<HotelFormData>({
        title: '',
        location: '',
        description: '',
        starHotel: 4,
        keywords: '',
        slug: '',
        priceRange: {
            min: 500000,
            max: 2000000
        },
        checkInTime: '14:00',
        checkOutTime: '12:00',
        amenities: ['Hồ bơi', 'Wifi miễn phí', 'Bãi đỗ xe', 'Bữa sáng miễn phí', 'Máy điều hòa']
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            if (parent === 'priceRange' && (child === 'min' || child === 'max')) {
                setFormData(prev => ({
                    ...prev,
                    priceRange: {
                        ...prev.priceRange,
                        [child]: value
                    }
                }));
            }
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleAmenityToggle = (amenity: string) => {
        setFormData(prev => {
            const currentAmenities = [...prev.amenities];
            if (currentAmenities.includes(amenity)) {
                return {
                    ...prev,
                    amenities: currentAmenities.filter(a => a !== amenity)
                };
            } else {
                return {
                    ...prev,
                    amenities: [...currentAmenities, amenity]
                };
            }
        });
    };

    const generateSlug = () => {
        if (!formData.title) return;

        // Convert to lowercase, replace spaces with hyphens, remove special characters
        const slug = formData.title
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Remove accents
            .replace(/[đĐ]/g, 'd')
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-');

        setFormData(prev => ({
            ...prev,
            slug
        }));
    };

    // Update the handleSubmit function to match the AdminPageHeader onClick type
    const handleSubmit = (e?: React.MouseEvent<HTMLButtonElement> | React.FormEvent<HTMLFormElement> | undefined) => {
        if (e) {
            e.preventDefault();
        }
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            console.log('Submitted hotel data:', formData);
            setIsSubmitting(false);
            // Redirect would happen here in a real implementation
        }, 1500);
    };

    // Common amenities for selection
    const commonAmenities = [
        'Hồ bơi', 'Wifi miễn phí', 'Bãi đỗ xe', 'Bữa sáng miễn phí',
        'Máy điều hòa', 'Phòng gym', 'Spa', 'Nhà hàng', 'Quầy bar',
        'Dịch vụ phòng 24h', 'Đưa đón sân bay', 'Phòng họp', 'Khu vui chơi trẻ em',
        'Tiện nghi BBQ', 'An ninh 24h', 'Dịch vụ giặt là'
    ];

    return (
        <div className="space-y-6">
            <AdminPageHeader
                title="Thêm khách sạn mới"
                actionButtons={[
                    {
                        label: isSubmitting ? "Đang lưu..." : "Lưu khách sạn",
                        icon: isSubmitting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />,
                        variant: "primary",
                        onClick: handleSubmit,
                    }
                ]}
            />

            {/* Main content */}
            <div className="bg-white rounded-md shadow-sm">
                <div className="p-6 border-b border-gray-200">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {/* Tên khách sạn */}
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                                    Tên khách sạn <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    onBlur={generateSlug}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            {/* Slug */}
                            <div>
                                <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-1">
                                    Slug <span className="text-red-500">*</span>
                                </label>
                                <div className="flex">
                                    <input
                                        type="text"
                                        id="slug"
                                        name="slug"
                                        value={formData.slug}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={generateSlug}
                                        className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md hover:bg-gray-200"
                                    >
                                        <RefreshCw size={16} />
                                    </button>
                                </div>
                                <p className="mt-1 text-xs text-gray-500">URL của khách sạn sẽ là: /hotels/{formData.slug}</p>
                            </div>

                            {/* Vị trí */}
                            <div>
                                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                                    Vị trí <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            {/* Xếp hạng sao */}
                            <div>
                                <label htmlFor="starHotel" className="block text-sm font-medium text-gray-700 mb-1">
                                    Xếp hạng sao <span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="starHotel"
                                    name="starHotel"
                                    value={formData.starHotel}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                >
                                    <option value={1}>1 sao</option>
                                    <option value={2}>2 sao</option>
                                    <option value={3}>3 sao</option>
                                    <option value={4}>4 sao</option>
                                    <option value={5}>5 sao</option>
                                </select>
                            </div>

                            {/* Giá tối thiểu */}
                            <div>
                                <label htmlFor="priceRange.min" className="block text-sm font-medium text-gray-700 mb-1">
                                    Giá tối thiểu (VND) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    id="priceRange.min"
                                    name="priceRange.min"
                                    value={formData.priceRange.min}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min={0}
                                    step={100000}
                                    required
                                />
                            </div>

                            {/* Giá tối đa */}
                            <div>
                                <label htmlFor="priceRange.max" className="block text-sm font-medium text-gray-700 mb-1">
                                    Giá tối đa (VND) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    id="priceRange.max"
                                    name="priceRange.max"
                                    value={formData.priceRange.max}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min={0}
                                    step={100000}
                                    required
                                />
                            </div>

                            {/* Giờ nhận phòng */}
                            <div>
                                <label htmlFor="checkInTime" className="block text-sm font-medium text-gray-700 mb-1">
                                    Giờ nhận phòng
                                </label>
                                <input
                                    type="time"
                                    id="checkInTime"
                                    name="checkInTime"
                                    value={formData.checkInTime}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Giờ trả phòng */}
                            <div>
                                <label htmlFor="checkOutTime" className="block text-sm font-medium text-gray-700 mb-1">
                                    Giờ trả phòng
                                </label>
                                <input
                                    type="time"
                                    id="checkOutTime"
                                    name="checkOutTime"
                                    value={formData.checkOutTime}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        {/* Mô tả */}
                        <div className="mb-6">
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                Mô tả <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows={5}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Keywords */}
                        <div className="mb-6">
                            <label htmlFor="keywords" className="block text-sm font-medium text-gray-700 mb-1">
                                Từ khóa (ngăn cách bằng dấu phẩy)
                            </label>
                            <input
                                type="text"
                                id="keywords"
                                name="keywords"
                                value={formData.keywords}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Ví dụ: hồ bơi, gần biển, buffet sáng, ..."
                            />
                        </div>

                        {/* Tiện nghi */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tiện nghi khách sạn
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {commonAmenities.map((amenity) => (
                                    <div
                                        key={amenity}
                                        className={`flex items-center border rounded-md px-3 py-2 cursor-pointer ${formData.amenities.includes(amenity)
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-300 hover:bg-gray-50'
                                            }`}
                                        onClick={() => handleAmenityToggle(amenity)}
                                    >
                                        <div className={`w-4 h-4 flex-shrink-0 mr-2 rounded border ${formData.amenities.includes(amenity)
                                            ? 'bg-blue-500 border-blue-500'
                                            : 'border-gray-300'
                                            }`}>
                                            {formData.amenities.includes(amenity) && (
                                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                        <span className="text-sm">{amenity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default HotelCreateTemplate;
