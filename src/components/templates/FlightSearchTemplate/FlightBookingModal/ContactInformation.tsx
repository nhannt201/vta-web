'use client';
import React, { useState } from 'react';
import { ContactInfo } from './types';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import Button from '@/components/atoms/Button';
import { EnvelopeIcon, PhoneIcon, UserIcon } from '@heroicons/react/24/outline';

const ContactInformation: React.FC = () => {
    // Get state and actions from the store
    const { contactInfo, updateContactInfo, nextStep } = useFlightBookingStore();

    // Local state for form validation
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // Handle form validation
    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};
        let isValid = true;

        // First name validation
        if (!contactInfo.FirstName) {
            newErrors.firstName = 'Vui lòng nhập tên';
            isValid = false;
        }

        // Last name validation
        if (!contactInfo.LastName) {
            newErrors.lastName = 'Vui lòng nhập họ';
            isValid = false;
        }

        // Phone validation
        if (!contactInfo.Phone) {
            newErrors.phone = 'Vui lòng nhập số điện thoại';
            isValid = false;
        } else if (!/^(0|\+84)\d{9,10}$/.test(contactInfo.Phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Số điện thoại không hợp lệ';
            isValid = false;
        }

        // Email validation
        if (!contactInfo.Email) {
            newErrors.email = 'Vui lòng nhập email';
            isValid = false;
        } else if (!/^\S+@\S+\.\S+$/.test(contactInfo.Email)) {
            newErrors.email = 'Email không hợp lệ';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    // Handle form submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Mark all fields as touched
        setTouched({
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
            address: true,
            description: true
        });

        if (validateForm()) {
            nextStep();
        }
    };

    // Handle field change
    const handleChange = (field: keyof ContactInfo, value: string | boolean) => {
        updateContactInfo({
            ...contactInfo,
            [field]: value
        });
    };

    // Handle field blur for validation
    const handleBlur = (fieldName: string) => {
        setTouched({ ...touched, [fieldName]: true });
    };

    return (
        <form onSubmit={handleSubmit} data-contact-info-form>
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                        <UserIcon className="w-5 h-5 mr-2" />
                        Thông tin liên hệ
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Gender */}
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Giới tính
                            </label>
                            <div className="flex items-center space-x-4">
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        checked={contactInfo.Gender === true}
                                        onChange={() => handleChange('Gender', true)}
                                        className="mr-2"
                                    />
                                    <span>Nam</span>
                                </label>
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        checked={contactInfo.Gender === false}
                                        onChange={() => handleChange('Gender', false)}
                                        className="mr-2"
                                    />
                                    <span>Nữ</span>
                                </label>
                            </div>
                        </div>

                        {/* Last Name */}
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Họ <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={contactInfo.LastName}
                                onChange={(e) => handleChange('LastName', e.target.value)}
                                onBlur={() => handleBlur('lastName')}
                                className={`w-full px-3 py-2 border rounded-md ${touched.lastName && errors.lastName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Nguyễn"
                            />
                            {touched.lastName && errors.lastName && (
                                <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
                            )}
                        </div>

                        {/* First Name */}
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tên <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={contactInfo.FirstName}
                                onChange={(e) => handleChange('FirstName', e.target.value)}
                                onBlur={() => handleBlur('firstName')}
                                className={`w-full px-3 py-2 border rounded-md ${touched.firstName && errors.firstName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Văn A"
                            />
                            {touched.firstName && errors.firstName && (
                                <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                <PhoneIcon className="w-4 h-4 mr-1" />
                                Điện thoại <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                value={contactInfo.Phone}
                                onChange={(e) => handleChange('Phone', e.target.value)}
                                onBlur={() => handleBlur('phone')}
                                className={`w-full px-3 py-2 border rounded-md ${touched.phone && errors.phone ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="0123456789"
                            />
                            {touched.phone && errors.phone && (
                                <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                <EnvelopeIcon className="w-4 h-4 mr-1" />
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                value={contactInfo.Email}
                                onChange={(e) => handleChange('Email', e.target.value)}
                                onBlur={() => handleBlur('email')}
                                className={`w-full px-3 py-2 border rounded-md ${touched.email && errors.email ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="email@example.com"
                            />
                            {touched.email && errors.email && (
                                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                            )}
                        </div>

                        {/* Address */}
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Địa chỉ
                            </label>
                            <input
                                type="text"
                                value={contactInfo.Address}
                                onChange={(e) => handleChange('Address', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh"
                            />
                        </div>

                        {/* Notes */}
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Ghi chú
                            </label>
                            <textarea
                                value={contactInfo.Description}
                                onChange={(e) => handleChange('Description', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                rows={4}
                                placeholder="Nhập ghi chú cho đơn hàng (nếu có)"
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Privacy note */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-800 mb-2">Lưu ý:</h4>
                    <p className="text-sm text-blue-700">
                        Thông tin của bạn sẽ được bảo mật và chỉ được sử dụng cho mục đích đặt vé.
                        Vui lòng cung cấp thông tin chính xác để đảm bảo quá trình đặt vé diễn ra suôn sẻ.
                    </p>
                </div>

            </div>
        </form>
    );
};

export default ContactInformation;
