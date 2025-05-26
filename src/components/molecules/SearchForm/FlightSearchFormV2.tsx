'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format, addDays } from 'date-fns';
import {
    MagnifyingGlassIcon,
    ArrowsRightLeftIcon,
} from '@heroicons/react/24/outline';
import Button from '../../atoms/Button';
import DateRangePicker from '../../molecules/DateRangePicker';
import { formStyles } from '@/styles/formStyles';
import AirportInput from './AirportInput';
import PassengersSelect from '../PassengersSelect';
import { geocodeData } from './AirportInput/data';
import {
    createDatacomFlightQuery,
    formatDateForDatacom,
    validatePassengers,
    DatacomFlightSearchParams,
} from '@/utils/datacomFlightParamsUtils';

// Define necessary interfaces
interface Passengers {
    adults: number;
    children: number;
    infants: number;
}

interface Airport {
    code: string;
    name: string;
    city: string;
    country: string;
    countryCode?: string;
}

interface FlightSearchFormV2Props {
    showTripType?: boolean;
    tripType: 'roundtrip' | 'oneway';
    onTripTypeChange?: (tripType: 'roundtrip' | 'oneway') => void;
}

const FlightSearchFormV2: React.FC<FlightSearchFormV2Props> = ({
    showTripType = false,
    tripType = 'roundtrip',
    onTripTypeChange,
}) => {
    const router = useRouter();

    // Local state management
    const [origin, setOrigin] = useState<string>('');
    const [destination, setDestination] = useState<string>('');
    const [departDate, setDepartDate] = useState<Date>(new Date());
    const [returnDate, setReturnDate] = useState<Date>(addDays(new Date(), 7));
    const [passengers, setPassengers] = useState<Passengers>({
        adults: 1,
        children: 0,
        infants: 0,
    });
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [selectedOriginAirport, setSelectedOriginAirport] = useState<Airport | null>(null);
    const [selectedDestinationAirport, setSelectedDestinationAirport] = useState<Airport | null>(null);
    const [errors, setErrors] = useState<string[]>([]);

    // Helper function to toggle dropdown state
    const toggleDropdown = (dropdown: string) => {
        if (openDropdown === dropdown) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(dropdown);
        }
    };

    // State for detecting mobile view
    const [isMobileView, setIsMobileView] = useState(false);

    // Add state for origin/destination swap animation
    const [isSwapping, setIsSwapping] = useState(false);

    // Mobile detection
    useEffect(() => {
        const checkMobileView = () => {
            setIsMobileView(window.innerWidth < 1024);
        };

        checkMobileView();
        window.addEventListener('resize', checkMobileView);

        return () => {
            window.removeEventListener('resize', checkMobileView);
        };
    }, []);

    // Function to swap origin and destination
    const swapOriginDestination = () => {
        setIsSwapping(true);
        setTimeout(() => {
            const tempOrigin = origin;
            const tempOriginAirport = selectedOriginAirport;

            setOrigin(destination);
            setSelectedOriginAirport(selectedDestinationAirport);

            setDestination(tempOrigin);
            setSelectedDestinationAirport(tempOriginAirport);

            setIsSwapping(false);
        }, 300);
    };

    // Handle date changes
    const handleDateChange = (start: Date, end?: Date) => {
        setDepartDate(start);
        if (end) {
            setReturnDate(end);
        }
    };

    // Handle trip type change
    const handleTripTypeChange = (newTripType: 'roundtrip' | 'oneway') => {
        if (onTripTypeChange) {
            onTripTypeChange(newTripType);
        }
    };

    // Validate form inputs
    const validateForm = (): string[] => {
        const validationErrors: string[] = [];

        // Validate airports
        if (!selectedOriginAirport?.code) {
            validationErrors.push('Vui lòng chọn điểm đi');
        }

        if (!selectedDestinationAirport?.code) {
            validationErrors.push('Vui lòng chọn điểm đến');
        }

        // Validate that origin and destination are different
        if (selectedOriginAirport?.code === selectedDestinationAirport?.code) {
            validationErrors.push('Điểm đi và điểm đến không thể giống nhau');
        }

        // Validate passengers according to Datacom rules
        if (!validatePassengers(passengers.adults, passengers.children, passengers.infants)) {
            const totalPassengers = passengers.adults + passengers.children + passengers.infants;

            if (totalPassengers > 9) {
                validationErrors.push('Tổng số hành khách không được vượt quá 9 người');
            }

            if (passengers.adults < 1) {
                validationErrors.push('Phải có ít nhất 1 người lớn');
            }

            if (passengers.infants > passengers.adults) {
                validationErrors.push('Số trẻ sơ sinh không được nhiều hơn số người lớn');
            }
        }

        // Validate dates
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (departDate < today) {
            validationErrors.push('Ngày đi không thể là ngày trong quá khứ');
        }

        if (tripType === 'roundtrip' && returnDate < departDate) {
            validationErrors.push('Ngày về không thể trước ngày đi');
        }

        return validationErrors;
    };

    // Form submit handler
    const handleSearch = (e: React.FormEvent): void => {
        e.preventDefault();

        // Clear previous errors
        setErrors([]);

        // Validate form
        const validationErrors = validateForm();

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            // Create Datacom flight search parameters
            const datacomParams: DatacomFlightSearchParams = {
                origin: selectedOriginAirport!.code,
                destination: selectedDestinationAirport!.code,
                departDate: formatDateForDatacom(departDate),
                returnDate: tripType === 'roundtrip' ? formatDateForDatacom(returnDate) : undefined,
                adults: passengers.adults,
                children: passengers.children,
                infants: passengers.infants,
                tripType: tripType === 'roundtrip' ? 'roundTrip' : 'oneWay',
            };

            // Create query string using Datacom format
            const queryString = createDatacomFlightQuery(datacomParams);

            // Navigate to flight search results with Datacom query parameters
            window.open(`/ve-may-bay?${queryString}`, '_blank');
        } catch (error) {
            console.error('Error creating flight search query:', error);
            setErrors([error instanceof Error ? error.message : 'Có lỗi xảy ra khi tạo tìm kiếm']);
        }
    };

    // Set default origin and destination based on geocodeData
    useEffect(() => {
        if (!origin && !selectedOriginAirport) {
            // Find Hanoi (HAN) airport from geocodeData
            const defaultOrigin = geocodeData[0].datas[0].dataGeoCode.find(
                airport => airport.code === 'HAN',
            );

            if (defaultOrigin) {
                setOrigin(`${defaultOrigin.cityName} (${defaultOrigin.code})`);
                setSelectedOriginAirport({
                    code: defaultOrigin.code,
                    name: defaultOrigin.cityName,
                    city: defaultOrigin.cityName,
                    country: defaultOrigin.countryName,
                    countryCode: defaultOrigin.countryCode,
                });
            }
        }

        if (!destination && !selectedDestinationAirport) {
            // Find Ho Chi Minh (SGN) airport from geocodeData
            const defaultDestination = geocodeData[0].datas[0].dataGeoCode.find(
                airport => airport.code === 'SGN',
            );

            if (defaultDestination) {
                setDestination(
                    `${defaultDestination.cityName} (${defaultDestination.code})`,
                );
                setSelectedDestinationAirport({
                    code: defaultDestination.code,
                    name: defaultDestination.cityName,
                    city: defaultDestination.cityName,
                    country: defaultDestination.countryName,
                    countryCode: defaultDestination.countryCode,
                });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <form onSubmit={handleSearch} className="flex flex-col space-y-4">
            {/* Trip Type Selection */}
            {showTripType && (
                <div>
                    <div className="flex space-x-3 sm:space-x-4">
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="tripType"
                                value="roundtrip"
                                checked={tripType === 'roundtrip'}
                                onChange={() => handleTripTypeChange('roundtrip')}
                                className="form-radio h-3 w-3 sm:h-4 sm:w-4 text-blue-600"
                            />
                            <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Khứ hồi</span>
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="tripType"
                                value="oneway"
                                checked={tripType === 'oneway'}
                                onChange={() => handleTripTypeChange('oneway')}
                                className="form-radio h-3 w-3 sm:h-4 sm:w-4 text-blue-600"
                            />
                            <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Một chiều</span>
                        </label>
                    </div>
                </div>
            )}

            {/* Error Messages */}
            {errors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                    <div className="text-red-800 text-sm">
                        {errors.map((error, index) => (
                            <div key={index} className="flex items-center">
                                <span className="text-red-500 mr-2">•</span>
                                {error}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Origin and Destination */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 relative">
                {/* Origin */}
                <AirportInput
                    value={origin}
                    onChange={setOrigin}
                    onSelect={airport => setSelectedOriginAirport(airport)}
                    placeholder="Thành phố hoặc sân bay"
                    label="Điểm đi"
                    selectedAirport={selectedOriginAirport}
                    filterOutAirport={selectedDestinationAirport}
                    isMobileView={isMobileView}
                    isDeparture={true}
                />

                {/* Swap button */}
                <button
                    type="button"
                    onClick={swapOriginDestination}
                    className="absolute left-1/2 top-1/2 hidden sm:flex -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full border border-gray-200 shadow-sm items-center justify-center hover:bg-gray-50 hover:shadow transition-all z-10 cursor-pointer"
                    aria-label="Đổi điểm đi - điểm đến"
                >
                    <ArrowsRightLeftIcon
                        className={`h-3.5 w-3.5 text-blue-600 transition-transform duration-300 ${isSwapping ? 'rotate-180' : ''
                            }`}
                    />
                </button>

                {/* Destination */}
                <AirportInput
                    value={destination}
                    onChange={setDestination}
                    onSelect={airport => setSelectedDestinationAirport(airport)}
                    placeholder="Thành phố hoặc sân bay"
                    label="Điểm đến"
                    selectedAirport={selectedDestinationAirport}
                    filterOutAirport={selectedOriginAirport}
                    isMobileView={isMobileView}
                    isDeparture={false}
                />
            </div>

            {/* Dates & Passengers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                {/* Date Range Picker */}
                <div className="relative">
                    <DateRangePicker
                        mode={tripType === 'oneway' ? 'single' : 'range'}
                        startDate={departDate}
                        endDate={tripType === 'roundtrip' ? returnDate : undefined}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        startPlaceholder="Ngày đi"
                        endPlaceholder="Ngày về"
                    />
                </div>

                {/* Flight Passengers */}
                <PassengersSelect
                    passengers={passengers}
                    onChange={setPassengers}
                    label="Số khách"
                    isMobileView={isMobileView}
                    isOpen={openDropdown === 'flightPassengers'}
                    onToggle={() => toggleDropdown('flightPassengers')}
                    dropdownId="flightPassengers"
                />
            </div>

            {/* Search Button */}
            <div className="flex justify-center mt-1">
                <Button type="submit" className={formStyles.searchButton}>
                    <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    Tìm kiếm
                </Button>
            </div>
        </form>
    );
};

export default FlightSearchFormV2;
