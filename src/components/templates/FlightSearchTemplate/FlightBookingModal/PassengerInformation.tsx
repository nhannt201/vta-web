'use client';
import React, { useEffect, useCallback, useMemo, useRef } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { debounce } from 'lodash';
import { FlightContent, DomesticFlightContent, InternationalFlightContent } from '@/types/flight';
import { BaggageOption, BookingPassenger } from './types';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import DateInput from '@/components/molecules/DateInput';
import { TextField, SelectField, RadioField, commonIcons } from '@/components/molecules/FormFields';
import BaggageSelector from './BaggageSelector';
import { convertToDDMMYYYY, convertToISODate } from '@/utils/dateUtils';

interface PassengerInformationProps {
    flightData?: FlightContent;
}

// Define form type
interface PassengerFormData {
    passengers: BookingPassenger[];
}

const PassengerInformation: React.FC<PassengerInformationProps> = () => {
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

    // Setup React Hook Form with optimized configuration
    const methods = useForm<PassengerFormData>({
        defaultValues: {
            passengers: [] // We'll populate this in useEffect
        },
        mode: 'onChange', // Change to onChange since we're not using onBlur
        shouldUnregister: false,
    });

    const { control, handleSubmit, reset, formState: { errors, isDirty }, setValue, getValues } = methods;

    // Initialize form with data from store
    useEffect(() => {
        if (passengers && passengers.length > 0) {
            // Ensure all passenger objects have defined values for all fields
            const initializedPassengers = passengers.map(passenger => ({
                ...passenger,
                FirstName: passenger.FirstName || '',
                LastName: passenger.LastName || '',
                Gender: typeof passenger.Gender === 'boolean' ? passenger.Gender : false,
                Birthday: passenger.Birthday || '',
                PassportNumber: passenger.PassportNumber || '',
                Nationality: passenger.Nationality || '',
                PassportExpiry: passenger.PassportExpiry || '',
            }));

            reset({ passengers: initializedPassengers }, { keepDefaultValues: true });
        }
    }, [passengers, reset]);

    // Reference to track if the component is mounted
    const isMountedRef = useRef(true);

    // Create a debounced function for updating passenger data
    // This is better than setTimeout as it properly handles multiple rapid updates
    const debouncedUpdatePassenger = useRef(
        debounce((updatedPassengers: BookingPassenger[]) => {
            if (isMountedRef.current && updatedPassengers.length > 0) {
                updatePassenger(updatedPassengers);
            }
        }, 300)
    ).current;

    // Save form data when fields change - optimized with debounce
    const handleFormChange = useCallback(() => {
        const currentValues = getValues('passengers');
        if (currentValues && currentValues.length > 0) {
            debouncedUpdatePassenger(currentValues);
        }
    }, [getValues, debouncedUpdatePassenger]);

    // Handle date change without setTimeout
    const handleDateChange = useCallback((index: number, field: 'Birthday' | 'PassportExpiry', e: React.ChangeEvent<HTMLInputElement>) => {
        const isoDate = e.target.value || '';

        if (isoDate) {
            const formattedDate = convertToDDMMYYYY(isoDate);
            setValue(`passengers.${index}.${field}`, formattedDate, {
                shouldValidate: true,
                shouldDirty: true
            });
        } else {
            setValue(`passengers.${index}.${field}`, '', {
                shouldValidate: true,
                shouldDirty: true
            });
        }

        // Update form state without setTimeout
        handleFormChange();
    }, [setValue, handleFormChange]);

    // Clean up debounce function on unmount
    useEffect(() => {
        return () => {
            isMountedRef.current = false;
            debouncedUpdatePassenger.cancel();
        };
    }, [debouncedUpdatePassenger]);

    // Handle form submission
    const onSubmit = useCallback((data: PassengerFormData) => {
        // Update store with final form data
        updatePassenger(data.passengers);
        nextStep();
    }, [updatePassenger, nextStep]);

    // Validate age for children and infants
    const validateBirthday = useCallback((value: string, type: string): string | boolean => {
        if (!value || value.length !== 8) return 'Ngày sinh không hợp lệ (DD/MM/YYYY)';

        // Check date format and validity
        const day = parseInt(value.substring(0, 2));
        const month = parseInt(value.substring(2, 4));
        const year = parseInt(value.substring(4, 8));

        const isValidDate = day > 0 && day <= 31 && month > 0 && month <= 12 && year > 1900 && year <= new Date().getFullYear();
        if (!isValidDate) return 'Ngày sinh không hợp lệ';

        // Additional validation for child and infant ages
        const today = new Date();
        const birthDate = new Date(year, month - 1, day);
        const ageInYears = (today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);

        if (type === 'CHD' && (ageInYears < 2 || ageInYears >= 12)) {
            return 'Trẻ em phải từ 2 đến dưới 12 tuổi';
        }

        if (type === 'INF' && (ageInYears < 0 || ageInYears >= 2)) {
            return 'Em bé phải dưới 2 tuổi';
        }

        return true;
    }, []);

    // Handle baggage selection
    const handleBaggageSelect = useCallback((passengerIndex: number, optionLeg: number, baggage: BaggageOption | null) => {
        updatePassengerBaggage(passengerIndex, baggage);
    }, [updatePassengerBaggage]);

    // Group passengers by type for better display
    const { adultPassengers, childPassengers, infantPassengers } = useMemo(() => ({
        adultPassengers: passengers.filter(p => p.Type === 'ADT'),
        childPassengers: passengers.filter(p => p.Type === 'CHD'),
        infantPassengers: passengers.filter(p => p.Type === 'INF')
    }), [passengers]);

    // Create form options as memoized values - FIX: use true/false Boolean values, not strings
    const genderOptions = useMemo(() => [
        { value: true, label: 'Nam' },
        { value: false, label: 'Nữ' }
    ], []);

    const nationalityOptions = useMemo(() => [
        { value: 'VNM', label: 'Việt Nam' },
        { value: 'USA', label: 'Hoa Kỳ' },
        { value: 'JPN', label: 'Nhật Bản' },
        { value: 'KOR', label: 'Hàn Quốc' },
        { value: 'CHN', label: 'Trung Quốc' }
    ], []);

    // Create a memoized render function for passenger form
    const renderPassengerForm = useCallback((passenger: BookingPassenger, idx: number, passengerType: string) => {
        const passengerIndex = passengers.findIndex(p => p.Index === passenger.Index);

        // Get type-specific title text
        let titleText = 'Hành khách';
        let ageText = '';

        if (passengerType === 'CHD') {
            titleText = 'Trẻ em';
            ageText = '(2-11 tuổi)';
        } else if (passengerType === 'INF') {
            titleText = 'Em bé';
            ageText = '(dưới 2 tuổi)';
        }

        return (
            <div
                key={`${passengerType.toLowerCase()}-${passenger.Index}`}
                className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm"
            >
                <h4 className="font-medium text-gray-800 mb-3">
                    {titleText} {idx + 1} {ageText}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Gender */}
                    <div className="col-span-1">
                        <Controller
                            name={`passengers.${passengerIndex}.Gender`}
                            control={control}
                            rules={{
                                validate: value =>
                                    typeof value === 'boolean' || 'Vui lòng chọn giới tính'
                            }}
                            render={({ field }) => (
                                <RadioField
                                    label="Giới tính"
                                    name={field.name}
                                    value={String(field.value)}
                                    onChange={(e) => {
                                        const boolValue = e.target.value === 'true';
                                        field.onChange(boolValue);
                                        // Update form without setTimeout
                                        handleFormChange();
                                    }}
                                    options={[
                                        { value: "true", label: "Nam" },
                                        { value: "false", label: "Nữ" }
                                    ]}
                                    className="mb-0"
                                    error={errors.passengers?.[passengerIndex]?.Gender?.message}
                                />
                            )}
                        />
                    </div>

                    {/* Last Name */}
                    <Controller
                        name={`passengers.${passengerIndex}.LastName`}
                        control={control}
                        rules={{ required: 'Vui lòng nhập Họ' }}
                        render={({ field }) => (
                            <TextField
                                label="Họ"
                                name={field.name}
                                value={field.value || ''}
                                onChange={(e) => {
                                    field.onChange(e.target.value);
                                    // Update form without setTimeout
                                    handleFormChange();
                                }}
                                icon={commonIcons.user}
                                placeholder="Nguyễn"
                                required={true}
                                error={errors.passengers?.[passengerIndex]?.LastName?.message || ''}
                                className="col-span-1"
                            />
                        )}
                    />

                    {/* First Name */}
                    <Controller
                        name={`passengers.${passengerIndex}.FirstName`}
                        control={control}
                        rules={{ required: 'Vui lòng nhập Tên' }}
                        render={({ field }) => (
                            <TextField
                                label="Tên"
                                name={field.name}
                                value={field.value || ''}
                                onChange={(e) => {
                                    field.onChange(e.target.value);
                                    // Update form without setTimeout
                                    handleFormChange();
                                }}
                                icon={commonIcons.user}
                                placeholder="Văn A"
                                required={true}
                                error={errors.passengers?.[passengerIndex]?.FirstName?.message || ''}
                                className="col-span-1"
                            />
                        )}
                    />

                    {/* Birth Date */}
                    <div className="col-span-1">
                        <Controller
                            name={`passengers.${passengerIndex}.Birthday`}
                            control={control}
                            rules={{
                                required: 'Vui lòng nhập ngày sinh',
                                validate: (value) => validateBirthday(value, passenger.Type)
                            }}
                            render={({ field }) => (
                                <DateInput
                                    label="Ngày sinh"
                                    name={field.name}
                                    value={(field.value && convertToISODate(field.value)) || ''}
                                    onChange={(e) => handleDateChange(passengerIndex, 'Birthday', e)}
                                    isBirthday={true}
                                    required={true}
                                    error={errors.passengers?.[passengerIndex]?.Birthday?.message || ''}
                                />
                            )}
                        />
                    </div>

                    {/* International flight fields */}
                    {flightType === 'international' && passengerType !== 'INF' && (
                        <>
                            <Controller
                                name={`passengers.${passengerIndex}.PassportNumber`}
                                control={control}
                                rules={{ required: 'Vui lòng nhập số hộ chiếu' }}
                                render={({ field }) => (
                                    <TextField
                                        label="Hộ chiếu"
                                        name={field.name}
                                        value={field.value || ''}
                                        onChange={(e) => {
                                            field.onChange(e.target.value);
                                            // Update form without setTimeout
                                            handleFormChange();
                                        }}
                                        icon={commonIcons.id}
                                        placeholder="Số hộ chiếu"
                                        required={true}
                                        error={errors.passengers?.[passengerIndex]?.PassportNumber?.message || ''}
                                        className="col-span-1"
                                    />
                                )}
                            />

                            <Controller
                                name={`passengers.${passengerIndex}.Nationality`}
                                control={control}
                                rules={{ required: 'Vui lòng chọn quốc tịch' }}
                                render={({ field }) => (
                                    <SelectField
                                        label="Quốc tịch"
                                        name={field.name}
                                        value={field.value || 'VNM'}
                                        onChange={(e) => {
                                            field.onChange(e.target.value);
                                            // Update form without setTimeout
                                            handleFormChange();
                                        }}
                                        options={nationalityOptions}
                                        icon={commonIcons.globe}
                                        required={true}
                                        error={errors.passengers?.[passengerIndex]?.Nationality?.message || ''}
                                        className="col-span-1"
                                    />
                                )}
                            />

                            <div className="col-span-1">
                                <Controller
                                    name={`passengers.${passengerIndex}.PassportExpiry`}
                                    control={control}
                                    rules={{ required: 'Vui lòng nhập ngày hết hạn hộ chiếu' }}
                                    render={({ field }) => (
                                        <DateInput
                                            label="Ngày hết hạn"
                                            name={field.name}
                                            value={field.value ? convertToISODate(field.value) : ''}
                                            onChange={(e) => handleDateChange(passengerIndex, 'PassportExpiry', e)}
                                            required={true}
                                            error={errors.passengers?.[passengerIndex]?.PassportExpiry?.message || ''}
                                        />
                                    )}
                                />
                            </div>
                        </>
                    )}
                </div>

                {/* Baggage options */}
                {passengerType !== 'INF' && (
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
                )}
            </div>
        );
    }, [control, errors, flightType, handleFormChange, validateBirthday, departFlight, returnFlight, baggageOptions, returnBaggageOptions, isLoadingBaggage, handleBaggageSelect, getFlightPoints, passengers]);

    return (
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} data-passenger-info-form>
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
                                    {adultPassengers.map((passenger, idx) =>
                                        renderPassengerForm(passenger, idx, 'ADT')
                                    )}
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
                                    {childPassengers.map((passenger, idx) =>
                                        renderPassengerForm(passenger, idx, 'CHD')
                                    )}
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
                                    {infantPassengers.map((passenger, idx) =>
                                        renderPassengerForm(passenger, idx, 'INF')
                                    )}
                                </div>
                            </section>
                        )}

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                className="px-6 py-2 bg-primary text-white font-medium rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
                            >
                                Tiếp tục
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </FormProvider>
    );
};

export default React.memo(PassengerInformation);
