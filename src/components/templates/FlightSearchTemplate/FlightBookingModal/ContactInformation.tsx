'use client';
import React, { useState } from 'react';
import { ContactInfo } from '../../../../types/bookingTypes';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import {
    TextField,
    RadioField,
    TextareaField,
    commonIcons
} from '@/components/molecules/FormFields';
import { UserIcon } from '@heroicons/react/24/outline';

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

        // Address validation
        if (!contactInfo.Address) {
            newErrors.address = 'Vui lòng nhập địa chỉ';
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
                            <RadioField
                                label="Giới tính"
                                name="gender"
                                value={contactInfo.Gender === true ? 'male' : 'female'}
                                options={[
                                    { value: 'male', label: 'Nam' },
                                    { value: 'female', label: 'Nữ' }
                                ]}
                                onChange={(e) => handleChange('Gender', e.target.value === 'male')}
                            />
                        </div>

                        {/* Last Name */}
                        <TextField
                            label="Họ"
                            name="lastName"
                            value={contactInfo.LastName}
                            onChange={(e) => {
                                handleChange('LastName', e.target.value);
                                handleBlur('lastName');
                            }}
                            placeholder="Nguyễn"
                            required
                            error={touched.lastName ? errors.lastName : ''}
                            icon={commonIcons.user}
                            className="col-span-1"
                        />

                        {/* First Name */}
                        <TextField
                            label="Tên"
                            name="firstName"
                            value={contactInfo.FirstName}
                            onChange={(e) => {
                                handleChange('FirstName', e.target.value);
                                handleBlur('firstName');
                            }}
                            placeholder="Văn A"
                            required
                            error={touched.firstName ? errors.firstName : ''}
                            icon={commonIcons.user}
                            className="col-span-1"
                        />

                        {/* Phone */}
                        <TextField
                            label="Điện thoại"
                            name="phone"
                            value={contactInfo.Phone}
                            onChange={(e) => {
                                handleChange('Phone', e.target.value);
                                handleBlur('phone');
                            }}
                            placeholder="0123456789"
                            required
                            error={touched.phone ? errors.phone : ''}
                            icon={commonIcons.phone}
                            type="tel"
                            className="col-span-1"
                        />

                        {/* Email */}
                        <TextField
                            label="Email"
                            name="email"
                            value={contactInfo.Email}
                            onChange={(e) => {
                                handleChange('Email', e.target.value);
                                handleBlur('email');
                            }}
                            placeholder="email@example.com"
                            required
                            error={touched.email ? errors.email : ''}
                            icon={commonIcons.email}
                            type="email"
                            className="col-span-1"
                        />

                        {/* Address */}
                        <TextField
                            label="Địa chỉ"
                            name="address"
                            value={contactInfo.Address}
                            onChange={(e) => {
                                handleChange('Address', e.target.value);
                                handleBlur('address');
                            }}
                            placeholder="123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh"
                            required
                            error={touched.address ? errors.address : ''}
                            icon={commonIcons.location}
                            className="col-span-1 md:col-span-2"
                        />

                        {/* Notes */}
                        <TextareaField
                            label="Ghi chú"
                            name="description"
                            value={contactInfo.Description}
                            onChange={(e) => handleChange('Description', e.target.value)}
                            placeholder="Nhập ghi chú cho đơn hàng (nếu có)"
                            className="col-span-1 md:col-span-2"
                            rows={4}
                        />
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
