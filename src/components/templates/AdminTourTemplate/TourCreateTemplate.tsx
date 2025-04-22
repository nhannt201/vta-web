'use client';
import React, { useState } from 'react';
import { Save, Plus, X, RefreshCw, Calendar } from 'lucide-react';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';

// Define TypeScript interfaces for the form data structure
interface Meal {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
}

interface ItineraryDay {
    day: number;
    title: string;
    description: string;
    meals: Meal;
    activities: string[];
    accommodation: string;
}

interface TourFormData {
    title: string;
    location: string;
    description: string;
    starRating: number;
    keywords: string;
    slug: string;
    tourType: string[];
    transportationType: string[];
    duration: {
        days: number;
        nights: number;
    };
    departureLocations: string[];
    price: number;
    discount: number;
    tourCapacity: number;
    itinerary: ItineraryDay[];
}

const TourCreateTemplate: React.FC = () => {
    const [formData, setFormData] = useState<TourFormData>({
        title: '',
        location: '',
        description: '',
        starRating: 4,
        keywords: '',
        slug: '',
        tourType: ['City Tour'],
        transportationType: ['Bus'],
        duration: {
            days: 3,
            nights: 2
        },
        departureLocations: ['Hà Nội'],
        price: 2000000,
        discount: 0,
        tourCapacity: 20,
        itinerary: [
            {
                day: 1,
                title: 'Ngày 1: Khởi hành',
                description: 'Mô tả lịch trình ngày 1',
                meals: {
                    breakfast: false,
                    lunch: true,
                    dinner: true
                },
                activities: ['Khởi hành', 'Tham quan điểm A', 'Ăn tối'],
                accommodation: 'Khách sạn A',
            }
        ]
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => {
                // Get the parent property and ensure it's treated as an object
                const parentObj = prev[parent as keyof TourFormData];

                // Only proceed if parentObj is an object
                if (parentObj && typeof parentObj === 'object') {
                    return {
                        ...prev,
                        [parent]: {
                            ...parentObj,
                            [child]: value
                        }
                    };
                }

                // Return unchanged state if parent is not an object
                return prev;
            });
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleTourTypeChange = (types: string[]) => {
        setFormData(prev => ({
            ...prev,
            tourType: types
        }));
    };

    const handleTransportationTypeChange = (types: string[]) => {
        setFormData(prev => ({
            ...prev,
            transportationType: types
        }));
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

    const addItineraryDay = () => {
        const newDay = formData.itinerary.length + 1;
        setFormData(prev => ({
            ...prev,
            itinerary: [
                ...prev.itinerary,
                {
                    day: newDay,
                    title: `Ngày ${newDay}: `,
                    description: '',
                    meals: {
                        breakfast: true,
                        lunch: true,
                        dinner: true
                    },
                    activities: [],
                    accommodation: newDay === prev.duration.days ? 'Trở về điểm khởi hành' : ''
                }
            ]
        }));
    };

    const removeItineraryDay = (index: number) => {
        if (formData.itinerary.length <= 1) return;

        setFormData(prev => ({
            ...prev,
            itinerary: prev.itinerary
                .filter((_, i) => i !== index)
                .map((day, i) => ({
                    ...day,
                    day: i + 1
                }))
        }));
    };

    const handleItineraryChange = (index: number, field: string, value: string | boolean | string[]) => {
        setFormData(prev => ({
            ...prev,
            itinerary: prev.itinerary.map((day, i) =>
                i === index ? { ...day, [field]: value } : day
            )
        }));
    };

    const handleMealChange = (index: number, meal: 'breakfast' | 'lunch' | 'dinner', checked: boolean) => {
        setFormData(prev => ({
            ...prev,
            itinerary: prev.itinerary.map((day, i) =>
                i === index ? {
                    ...day,
                    meals: { ...day.meals, [meal]: checked }
                } : day
            )
        }));
    };

    const handleAddActivity = (index: number) => {
        const activityInput = document.getElementById(`activity-input-${index}`) as HTMLInputElement;
        if (!activityInput || !activityInput.value.trim()) return;

        const newActivity = activityInput.value.trim();
        setFormData(prev => ({
            ...prev,
            itinerary: prev.itinerary.map((day, i) =>
                i === index ? {
                    ...day,
                    activities: [...day.activities, newActivity]
                } : day
            )
        }));

        activityInput.value = '';
    };

    const removeActivity = (dayIndex: number, activityIndex: number) => {
        setFormData(prev => ({
            ...prev,
            itinerary: prev.itinerary.map((day, i) =>
                i === dayIndex ? {
                    ...day,
                    activities: day.activities.filter((_, j) => j !== activityIndex)
                } : day
            )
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
            console.log('Submitted tour data:', formData);
            setIsSubmitting(false);
            // Redirect would happen here in a real implementation
        }, 1500);
    };

    // Common tour types for selection
    const tourTypes = [
        'City Tour', 'Adventure', 'Beach', 'Cultural', 'Eco Tour',
        'Food Tour', 'Historical', 'Honeymoon', 'Luxury', 'Nature',
        'Photography', 'Pilgrimage', 'Shopping', 'Wildlife', 'Wine Tour'
    ];

    // Transportation types
    const transportationTypes = [
        'Bus', 'Train', 'Plane', 'Boat', 'Car', 'Motorcycle', 'Walking', 'Bicycle'
    ];

    return (
        <div className="space-y-6">
            {/* Header moved outside the white container and simplified */}
            <AdminPageHeader
                title="Thêm tour du lịch mới"
                actionButtons={[
                    {
                        label: isSubmitting ? "Đang lưu..." : "Lưu tour",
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
                            {/* Tên tour */}
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                                    Tên tour <span className="text-red-500">*</span>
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
                                <p className="mt-1 text-xs text-gray-500">URL của tour sẽ là: /tours/{formData.slug}</p>
                            </div>

                            {/* Vị trí */}
                            <div>
                                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                                    Địa điểm <span className="text-red-500">*</span>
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
                                <label htmlFor="starRating" className="block text-sm font-medium text-gray-700 mb-1">
                                    Xếp hạng <span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="starRating"
                                    name="starRating"
                                    value={formData.starRating}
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

                            {/* Giá tour */}
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                                    Giá tour (VND) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min={0}
                                    step={100000}
                                    required
                                />
                            </div>

                            {/* Giảm giá */}
                            <div>
                                <label htmlFor="discount" className="block text-sm font-medium text-gray-700 mb-1">
                                    Giảm giá (%)
                                </label>
                                <input
                                    type="number"
                                    id="discount"
                                    name="discount"
                                    value={formData.discount}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min={0}
                                    max={100}
                                />
                            </div>

                            {/* Thời gian tour - Ngày */}
                            <div>
                                <label htmlFor="duration.days" className="block text-sm font-medium text-gray-700 mb-1">
                                    Số ngày <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    id="duration.days"
                                    name="duration.days"
                                    value={formData.duration.days}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min={1}
                                    required
                                />
                            </div>

                            {/* Thời gian tour - Đêm */}
                            <div>
                                <label htmlFor="duration.nights" className="block text-sm font-medium text-gray-700 mb-1">
                                    Số đêm <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    id="duration.nights"
                                    name="duration.nights"
                                    value={formData.duration.nights}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min={0}
                                    required
                                />
                            </div>

                            {/* Sức chứa tour */}
                            <div>
                                <label htmlFor="tourCapacity" className="block text-sm font-medium text-gray-700 mb-1">
                                    Sức chứa tối đa <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    id="tourCapacity"
                                    name="tourCapacity"
                                    value={formData.tourCapacity}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min={1}
                                    required
                                />
                            </div>

                            {/* Điểm khởi hành */}
                            <div>
                                <label htmlFor="departureLocations" className="block text-sm font-medium text-gray-700 mb-1">
                                    Điểm khởi hành <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="departureLocations"
                                    name="departureLocations"
                                    value={formData.departureLocations.join(', ')}
                                    onChange={(e) => {
                                        const locations = e.target.value.split(',').map(loc => loc.trim()).filter(Boolean);
                                        setFormData(prev => ({ ...prev, departureLocations: locations }));
                                    }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Hà Nội, Hồ Chí Minh, ..."
                                    required
                                />
                                <p className="mt-1 text-xs text-gray-500">Ngăn cách bằng dấu phẩy</p>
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
                                rows={3}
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
                                placeholder="Ví dụ: du lịch, biển, núi, ẩm thực, ..."
                            />
                        </div>

                        {/* Loại tour */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Loại tour <span className="text-red-500">*</span>
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {tourTypes.map((type) => (
                                    <div
                                        key={type}
                                        className={`flex items-center border rounded-md px-3 py-2 cursor-pointer ${formData.tourType.includes(type)
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-300 hover:bg-gray-50'
                                            }`}
                                        onClick={() => {
                                            const updatedTypes = formData.tourType.includes(type)
                                                ? formData.tourType.filter(t => t !== type)
                                                : [...formData.tourType, type];
                                            handleTourTypeChange(updatedTypes);
                                        }}
                                    >
                                        <div className={`w-4 h-4 flex-shrink-0 mr-2 rounded border ${formData.tourType.includes(type)
                                            ? 'bg-blue-500 border-blue-500'
                                            : 'border-gray-300'
                                            }`}>
                                            {formData.tourType.includes(type) && (
                                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                        <span className="text-sm">{type}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Phương tiện di chuyển */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phương tiện di chuyển <span className="text-red-500">*</span>
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {transportationTypes.map((type) => (
                                    <div
                                        key={type}
                                        className={`flex items-center border rounded-md px-3 py-2 cursor-pointer ${formData.transportationType.includes(type)
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-300 hover:bg-gray-50'
                                            }`}
                                        onClick={() => {
                                            const updatedTypes = formData.transportationType.includes(type)
                                                ? formData.transportationType.filter(t => t !== type)
                                                : [...formData.transportationType, type];
                                            handleTransportationTypeChange(updatedTypes);
                                        }}
                                    >
                                        <div className={`w-4 h-4 flex-shrink-0 mr-2 rounded border ${formData.transportationType.includes(type)
                                            ? 'bg-blue-500 border-blue-500'
                                            : 'border-gray-300'
                                            }`}>
                                            {formData.transportationType.includes(type) && (
                                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                        <span className="text-sm">{type}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Lịch trình tour */}
                        <div className="mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Lịch trình tour <span className="text-red-500">*</span>
                                </label>
                                <button
                                    type="button"
                                    onClick={addItineraryDay}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-md text-sm flex items-center"
                                >
                                    <Plus size={16} className="mr-1" />
                                    Thêm ngày
                                </button>
                            </div>

                            {formData.itinerary.map((day, index) => (
                                <div key={index} className="border rounded-md p-4 mb-4">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center">
                                            <Calendar size={18} className="mr-2 text-blue-500" />
                                            <h3 className="font-medium">Ngày {day.day}</h3>
                                        </div>
                                        {formData.itinerary.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeItineraryDay(index)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <X size={18} />
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                        <div>
                                            <label htmlFor={`day-title-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                                                Tiêu đề ngày
                                            </label>
                                            <input
                                                type="text"
                                                id={`day-title-${index}`}
                                                value={day.title}
                                                onChange={(e) => handleItineraryChange(index, 'title', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor={`day-accommodation-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                                                Nơi lưu trú
                                            </label>
                                            <input
                                                type="text"
                                                id={`day-accommodation-${index}`}
                                                value={day.accommodation}
                                                onChange={(e) => handleItineraryChange(index, 'accommodation', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder={index === formData.duration.days - 1 ? "Trở về điểm khởi hành" : "Tên khách sạn/resort"}
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor={`day-description-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                                            Mô tả lịch trình
                                        </label>
                                        <textarea
                                            id={`day-description-${index}`}
                                            value={day.description}
                                            onChange={(e) => handleItineraryChange(index, 'description', e.target.value)}
                                            rows={2}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Bữa ăn
                                        </label>
                                        <div className="flex gap-4">
                                            <div className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    id={`breakfast-${index}`}
                                                    checked={day.meals.breakfast}
                                                    onChange={(e) => handleMealChange(index, 'breakfast', e.target.checked)}
                                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                />
                                                <label htmlFor={`breakfast-${index}`} className="ml-2 text-sm text-gray-700">
                                                    Bữa sáng
                                                </label>
                                            </div>
                                            <div className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    id={`lunch-${index}`}
                                                    checked={day.meals.lunch}
                                                    onChange={(e) => handleMealChange(index, 'lunch', e.target.checked)}
                                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                />
                                                <label htmlFor={`lunch-${index}`} className="ml-2 text-sm text-gray-700">
                                                    Bữa trưa
                                                </label>
                                            </div>
                                            <div className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    id={`dinner-${index}`}
                                                    checked={day.meals.dinner}
                                                    onChange={(e) => handleMealChange(index, 'dinner', e.target.checked)}
                                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                />
                                                <label htmlFor={`dinner-${index}`} className="ml-2 text-sm text-gray-700">
                                                    Bữa tối
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Hoạt động
                                        </label>
                                        <div className="flex flex-wrap gap-2 mb-2">
                                            {day.activities.map((activity, activityIndex) => (
                                                <div key={activityIndex} className="flex items-center bg-blue-50 border border-blue-200 rounded-full px-3 py-1">
                                                    <span className="text-sm text-blue-700">{activity}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeActivity(index, activityIndex)}
                                                        className="ml-1 text-blue-500 hover:text-blue-700"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ))}
                                            {day.activities.length === 0 && (
                                                <p className="text-sm text-gray-500 italic">Chưa có hoạt động nào</p>
                                            )}
                                        </div>
                                        <div className="flex">
                                            <input
                                                type="text"
                                                id={`activity-input-${index}`}
                                                placeholder="Thêm hoạt động mới"
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        e.preventDefault();
                                                        handleAddActivity(index);
                                                    }
                                                }}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => handleAddActivity(index)}
                                                className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md hover:bg-gray-200"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TourCreateTemplate;
