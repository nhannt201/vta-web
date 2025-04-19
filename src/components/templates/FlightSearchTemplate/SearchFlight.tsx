'use client';
import React, { useState, useEffect } from 'react';
import { format, parse } from 'date-fns';
import { MagnifyingGlassIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import { formStyles } from '@/styles/formStyles';
import AirportInput from '@/components/molecules/SearchForm/AirportInput';
import PassengersSelect from '@/components/molecules/PassengersSelect';
import { geocodeData } from '@/components/molecules/SearchForm/AirportInput/data';
import { Airport } from '@/components/molecules/SearchForm/AirportInput/types';
import { FlightSearchParams } from './index';
import { useRouter } from 'next/navigation';
import { GeoCodeItem } from '@/components/molecules/SearchForm/AirportInput/data';

import { createCompactFlightQuery, FlightSearchParams as CompactFlightParams } from '@/utils/flightParamsUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';

interface SearchFlightProps {
    searchParams: FlightSearchParams;
    onClose?: () => void;
}

const SearchFlight: React.FC<SearchFlightProps> = ({
    searchParams,
    onClose
}) => {
    const router = useRouter();

    const isMobileView = useFlightBookingStore(state => state.isMobileView);


    // Form state
    const [tripType, setTripType] = useState<string>(
        searchParams.returnDate ? 'roundTrip' : 'oneWay'
    );
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [departDate, setDepartDate] = useState(searchParams.departDate || new Date());
    const [returnDate, setReturnDate] = useState(searchParams.returnDate || new Date());
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [selectedOriginAirport, setSelectedOriginAirport] = useState<Airport | null>(null);
    const [selectedDestinationAirport, setSelectedDestinationAirport] = useState<Airport | null>(null);
    const [passengers, setPassengers] = useState({
        adults: Math.max(searchParams.adults || 1, 1),
        children: searchParams.children || 0,
        infants: searchParams.infants || 0
    });

    // Add state for origin/destination swap animation
    const [isSwapping, setIsSwapping] = useState(false);

    // Toggle dropdown function
    const toggleDropdown = (id: string) => {
        setOpenDropdown(openDropdown === id ? null : id);
    };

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

    // Handle date changes with validation
    const handleDateChange = (start: Date, end?: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Ensure start date is not in the past
        const validStart = start < today ? today : start;
        setDepartDate(validStart);

        if (tripType === 'roundTrip') {
            // For round trips, ensure end date is always after start date
            if (end) {
                // If end date is provided but not valid (same day or earlier), set it to start date + 1 day
                if (!end || end <= validStart) {
                    const nextDay = new Date(validStart);
                    nextDay.setDate(nextDay.getDate() + 1);
                    setReturnDate(nextDay);
                } else {
                    setReturnDate(end);
                }
            } else {
                // If no end date provided, set it to start date + 1 day
                const nextDay = new Date(validStart);
                nextDay.setDate(nextDay.getDate() + 1);
                setReturnDate(nextDay);
            }
        }
    };

    // Form submit handler
    const handleSearch = (e: React.FormEvent): void => {
        e.preventDefault();

        // Get the airport codes from the selected airports
        const originCode = selectedOriginAirport?.code || '';
        const destinationCode = selectedDestinationAirport?.code || '';

        // Validate that airports are selected
        if (!originCode || !destinationCode) {
            alert('Vui lòng chọn điểm đi và điểm đến');
            return;
        }

        // Create flight search parameters object - sử dụng định dạng yyyy-MM-dd
        // flightParamsUtils sẽ tự động chuyển đổi sang ddMMyyyy khi tạo compact query
        const flightParams: CompactFlightParams = {
            origin: originCode,
            destination: destinationCode,
            departDate: format(departDate, 'yyyy-MM-dd'),
            returnDate: tripType === 'roundTrip' ? format(returnDate, 'yyyy-MM-dd') : undefined,
            adults: passengers.adults,
            children: passengers.children,
            infants: passengers.infants,
            tripType: tripType === 'roundTrip' ? 'roundTrip' : 'oneWay'
        };

        onClose?.(); // Close the modal if onClose is provided

        // Create compact query string - định dạng sẽ được chuyển thành ddMMyyyy tự động
        const queryString = createCompactFlightQuery(flightParams);

        // Navigate to flight search results with compact query parameters
        router.replace(`/ve-may-bay?${queryString}`);
    };

    // Find airport from code and convert to Airport type
    const findAirport = (code: string) => {
        if (!code) return null;
        // Search in all data categories
        for (const category of geocodeData[0].datas) {
            // Check in main category
            const foundInMain = category.dataGeoCode.find(airport => airport.code === code);
            if (foundInMain) return foundInMain;

            // Check in subcategories
            if (category.subData) {
                for (const subCategory of category.subData) {
                    const foundInSub = subCategory.dataGeoCode.find(airport => airport.code === code);
                    if (foundInSub) return foundInSub;
                }
            }
        }
        return null;
    }

    const convertToAirport = (airport: GeoCodeItem): Airport => {
        return {
            code: airport.code,
            name: airport.cityName,
            city: airport.cityName,
            country: airport.countryName,
            countryCode: airport.countryCode || ''
        };
    };

    // Updated effect to respond to searchParams changes
    useEffect(() => {
        // Update trip type based on whether returnDate exists
        setTripType(searchParams.returnDate ? 'roundTrip' : 'oneWay');

        // Update passenger counts
        setPassengers({
            adults: Math.max(searchParams.adults || 1, 1),
            children: searchParams.children || 0,
            infants: searchParams.infants || 0
        });

        // Update departure date
        if (searchParams.departDate) {
            // If departDate is a string, parse it, otherwise use it directly
            const parsedDepartDate = typeof searchParams.departDate === 'string'
                ? parse(searchParams.departDate, 'yyyy-MM-dd', new Date())
                : searchParams.departDate;

            if (!isNaN(parsedDepartDate.getTime())) {
                setDepartDate(parsedDepartDate);
            }
        }

        // Update return date if it exists
        if (searchParams.returnDate) {
            // If returnDate is a string, parse it, otherwise use it directly
            const parsedReturnDate = typeof searchParams.returnDate === 'string'
                ? parse(searchParams.returnDate, 'yyyy-MM-dd', new Date())
                : searchParams.returnDate;

            if (!isNaN(parsedReturnDate.getTime())) {
                setReturnDate(parsedReturnDate);
            }
        }

        // Update origin airport
        const originCode = searchParams.origin || 'HAN';
        const originAirport = findAirport(originCode);

        if (originAirport) {
            setOrigin(`${originAirport.cityName} (${originAirport.code})`);
            setSelectedOriginAirport(convertToAirport(originAirport));
        }

        // Update destination airport
        const destCode = searchParams.destination || 'SGN';
        const destAirport = findAirport(destCode);

        if (destAirport) {
            setDestination(`${destAirport.cityName} (${destAirport.code})`);
            setSelectedDestinationAirport(convertToAirport(destAirport));
        }
    }, [searchParams]); // Now responds to searchParams changes

    return (
        <div className="p-4">
            <form onSubmit={handleSearch} className="flex flex-col space-y-4">
                {/* Trip Type Selection */}
                <div>
                    <div className="flex space-x-3 sm:space-x-4">
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="tripType"
                                value="roundTrip"
                                checked={tripType === 'roundTrip'}
                                onChange={() => setTripType('roundTrip')}
                                className="form-radio h-3 w-3 sm:h-4 sm:w-4 text-blue-600"
                            />
                            <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Khứ hồi</span>
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="tripType"
                                value="oneWay"
                                checked={tripType === 'oneWay'}
                                onChange={() => setTripType('oneWay')}
                                className="form-radio h-3 w-3 sm:h-4 sm:w-4 text-blue-600"
                            />
                            <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Một chiều</span>
                        </label>
                    </div>
                </div>

                {/* Origin and Destination with standardized borders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 relative">
                    {/* Origin - using AirportInput component with isDeparture flag */}
                    <AirportInput
                        value={origin}
                        onChange={setOrigin}
                        onSelect={airport => setSelectedOriginAirport(airport)}
                        placeholder="Thành phố hoặc sân bay"
                        label="Điểm đi"
                        selectedAirport={selectedOriginAirport}
                        filterOutAirport={selectedDestinationAirport}
                        isMobileView={isMobileView}
                        isDeparture={true} // Set to true for departure field
                    />

                    {/* Swap button - added for better UX */}
                    <button
                        type="button"
                        onClick={swapOriginDestination}
                        className="absolute left-1/2 top-1/2 hidden sm:flex -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full border border-gray-200 shadow-sm items-center justify-center hover:bg-gray-50 hover:shadow transition-all z-10 cursor-pointer"
                        aria-label="Đổi điểm đi - điểm đến"
                    >
                        <ArrowsRightLeftIcon
                            className={`h-3.5 w-3.5 text-blue-600 transition-transform duration-300 ${isSwapping ? 'rotate-180' : ''}`}
                        />
                    </button>

                    {/* Destination - using AirportInput component */}
                    <AirportInput
                        value={destination}
                        onChange={setDestination}
                        onSelect={airport => setSelectedDestinationAirport(airport)}
                        placeholder="Thành phố hoặc sân bay"
                        label="Điểm đến"
                        selectedAirport={selectedDestinationAirport}
                        filterOutAirport={selectedOriginAirport}
                        isMobileView={isMobileView}
                        isDeparture={false} // Set to false for arrival field
                    />
                </div>

                {/* Dates & Passengers with standardized colors and borders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                    {/* Date Range Picker */}
                    <div className="relative">
                        <DateRangePicker
                            mode={tripType === 'oneWay' ? 'single' : 'range'}
                            startDate={departDate}
                            endDate={tripType === 'roundTrip' ? returnDate : undefined}
                            onChange={handleDateChange}
                            minDate={new Date()}
                            startPlaceholder="Ngày đi"
                            endPlaceholder="Ngày về"
                        />
                    </div>

                    {/* Flight Passengers - using PassengersSelect component */}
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

                <div className="flex justify-center mt-1">
                    <Button type="submit" className={formStyles.searchButton}>
                        <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                        Tìm kiếm
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default SearchFlight;