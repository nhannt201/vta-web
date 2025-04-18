'use client';
import React, { useState } from 'react';
import { FlightContent, DomesticFlightContent, InternationalFlightContent, Flight } from '@/types/flight';
import { BaggageOption, BookingPassenger } from './types';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import DateInput from '@/components/molecules/DateInput';
import { TextField, SelectField, RadioField, commonIcons } from '@/components/molecules/FormFields';
import BaggageSelector from './BaggageSelector';
import { convertToDDMMYYYY, convertToISODate } from '@/utils/dateUtils';

interface PassengerInformationProps {
    flightData?: FlightContent;
}

const PassengerInformation: React.FC<PassengerInformationProps> = ({ flightData }) => {
    // Hàm tiện ích để kiểm tra kiểu FlightContent
    const isInternationalFlight = (flight?: FlightContent): boolean => {
        return flight ? ('ListFlight' in flight &&
            Array.isArray((flight as InternationalFlightContent).ListFlight) &&
            (flight as InternationalFlightContent).ListFlight?.length > 0) : false;
    };

    // Hàm tiện ích để lấy điểm đi/đến từ FlightContent
    const getFlightPoints = (flight: FlightContent | null | undefined) => {
        if (!flight) return { startPoint: '', endPoint: '' };

        if (isInternationalFlight(flight)) {
            const interFlight = flight as InternationalFlightContent;
            if (interFlight.ListFlight && interFlight.ListFlight.length > 0) {
                return {
                    startPoint: interFlight.ListFlight[0].StartPoint || '',
                    endPoint: interFlight.ListFlight[0].EndPoint || ''
                };
            }
            return { startPoint: '', endPoint: '' };
        } else {
            const domFlight = flight as DomesticFlightContent;
            return {
                startPoint: domFlight.StartPoint || '',
                endPoint: domFlight.EndPoint || ''
            };
        }
    };

    // Get state and actions from the store
    const {
        passengers,
        baggageOptions,
        returnBaggageOptions,
        isLoadingBaggage,
        departFlight,
        returnFlight,
        flightType,
        updatePassenger,
        updatePassengerBaggage,
        nextStep
    } = useFlightBookingStore();

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // Handle form validation
    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};
        let isValid = true;

        passengers.forEach((passenger) => {
            // Validate first name
            if (!passenger.FirstName) {
                newErrors[`firstName-${passenger.Index}`] = 'Vui lòng nhập Tên';
                isValid = false;
            }

            // Validate last name
            if (!passenger.LastName) {
                newErrors[`lastName-${passenger.Index}`] = 'Vui lòng nhập Họ';
                isValid = false;
            }

            // Validate birthday
            if (!passenger.Birthday || passenger.Birthday.length !== 8) {
                newErrors[`birthday-${passenger.Index}`] = 'Ngày sinh không hợp lệ (DD/MM/YYYY)';
                isValid = false;
            } else {
                // Check date format and validity
                const day = parseInt(passenger.Birthday.substring(0, 2));
                const month = parseInt(passenger.Birthday.substring(2, 4));
                const year = parseInt(passenger.Birthday.substring(4, 8));

                const isValidDate = day > 0 && day <= 31 && month > 0 && month <= 12 && year > 1900 && year <= new Date().getFullYear();

                if (!isValidDate) {
                    newErrors[`birthday-${passenger.Index}`] = 'Ngày sinh không hợp lệ';
                    isValid = false;
                }

                // Additional validation for child and infant ages
                const today = new Date();
                const birthDate = new Date(year, month - 1, day);
                const ageInYears = (today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);

                if (passenger.Type === 'CHD' && (ageInYears < 2 || ageInYears >= 12)) {
                    newErrors[`birthday-${passenger.Index}`] = 'Trẻ em phải từ 2 đến dưới 12 tuổi';
                    isValid = false;
                }

                if (passenger.Type === 'INF' && (ageInYears < 0 || ageInYears >= 2)) {
                    newErrors[`birthday-${passenger.Index}`] = 'Em bé phải dưới 2 tuổi';
                    isValid = false;
                }
            }

            // For international flights, validate passport information
            if (flightType === 'international') {
                // Passport number
                if (!passenger.PassportNumber) {
                    newErrors[`passportNumber-${passenger.Index}`] = 'Vui lòng nhập số hộ chiếu';
                    isValid = false;
                }

                // Nationality
                if (!passenger.Nationality) {
                    newErrors[`nationality-${passenger.Index}`] = 'Vui lòng chọn quốc tịch';
                    isValid = false;
                }

                // Passport expiry
                if (!passenger.PassportExpiry || passenger.PassportExpiry.length !== 8) {
                    newErrors[`passportExpiry-${passenger.Index}`] = 'Ngày hết hạn không hợp lệ (DD/MM/YYYY)';
                    isValid = false;
                }
            }
        });

        setErrors(newErrors);
        return isValid;
    };

    // Handle form submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Mark all fields as touched
        const allTouched: Record<string, boolean> = {};
        passengers.forEach((passenger) => {
            allTouched[`firstName-${passenger.Index}`] = true;
            allTouched[`lastName-${passenger.Index}`] = true;
            allTouched[`birthday-${passenger.Index}`] = true;

            if (flightType === 'international') {
                allTouched[`passportNumber-${passenger.Index}`] = true;
                allTouched[`nationality-${passenger.Index}`] = true;
                allTouched[`passportExpiry-${passenger.Index}`] = true;
            }
        });

        setTouched(allTouched);

        if (validateForm()) {
            nextStep();
        }
    };

    // Handle field change
    const handleChange = (index: number, field: keyof BookingPassenger, value: string | boolean) => {
        const updatedPassengers = [...passengers];
        const passengerIndex = updatedPassengers.findIndex(p => p.Index === index);

        if (passengerIndex !== -1) {
            updatedPassengers[passengerIndex] = {
                ...updatedPassengers[passengerIndex],
                [field]: value
            };

            updatePassenger(updatedPassengers);
        }
    };


    // Handle date change from DateInput
    const handleDateChange = (index: number, field: 'Birthday' | 'PassportExpiry', e: React.ChangeEvent<HTMLInputElement>) => {
        // DateInput returns ISO format (yyyy-MM-dd) which we convert to DDMMYYYY
        const isoDate = e.target.value;
        if (isoDate) {
            const formattedDate = convertToDDMMYYYY(isoDate);
            handleChange(index, field, formattedDate);
        } else {
            handleChange(index, field, '');
        }

        // Mark as touched
        setTouched({ ...touched, [`${field.toLowerCase()}-${index}`]: true });
    };

    // Handle baggage selection
    const handleBaggageSelect = (passengerIndex: number, optionLeg: number, baggage: BaggageOption | null) => {
        updatePassengerBaggage(passengerIndex, baggage);
    };

    // Group passengers by type for better display
    const adultPassengers = passengers.filter(p => p.Type === 'ADT');
    const childPassengers = passengers.filter(p => p.Type === 'CHD');
    const infantPassengers = passengers.filter(p => p.Type === 'INF');

    // Create the gender options for RadioField
    const genderOptions = [
        { value: 'true', label: 'Nam' },
        { value: 'false', label: 'Nữ' }
    ];

    // Create nationality options for SelectField
    const nationalityOptions = [
        { value: 'VNM', label: 'Việt Nam' },
        { value: 'USA', label: 'Hoa Kỳ' },
        { value: 'JPN', label: 'Nhật Bản' },
        { value: 'KOR', label: 'Hàn Quốc' },
        { value: 'CHN', label: 'Trung Quốc' }
    ];

    // Handle radio change for gender
    const handleGenderChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value === 'true';
        handleChange(index, 'Gender', value);
    };

    return (
        <form onSubmit={handleSubmit} data-passenger-info-form>
            {passengers.length === 0 ? (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-yellow-700">
                                Không tìm thấy thông tin hành khách. Vui lòng thử tải lại trang.
                            </p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-8">
                    {/* Adults section */}
                    {adultPassengers.length > 0 && (
                        <section>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Người lớn ({adultPassengers.length})
                            </h3>
                            <div className="space-y-6">
                                {adultPassengers.map((passenger, idx) => (
                                    <div
                                        key={`adult-${passenger.Index}`}
                                        className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm"
                                    >
                                        <h4 className="font-medium text-gray-800 mb-3">
                                            Hành khách {idx + 1}
                                        </h4>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {/* Gender */}
                                            <div className="col-span-1">
                                                <RadioField
                                                    label="Giới tính"
                                                    name={`gender-${passenger.Index}`}
                                                    value={passenger.Gender === true ? 'true' : 'false'}
                                                    onChange={(e) => handleGenderChange(passenger.Index, e)}
                                                    options={genderOptions}
                                                    className="mb-0"
                                                />
                                            </div>

                                            {/* Last Name */}
                                            <TextField
                                                label="Họ"
                                                name={`lastName-${passenger.Index}`}
                                                value={passenger.LastName}
                                                onChange={(e) => handleChange(passenger.Index, 'LastName', e.target.value)}
                                                icon={commonIcons.user}
                                                placeholder="Nguyễn"
                                                required={true}
                                                error={touched[`lastName-${passenger.Index}`] ? errors[`lastName-${passenger.Index}`] : ''}
                                                className="col-span-1"
                                            />

                                            {/* First Name */}
                                            <TextField
                                                label="Tên"
                                                name={`firstName-${passenger.Index}`}
                                                value={passenger.FirstName}
                                                onChange={(e) => handleChange(passenger.Index, 'FirstName', e.target.value)}
                                                icon={commonIcons.user}
                                                placeholder="Văn A"
                                                required={true}
                                                error={touched[`firstName-${passenger.Index}`] ? errors[`firstName-${passenger.Index}`] : ''}
                                                className="col-span-1"
                                            />

                                            {/* Birth Date - continue using DateInput */}
                                            <div className="col-span-1">
                                                <DateInput
                                                    label="Ngày sinh"
                                                    name={`birthday-${passenger.Index}`}
                                                    value={passenger.Birthday ? convertToISODate(passenger.Birthday) : ''}
                                                    onChange={(e) => handleDateChange(passenger.Index, 'Birthday', e)}
                                                    isBirthday={true}
                                                    required={true}
                                                    error={touched[`birthday-${passenger.Index}`] ? errors[`birthday-${passenger.Index}`] : ''}
                                                />
                                            </div>

                                            {/* International flight fields */}
                                            {flightType === 'international' && (
                                                <>
                                                    <TextField
                                                        label="Hộ chiếu"
                                                        name={`passportNumber-${passenger.Index}`}
                                                        value={passenger.PassportNumber || ''}
                                                        onChange={(e) => handleChange(passenger.Index, 'PassportNumber', e.target.value)}
                                                        icon={commonIcons.id}
                                                        placeholder="Số hộ chiếu"
                                                        required={true}
                                                        error={touched[`passportNumber-${passenger.Index}`] ? errors[`passportNumber-${passenger.Index}`] : ''}
                                                        className="col-span-1"
                                                    />

                                                    <SelectField
                                                        label="Quốc tịch"
                                                        name={`nationality-${passenger.Index}`}
                                                        value={passenger.Nationality || 'VNM'}
                                                        onChange={(e) => handleChange(passenger.Index, 'Nationality', e.target.value)}
                                                        options={nationalityOptions}
                                                        icon={commonIcons.globe}
                                                        required={true}
                                                        error={touched[`nationality-${passenger.Index}`] ? errors[`nationality-${passenger.Index}`] : ''}
                                                        className="col-span-1"
                                                    />

                                                    <div className="col-span-1">
                                                        <DateInput
                                                            label="Ngày hết hạn"
                                                            name={`passportExpiry-${passenger.Index}`}
                                                            value={passenger.PassportExpiry ? convertToISODate(passenger.PassportExpiry) : ''}
                                                            onChange={(e) => handleDateChange(passenger.Index, 'PassportExpiry', e)}
                                                            required={true}
                                                            error={touched[`passportExpiry-${passenger.Index}`] ? errors[`passportExpiry-${passenger.Index}`] : ''}
                                                        />
                                                    </div>
                                                </>
                                            )}
                                        </div>                                    {/* Baggage options */}
                                        <div className="mt-6">
                                            <h5 className="font-medium text-gray-700 mb-2">
                                                Hành lý
                                            </h5>
                                            {/* Outbound flight baggage */}
                                            {(() => {
                                                const departPoints = getFlightPoints(departFlight);
                                                return (
                                                    <BaggageSelector
                                                        passenger={passenger}
                                                        leg={0}
                                                        route={`${departPoints.startPoint} - ${departPoints.endPoint}`}
                                                        baggageOptions={baggageOptions}
                                                        isLoading={isLoadingBaggage}
                                                        onSelect={handleBaggageSelect}
                                                    />
                                                );
                                            })()}

                                            {/* Return flight baggage */}
                                            {returnFlight && (() => {
                                                const returnPoints = getFlightPoints(returnFlight);
                                                return (
                                                    <BaggageSelector
                                                        passenger={passenger}
                                                        leg={1}
                                                        route={`${returnPoints.startPoint} - ${returnPoints.endPoint}`}
                                                        baggageOptions={returnBaggageOptions}
                                                        isLoading={isLoadingBaggage}
                                                        onSelect={handleBaggageSelect}
                                                    />
                                                );
                                            })()}
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </section>
                    )}

                    {/* Children section */}
                    {childPassengers.length > 0 && (
                        <section>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Trẻ em ({childPassengers.length})
                            </h3>
                            <div className="space-y-6">
                                {childPassengers.map((passenger, idx) => (
                                    <div
                                        key={`child-${passenger.Index}`}
                                        className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm"
                                    >
                                        <h4 className="font-medium text-gray-800 mb-3">
                                            Trẻ em {idx + 1} (2-11 tuổi)
                                        </h4>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {/* Gender */}
                                            <div className="col-span-1">
                                                <RadioField
                                                    label="Giới tính"
                                                    name={`gender-${passenger.Index}`}
                                                    value={passenger.Gender === true ? 'true' : 'false'}
                                                    onChange={(e) => handleGenderChange(passenger.Index, e)}
                                                    options={genderOptions}
                                                    className="mb-0"
                                                />
                                            </div>

                                            {/* Last Name */}
                                            <TextField
                                                label="Họ"
                                                name={`lastName-${passenger.Index}`}
                                                value={passenger.LastName}
                                                onChange={(e) => handleChange(passenger.Index, 'LastName', e.target.value)}
                                                icon={commonIcons.user}
                                                placeholder="Nguyễn"
                                                required={true}
                                                error={touched[`lastName-${passenger.Index}`] ? errors[`lastName-${passenger.Index}`] : ''}
                                                className="col-span-1"
                                            />

                                            {/* First Name */}
                                            <TextField
                                                label="Tên"
                                                name={`firstName-${passenger.Index}`}
                                                value={passenger.FirstName}
                                                onChange={(e) => handleChange(passenger.Index, 'FirstName', e.target.value)}
                                                icon={commonIcons.user}
                                                placeholder="Văn A"
                                                required={true}
                                                error={touched[`firstName-${passenger.Index}`] ? errors[`firstName-${passenger.Index}`] : ''}
                                                className="col-span-1"
                                            />

                                            {/* Birth Date */}
                                            <div className="col-span-1">
                                                <DateInput
                                                    label="Ngày sinh"
                                                    name={`birthday-${passenger.Index}`}
                                                    value={passenger.Birthday ? convertToISODate(passenger.Birthday) : ''}
                                                    onChange={(e) => handleDateChange(passenger.Index, 'Birthday', e)}
                                                    isBirthday={true}
                                                    required={true}
                                                    error={touched[`birthday-${passenger.Index}`] ? errors[`birthday-${passenger.Index}`] : ''}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </section>
                    )}

                    {/* Infants section */}
                    {infantPassengers.length > 0 && (
                        <section>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Em bé ({infantPassengers.length})
                            </h3>
                            <div className="space-y-6">
                                {infantPassengers.map((passenger, idx) => (
                                    <div
                                        key={`infant-${passenger.Index}`}
                                        className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm"
                                    >
                                        <h4 className="font-medium text-gray-800 mb-3">
                                            Em bé {idx + 1} (dưới 2 tuổi)
                                        </h4>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {/* Gender */}
                                            <div className="col-span-1">
                                                <RadioField
                                                    label="Giới tính"
                                                    name={`gender-${passenger.Index}`}
                                                    value={passenger.Gender === true ? 'true' : 'false'}
                                                    onChange={(e) => handleGenderChange(passenger.Index, e)}
                                                    options={genderOptions}
                                                    className="mb-0"
                                                />
                                            </div>

                                            {/* Last Name */}
                                            <TextField
                                                label="Họ"
                                                name={`lastName-${passenger.Index}`}
                                                value={passenger.LastName}
                                                onChange={(e) => handleChange(passenger.Index, 'LastName', e.target.value)}
                                                icon={commonIcons.user}
                                                placeholder="Nguyễn"
                                                required={true}
                                                error={touched[`lastName-${passenger.Index}`] ? errors[`lastName-${passenger.Index}`] : ''}
                                                className="col-span-1"
                                            />

                                            {/* First Name */}
                                            <TextField
                                                label="Tên"
                                                name={`firstName-${passenger.Index}`}
                                                value={passenger.FirstName}
                                                onChange={(e) => handleChange(passenger.Index, 'FirstName', e.target.value)}
                                                icon={commonIcons.user}
                                                placeholder="Văn A"
                                                required={true}
                                                error={touched[`firstName-${passenger.Index}`] ? errors[`firstName-${passenger.Index}`] : ''}
                                                className="col-span-1"
                                            />

                                            {/* Birth Date */}
                                            <div className="col-span-1">
                                                <DateInput
                                                    label="Ngày sinh"
                                                    name={`birthday-${passenger.Index}`}
                                                    value={passenger.Birthday ? convertToISODate(passenger.Birthday) : ''}
                                                    onChange={(e) => handleDateChange(passenger.Index, 'Birthday', e)}
                                                    isBirthday={true}
                                                    required={true}
                                                    error={touched[`birthday-${passenger.Index}`] ? errors[`birthday-${passenger.Index}`] : ''}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </section>
                    )}
                </div>
            )}
        </form>
    );
};

export default PassengerInformation;
