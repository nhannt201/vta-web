'use client';
import React, { useState } from 'react';
import { Save, Plus, Calendar, RefreshCw, X } from 'lucide-react';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';

function PromotionCreateTemplate() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        code: '',
        discountType: 'percent', // 'percent' or 'fixed'
        discountPercent: 10,
        discountAmount: 0,
        startDate: '',
        endDate: '',
        minOrderValue: 0,
        maxDiscount: 0,
        applicableFor: ['tour', 'hotel'],
        isActive: true,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: checked
        }));
    };

    const handleApplicableToggle = (type: string) => {
        setFormData(prev => {
            const currentApplicable = [...prev.applicableFor];
            if (currentApplicable.includes(type)) {
                return {
                    ...prev,
                    applicableFor: currentApplicable.filter(t => t !== type)
                };
            } else {
                return {
                    ...prev,
                    applicableFor: [...currentApplicable, type]
                };
            }
        });
    };

    const generatePromoCode = () => {
        if (!formData.title) return;

        // Extract first letters of each word and add a random number
        const words = formData.title.split(' ');
        let code = words.map(word => word.charAt(0).toUpperCase()).join('');

        // Add current year and random number
        const currentYear = new Date().getFullYear();
        const randomNum = Math.floor(Math.random() * 100);
        code = `${code}${currentYear}${randomNum.toString().padStart(2, '0')}`;

        setFormData(prev => ({
            ...prev,
            code
        }));
    };

    // Modify the handleSubmit function to match the AdminPageHeader onClick type
    const handleSubmit = (e?: React.MouseEvent<HTMLButtonElement> | React.FormEvent<HTMLFormElement> | undefined) => {
        if (e) {
            e.preventDefault();
        }
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            console.log('Submitted promotion data:', formData);
            setIsSubmitting(false);
            // Redirect would happen here in a real implementation
        }, 1500);
    };

    return (
        <div className="space-y-6">
            {/* Replace custom header with AdminPageHeader */}
            <AdminPageHeader
                title="Thêm khuyến mãi mới"
                actionButtons={[
                    {
                        label: isSubmitting ? "Đang lưu..." : "Lưu khuyến mãi",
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
                            {/* Tên khuyến mãi */}
                            <div>
                                <Input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    required
                                    label="Tên khuyến mãi"
                                />
                            </div>

                            {/* Mã khuyến mãi */}
                            <div>
                                <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
                                    Mã khuyến mãi <span className="text-red-500">*</span>
                                </label>
                                <div className="flex">
                                    <Input
                                        type="text"
                                        id="code"
                                        name="code"
                                        value={formData.code}
                                        onChange={handleInputChange}
                                        className="uppercase"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={generatePromoCode}
                                        className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md hover:bg-gray-200"
                                    >
                                        <RefreshCw size={16} />
                                    </button>
                                </div>
                                <p className="mt-1 text-xs text-gray-500">Mã khuyến mãi khách hàng sẽ nhập khi thanh toán</p>
                            </div>

                            {/* Loại giảm giá */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Loại giảm giá <span className="text-red-500">*</span>
                                </label>
                                <div className="flex">
                                    <div
                                        className={`flex-1 flex items-center justify-center border py-2 cursor-pointer ${formData.discountType === 'percent'
                                            ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium rounded-l-md'
                                            : 'border-gray-300 hover:bg-gray-50 rounded-l-md'
                                            }`}
                                        onClick={() => setFormData(prev => ({ ...prev, discountType: 'percent' }))}

                                    >
                                        <span className="text-sm">Phần trăm (%)</span>
                                    </div>
                                    <div
                                        className={`flex-1 flex items-center justify-center border py-2 cursor-pointer ${formData.discountType === 'fixed'
                                            ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium rounded-r-md'
                                            : 'border-gray-300 hover:bg-gray-50 rounded-r-md'
                                            }`}
                                        onClick={() => setFormData(prev => ({ ...prev, discountType: 'fixed' }))}

                                    >
                                        <span className="text-sm">Số tiền cố định</span>
                                    </div>
                                </div>
                            </div>

                            {/* Giá trị giảm */}
                            {formData.discountType === 'percent' ? (
                                <div>
                                    <label htmlFor="discountPercent" className="block text-sm font-medium text-gray-700 mb-1">
                                        Giảm giá (%) <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <Input
                                            type="number"
                                            id="discountPercent"
                                            name="discountPercent"
                                            value={formData.discountPercent}
                                            onChange={handleInputChange}
                                            className="pr-8"
                                            required
                                        />
                                        <span className="absolute right-3 top-2 text-gray-500">%</span>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <Input
                                        type="number"
                                        id="discountAmount"
                                        name="discountAmount"
                                        value={formData.discountAmount}
                                        onChange={handleInputChange}
                                        required
                                        label="Số tiền giảm (VND)"
                                    />
                                </div>
                            )}

                            {/* Ngày bắt đầu */}
                            <div>
                                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Ngày bắt đầu <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <Input
                                        type="date"
                                        id="startDate"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <Calendar size={16} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Ngày kết thúc */}
                            <div>
                                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Ngày kết thúc <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <Input
                                        type="date"
                                        id="endDate"
                                        name="endDate"
                                        value={formData.endDate}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <Calendar size={16} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Giá trị tối thiểu */}
                            <div>
                                <Input
                                    type="number"
                                    id="minOrderValue"
                                    name="minOrderValue"
                                    value={formData.minOrderValue}
                                    onChange={handleInputChange}
                                    label="Giá trị đơn hàng tối thiểu (VND)"
                                />
                                <p className="mt-1 text-xs text-gray-500">Để trống nếu không có giá trị tối thiểu</p>
                            </div>

                            {/* Giảm tối đa */}
                            {formData.discountType === 'percent' && (
                                <div>
                                    <Input
                                        type="number"
                                        id="maxDiscount"
                                        name="maxDiscount"
                                        value={formData.maxDiscount}
                                        onChange={handleInputChange}
                                        label="Giảm tối đa (VND)"
                                    />
                                    <p className="mt-1 text-xs text-gray-500">Để trống nếu không giới hạn</p>
                                </div>
                            )}

                            {/* Trạng thái */}
                            <div className="flex items-center space-x-3">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="isActive"
                                        checked={formData.isActive}
                                        onChange={handleCheckboxChange}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                    <span className="ms-3 text-sm font-medium text-gray-700">Kích hoạt</span>
                                </label>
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

                        {/* Áp dụng cho */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Áp dụng cho <span className="text-red-500">*</span>
                            </label>
                            <div className="flex flex-wrap gap-3">
                                <div
                                    className={`flex items-center border rounded-md px-4 py-2 cursor-pointer ${formData.applicableFor.includes('tour')
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-300 hover:bg-gray-50'
                                        }`}
                                    onClick={() => handleApplicableToggle('tour')}
                                >
                                    <div className={`w-4 h-4 flex-shrink-0 mr-2 rounded border ${formData.applicableFor.includes('tour')
                                        ? 'bg-blue-500 border-blue-500'
                                        : 'border-gray-300'
                                        }`}>
                                        {formData.applicableFor.includes('tour') && (
                                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className="text-sm">Tour du lịch</span>
                                </div>

                                <div
                                    className={`flex items-center border rounded-md px-4 py-2 cursor-pointer ${formData.applicableFor.includes('hotel')
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-300 hover:bg-gray-50'
                                        }`}
                                    onClick={() => handleApplicableToggle('hotel')}
                                >
                                    <div className={`w-4 h-4 flex-shrink-0 mr-2 rounded border ${formData.applicableFor.includes('hotel')
                                        ? 'bg-blue-500 border-blue-500'
                                        : 'border-gray-300'
                                        }`}>
                                        {formData.applicableFor.includes('hotel') && (
                                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className="text-sm">Khách sạn</span>
                                </div>

                                <div
                                    className={`flex items-center border rounded-md px-4 py-2 cursor-pointer ${formData.applicableFor.includes('flight')
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-300 hover:bg-gray-50'
                                        }`}
                                    onClick={() => handleApplicableToggle('flight')}
                                >
                                    <div className={`w-4 h-4 flex-shrink-0 mr-2 rounded border ${formData.applicableFor.includes('flight')
                                        ? 'bg-blue-500 border-blue-500'
                                        : 'border-gray-300'
                                        }`}>
                                        {formData.applicableFor.includes('flight') && (
                                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className="text-sm">Vé máy bay</span>
                                </div>
                            </div>
                            {formData.applicableFor.length === 0 && (
                                <p className="mt-2 text-sm text-red-500">Vui lòng chọn ít nhất một loại áp dụng</p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PromotionCreateTemplate;
