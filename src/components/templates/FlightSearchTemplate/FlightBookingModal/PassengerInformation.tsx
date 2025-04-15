import React, { useState, useEffect } from 'react';
import { UserIcon } from '@heroicons/react/24/solid';
import { BriefcaseIcon } from '@heroicons/react/24/outline';
import { FlightContent } from '@/types/flight';
import { BaggageOption } from './types';
import Button from '@/components/atoms/Button';
import { TextField, RadioField, SelectField, commonIcons } from '@/components/molecules/FormFields';
import DateInput from '@/components/molecules/DateInput';

interface Passenger {
    id: string;
    type: 'ADT' | 'CHD' | 'INF';
    gender: string; // 'male' or 'female'
    lastName: string;
    middleName: string;
    firstName: string;
    dateOfBirth: string; // YYYY-MM-DD format
    baggageOption?: BaggageOption | null;
}

interface PassengerInformationProps {
    flightData: FlightContent;
    initialData?: Passenger[];
    baggageOptions?: BaggageOption[];
    onComplete: (data: Passenger[]) => void;
    onBack?: () => void;
    onBaggageSelect?: (passengerId: string, baggage: BaggageOption | null) => void;
}

const PassengerInformation: React.FC<PassengerInformationProps> = ({
    flightData,
    initialData,
    baggageOptions = [],
    onComplete,
    onBack,
    onBaggageSelect
}) => {
    const [passengers, setPassengers] = useState<Passenger[]>([]);
    const [activeTab, setActiveTab] = useState(0);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Initialize passengers based on flightData
    useEffect(() => {
        if (initialData && initialData.length > 0) {
            setPassengers(initialData);
            return;
        }

        const newPassengers: Passenger[] = [];

        // Add adult passengers
        for (let i = 0; i < flightData.Adt; i++) {
            newPassengers.push({
                id: `adult-${i}`,
                type: 'ADT',
                gender: 'male',
                lastName: '',
                middleName: '',
                firstName: '',
                dateOfBirth: ''
            });
        }

        // Add child passengers
        for (let i = 0; i < flightData.Chd; i++) {
            newPassengers.push({
                id: `child-${i}`,
                type: 'CHD',
                gender: 'male',
                lastName: '',
                middleName: '',
                firstName: '',
                dateOfBirth: ''
            });
        }

        // Add infant passengers
        for (let i = 0; i < flightData.Inf; i++) {
            newPassengers.push({
                id: `infant-${i}`,
                type: 'INF',
                gender: 'male',
                lastName: '',
                middleName: '',
                firstName: '',
                dateOfBirth: ''
            });
        }

        setPassengers(newPassengers);
    }, [flightData, initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, index: number) => {
        const { name, value } = e.target;

        setPassengers(prev => {
            const updated = [...prev];
            (updated[index] as any)[name] = value;
            return updated;
        });

        // Clear error when field is edited
        if (errors[`${name}-${index}`]) {
            setErrors(prev => {
                const updated = { ...prev };
                delete updated[`${name}-${index}`];
                return updated;
            });
        }
    };

    const handleBaggageChange = (passengerId: string, baggage: BaggageOption | null) => {
        if (onBaggageSelect) {
            onBaggageSelect(passengerId, baggage);
        }

        setPassengers(prev => {
            return prev.map(passenger => {
                if (passenger.id === passengerId) {
                    return {
                        ...passenger,
                        baggageOption: baggage
                    };
                }
                return passenger;
            });
        });
    };

    const getPassengerTypeLabel = (type: 'ADT' | 'CHD' | 'INF', index: number): string => {
        let typeNum = 0;

        if (type === 'CHD') {
            // Start child numbering after all adults
            typeNum = index - flightData.Adt + 1;
        } else if (type === 'INF') {
            // Start infant numbering after all adults and children
            typeNum = index - flightData.Adt - flightData.Chd + 1;
        } else {
            typeNum = index + 1;
        }

        switch (type) {
            case 'ADT': return `Người lớn ${typeNum}`;
            case 'CHD': return `Trẻ em ${typeNum}`;
            case 'INF': return `Em bé ${typeNum}`;
            default: return '';
        }
    };

    const validatePassengers = () => {
        const newErrors: Record<string, string> = {};
        let isValid = true;

        passengers.forEach((passenger, index) => {
            if (!passenger.lastName) {
                newErrors[`lastName-${index}`] = 'Vui lòng nhập họ';
                isValid = false;
            }

            if (!passenger.firstName) {
                newErrors[`firstName-${index}`] = 'Vui lòng nhập tên';
                isValid = false;
            }

            if (!passenger.dateOfBirth) {
                newErrors[`dateOfBirth-${index}`] = 'Vui lòng chọn ngày sinh';
                isValid = false;
            } else {
                // Validate age based on passenger type
                const today = new Date();
                const birthDate = new Date(passenger.dateOfBirth);
                const age = today.getFullYear() - birthDate.getFullYear();

                // Check more precisely by including months and days
                if (
                    today.getMonth() < birthDate.getMonth() ||
                    (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())
                ) {
                    // Not yet had birthday this year, subtract 1
                    const adjustedAge = age - 1;

                    if (passenger.type === 'ADT' && adjustedAge < 12) {
                        newErrors[`dateOfBirth-${index}`] = 'Người lớn phải từ 12 tuổi trở lên';
                        isValid = false;
                    } else if (passenger.type === 'CHD' && (adjustedAge < 2 || adjustedAge >= 12)) {
                        newErrors[`dateOfBirth-${index}`] = 'Trẻ em phải từ 2 đến dưới 12 tuổi';
                        isValid = false;
                    } else if (passenger.type === 'INF' && adjustedAge >= 2) {
                        newErrors[`dateOfBirth-${index}`] = 'Em bé phải dưới 2 tuổi';
                        isValid = false;
                    }
                }
            }
        });

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = () => {
        if (validatePassengers()) {
            // Convert passengers to the format expected by the next step
            onComplete(passengers);
        }
    };

    // Get minimum date for date of birth based on passenger type
    const getMaxDateOfBirth = (passengerType: 'ADT' | 'CHD' | 'INF'): string => {
        const today = new Date();

        switch (passengerType) {
            case 'ADT':
                // Minimum 12 years old
                return new Date(today.getFullYear() - 12, today.getMonth(), today.getDate()).toISOString().split('T')[0];
            case 'CHD':
                // Minimum 2 years old
                return new Date(today.getFullYear() - 2, today.getMonth(), today.getDate()).toISOString().split('T')[0];
            case 'INF':
                // No minimum age
                return today.toISOString().split('T')[0];
            default:
                return '';
        }
    };

    // Get maximum date of birth based on passenger type
    const getMinDateOfBirth = (passengerType: 'ADT' | 'CHD' | 'INF'): string => {
        const today = new Date();

        switch (passengerType) {
            case 'ADT':
                // No max age
                return '';
            case 'CHD':
                // Maximum 12 years old
                return new Date(today.getFullYear() - 12, today.getMonth(), today.getDate()).toISOString().split('T')[0];
            case 'INF':
                // Maximum 2 years old
                return new Date(today.getFullYear() - 2, today.getMonth(), today.getDate()).toISOString().split('T')[0];
            default:
                return '';
        }
    };

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">Thông tin hành khách</h2>
            <p className="text-sm text-gray-600 mb-4">
                Vui lòng điền đầy đủ thông tin hành khách theo giấy tờ tùy thân
            </p>

            {/* Passenger tabs - improved UI */}
            <div className="flex border-b border-gray-200 overflow-x-auto">
                {passengers.map((passenger, index) => (
                    <button
                        key={passenger.id}
                        className={`px-6 py-3 whitespace-nowrap relative 
                        ${activeTab === index
                                ? 'text-blue-600 font-medium border-b-2 border-blue-600'
                                : 'text-gray-500 hover:text-gray-700 hover:border-b hover:border-gray-300'}`}
                        onClick={() => setActiveTab(index)}
                    >
                        <div className="flex items-center gap-1.5">
                            <UserIcon className="w-3.5 h-3.5" />
                            <span>
                                {getPassengerTypeLabel(passenger.type, index)}
                            </span>
                        </div>
                        {Object.keys(errors).some(key => key.endsWith(`-${index}`)) && (
                            <span className="absolute top-2 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        )}
                    </button>
                ))}
            </div>

            {/* Active passenger form */}
            {passengers.length > 0 && (
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="md:col-span-2 mb-2">
                            <h3 className="font-medium text-gray-800">
                                {getPassengerTypeLabel(passengers[activeTab].type, activeTab)}
                                <span className="text-sm font-normal text-gray-500 ml-2">
                                    {passengers[activeTab].type === 'CHD' ? '(2-12 tuổi)' :
                                        passengers[activeTab].type === 'INF' ? '(dưới 2 tuổi)' : ''}
                                </span>
                            </h3>
                        </div>

                        {/* Gender */}
                        <RadioField
                            label="Giới tính"
                            name="gender"
                            value={passengers[activeTab].gender}
                            options={[
                                { value: 'male', label: 'Nam' },
                                { value: 'female', label: 'Nữ' },
                            ]}
                            onChange={(e) => handleChange(e, activeTab)}
                            required={true}
                            className="md:col-span-2"
                        />

                        {/* Last Name */}
                        <TextField
                            label="Họ"
                            name="lastName"
                            value={passengers[activeTab].lastName}
                            onChange={(e) => handleChange(e, activeTab)}
                            placeholder="Nhập họ"
                            required={true}
                            error={errors[`lastName-${activeTab}`]}
                            icon={commonIcons.user}
                        />

                        {/* Middle Name */}
                        <TextField
                            label="Tên đệm"
                            name="middleName"
                            value={passengers[activeTab].middleName}
                            onChange={(e) => handleChange(e, activeTab)}
                            placeholder="Nhập tên đệm (nếu có)"
                            icon={commonIcons.user}
                        />

                        {/* First Name */}
                        <TextField
                            label="Tên"
                            name="firstName"
                            value={passengers[activeTab].firstName}
                            onChange={(e) => handleChange(e, activeTab)}
                            placeholder="Nhập tên"
                            required={true}
                            error={errors[`firstName-${activeTab}`]}
                            icon={commonIcons.user}
                        />

                        {/* Date of Birth - Using the standalone DateInput */}
                        <DateInput
                            label="Ngày sinh"
                            name="dateOfBirth"
                            value={passengers[activeTab].dateOfBirth}
                            onChange={(e) => handleChange(e, activeTab)}
                            min={getMinDateOfBirth(passengers[activeTab].type)}
                            max={getMaxDateOfBirth(passengers[activeTab].type)}
                            required={true}
                            error={errors[`dateOfBirth-${activeTab}`]}
                            placeholder="Nhập ngày sinh"
                        />
                    </div>

                    {/* Baggage selection (only for adult and child) */}
                    {passengers[activeTab].type !== 'INF' && baggageOptions.length > 0 && (
                        <div className="mt-5 border-t pt-4">
                            <h4 className="font-medium text-gray-800 mb-2 flex items-center">
                                <BriefcaseIcon className="w-4 h-4 mr-1 text-blue-600" />
                                Hành lý ký gửi
                            </h4>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {/* No baggage option */}
                                <div
                                    className={`border rounded-md p-2 cursor-pointer transition-colors ${!passengers[activeTab].baggageOption
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-200 hover:border-blue-300'
                                        }`}
                                    onClick={() => handleBaggageChange(passengers[activeTab].id, null)}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className={`w-4 h-4 rounded-full border flex-shrink-0 mr-2 ${!passengers[activeTab].baggageOption
                                                ? 'border-blue-500'
                                                : 'border-gray-300'
                                                }`}>
                                                {!passengers[activeTab].baggageOption && (
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full m-auto"></div>
                                                )}
                                            </div>
                                            <div className="text-sm">Không mua thêm</div>
                                        </div>
                                        <div className="font-medium text-sm">0 ₫</div>
                                    </div>
                                </div>

                                {baggageOptions.map((option) => (
                                    <div
                                        key={option.code}
                                        className={`border rounded-md p-2 cursor-pointer transition-colors ${passengers[activeTab].baggageOption?.code === option.code
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-200 hover:border-blue-300'
                                            }`}
                                        onClick={() => handleBaggageChange(passengers[activeTab].id, option)}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className={`w-4 h-4 rounded-full border flex-shrink-0 mr-2 ${passengers[activeTab].baggageOption?.code === option.code
                                                    ? 'border-blue-500'
                                                    : 'border-gray-300'
                                                    }`}>
                                                    {passengers[activeTab].baggageOption?.code === option.code && (
                                                        <div className="w-2 h-2 bg-blue-500 rounded-full m-auto"></div>
                                                    )}
                                                </div>
                                                <div className="text-sm">{option.name}</div>
                                            </div>
                                            <div className="font-medium text-sm">{option.price.toLocaleString('vi-VN')} ₫</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Helper text */}
            <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700">
                <p className="font-medium mb-1">Lưu ý:</p>
                <ul className="list-disc list-inside space-y-0.5 text-xs">
                    <li>Thông tin hành khách phải trùng khớp với giấy tờ tùy thân khi làm thủ tục</li>
                    <li>Người lớn: từ 12 tuổi trở lên</li>
                    <li>Trẻ em: từ 2 đến dưới 12 tuổi</li>
                    <li>Em bé: dưới 2 tuổi</li>
                </ul>
            </div>

            {/* Navigation buttons - properly positioned within the component */}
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

export default PassengerInformation;
