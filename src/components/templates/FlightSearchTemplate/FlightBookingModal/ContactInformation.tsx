import React, { useState } from 'react';
import { formStyles } from '@/styles/formStyles';
import { TextField, SelectField, TextareaField, commonIcons } from '@/components/molecules/FormFields';
import Button from '@/components/atoms/Button';

interface ContactInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address?: string;
    city?: string;
    country?: string;
    specialRequests?: string;
}

interface ContactInformationProps {
    initialData: Partial<ContactInfo>;
    onComplete: (data: ContactInfo) => void;
    onBack?: () => void;
}

const ContactInformation: React.FC<ContactInformationProps> = ({
    initialData = {},
    onComplete,
    onBack,
}) => {
    const [contactInfo, setContactInfo] = useState<ContactInfo>({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        address: initialData.address || '',
        city: initialData.city || '',
        country: initialData.country || 'VN',
        specialRequests: initialData.specialRequests || ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setContactInfo((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear error when field is edited
        if (errors[name]) {
            setErrors((prev) => {
                const updated = { ...prev };
                delete updated[name];
                return updated;
            });
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        let isValid = true;

        if (!contactInfo.firstName) {
            newErrors.firstName = 'Vui lòng nhập tên';
            isValid = false;
        }

        if (!contactInfo.lastName) {
            newErrors.lastName = 'Vui lòng nhập họ';
            isValid = false;
        }

        if (!contactInfo.email) {
            newErrors.email = 'Vui lòng nhập email';
            isValid = false;
        } else if (!/^\S+@\S+\.\S+$/.test(contactInfo.email)) {
            newErrors.email = 'Email không hợp lệ';
            isValid = false;
        }

        if (!contactInfo.phone) {
            newErrors.phone = 'Vui lòng nhập số điện thoại';
            isValid = false;
        } else if (!/^[0-9]{10,11}$/.test(contactInfo.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Số điện thoại phải có 10-11 số';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = () => {
        if (validateForm()) {
            onComplete(contactInfo);
        }
    };

    const countryOptions = [
        { value: 'VN', label: 'Việt Nam' },
        { value: 'US', label: 'Hoa Kỳ' },
        { value: 'JP', label: 'Nhật Bản' },
        { value: 'KR', label: 'Hàn Quốc' },
        { value: 'CN', label: 'Trung Quốc' },
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Thông tin liên hệ</h2>
            <p className="text-sm text-gray-600">
                Thông tin này sẽ được sử dụng để liên hệ và gửi thông tin về chuyến bay của bạn.
            </p>

            <div className="bg-white rounded-lg shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* First Name */}
                    <TextField
                        label="Tên"
                        name="firstName"
                        value={contactInfo.firstName}
                        onChange={handleChange}
                        placeholder="Nhập tên"
                        required={true}
                        error={errors.firstName}
                        icon={commonIcons.user}
                    />

                    {/* Last Name */}
                    <TextField
                        label="Họ"
                        name="lastName"
                        value={contactInfo.lastName}
                        onChange={handleChange}
                        placeholder="Nhập họ"
                        required={true}
                        error={errors.lastName}
                        icon={commonIcons.user}
                    />

                    {/* Email */}
                    <TextField
                        label="Email"
                        name="email"
                        type="email"
                        value={contactInfo.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                        required={true}
                        error={errors.email}
                        icon={commonIcons.email}
                    />

                    {/* Phone */}
                    <TextField
                        label="Số điện thoại"
                        name="phone"
                        type="tel"
                        value={contactInfo.phone}
                        onChange={handleChange}
                        placeholder="0901234567"
                        required={true}
                        error={errors.phone}
                        icon={commonIcons.phone}
                    />

                    {/* Address - Optional */}
                    <TextField
                        label="Địa chỉ"
                        name="address"
                        value={contactInfo.address || ''}
                        onChange={handleChange}
                        placeholder="Nhập địa chỉ (tùy chọn)"
                        icon={commonIcons.location}
                        className="md:col-span-2"
                    />

                    {/* City */}
                    <TextField
                        label="Thành phố"
                        name="city"
                        value={contactInfo.city || ''}
                        onChange={handleChange}
                        placeholder="Nhập thành phố (tùy chọn)"
                        icon={commonIcons.building}
                    />

                    {/* Country */}
                    <SelectField
                        label="Quốc gia"
                        name="country"
                        value={contactInfo.country || 'VN'}
                        onChange={handleChange}
                        options={countryOptions}
                        icon={commonIcons.globe}
                    />

                    {/* Special Requests - Optional */}
                    <TextareaField
                        label="Yêu cầu đặc biệt"
                        name="specialRequests"
                        value={contactInfo.specialRequests || ''}
                        onChange={handleChange}
                        placeholder="Nhập yêu cầu đặc biệt (nếu có)"
                        className="md:col-span-2"
                    />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-blue-800 mb-2">Lưu ý</h3>
                    <p className="text-sm text-blue-700">
                        Thông tin liên hệ sẽ được sử dụng để gửi vé điện tử và thông báo về các thay đổi của chuyến bay.
                        Hãy đảm bảo rằng thông tin bạn cung cấp là chính xác.
                    </p>
                </div>
            </div>

            {/* Navigation buttons - positioned within the component */}
            <div className="mt-6 flex justify-between">
                {onBack && (
                    <Button
                        type="button"
                        onClick={onBack}
                        className="px-6 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300"
                    >
                        Quay lại
                    </Button>
                )}
                <Button
                    type="button"
                    onClick={handleSubmit}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white ml-auto"
                >
                    Tiếp tục
                </Button>
            </div>
        </div>
    );
};

export default ContactInformation;
