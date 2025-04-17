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
import { useRouter, useSearchParams } from 'next/navigation';
import { createCompactFlightQuery, parseFlightSearchParams, FlightSearchParams as CompactFlightParams } from '@/utils/flightParamsUtils';

interface SearchFlightProps {
    searchParams: FlightSearchParams;
    setSearchParams: (params: FlightSearchParams) => void;
    isMobileView?: boolean;
}

const SearchFlight: React.FC<SearchFlightProps> = ({
    searchParams,
    setSearchParams,
    isMobileView = false
}) => {
    const router = useRouter();
    const urlSearchParams = useSearchParams();    // Parse URL params
    const getUrlParams = () => {
        // Parse parameters from URL into a detailed structure (supporting both formats)
        const params = parseFlightSearchParams(urlSearchParams);

        return {
            tripType: params.returnDate ? 'roundTrip' : 'oneWay',
            origin: params.origin || null,
            destination: params.destination || null,
            departDate: params.departDate ? parse(params.departDate, 'yyyy-MM-dd', new Date()) : null,
            returnDate: params.returnDate ? parse(params.returnDate, 'yyyy-MM-dd', new Date()) : null,
            adults: params.adults || null,
            children: params.children || null,
            infants: params.infants || null
        };
    };

    // Form state
    const [tripType, setTripType] = useState<string>(
        searchParams.returnDate ? 'roundTrip' : 'oneWay'
    );
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [departDate, setDepartDate] = useState(searchParams.departureDate || new Date());
    const [returnDate, setReturnDate] = useState(searchParams.returnDate || new Date()); const [openDropdown, setOpenDropdown] = useState<string | null>(null);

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

        // Create compact query string - định dạng sẽ được chuyển thành ddMMyyyy tự động
        const queryString = createCompactFlightQuery(flightParams);

        // Update local search params state
        setSearchParams({
            origin: originCode,
            destination: destinationCode,
            departureDate: departDate,
            returnDate: tripType === 'roundTrip' ? returnDate : undefined,
            adults: passengers.adults || 1,
            children: passengers.children || 0,
            infants: passengers.infants || 0,
            tripType: tripType === 'roundTrip' ? 'roundTrip' : 'oneWay'
        });

        // Navigate to flight search results with compact query parameters
        router.push(`/ve-may-bay?${queryString}`);
    };    // Find airport from code and convert to Airport type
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

    // Update values when URL parameters change
    useEffect(() => {
        const urlParams = getUrlParams();
        let updatesNeeded = false;

        // Update trip type if it changed
        if (urlParams.tripType && urlParams.tripType !== tripType) {
            setTripType(urlParams.tripType);
            updatesNeeded = true;
        }

        // Update departure date if it changed
        if (urlParams.departDate &&
            (!departDate || format(urlParams.departDate, 'yyyy-MM-dd') !== format(departDate, 'yyyy-MM-dd'))) {
            setDepartDate(urlParams.departDate);
            updatesNeeded = true;
        }

        // Update return date if it changed
        if (urlParams.returnDate &&
            (!returnDate || format(urlParams.returnDate, 'yyyy-MM-dd') !== format(returnDate, 'yyyy-MM-dd'))) {
            setReturnDate(urlParams.returnDate);
            updatesNeeded = true;
        }

        // Update passengers if they changed
        if (urlParams.adults !== null || urlParams.children !== null || urlParams.infants !== null) {
            const newPassengers = {
                adults: urlParams.adults !== null ? urlParams.adults : passengers.adults,
                children: urlParams.children !== null ? urlParams.children : passengers.children,
                infants: urlParams.infants !== null ? urlParams.infants : passengers.infants
            };

            if (newPassengers.adults !== passengers.adults ||
                newPassengers.children !== passengers.children ||
                newPassengers.infants !== passengers.infants) {
                setPassengers(newPassengers);
                updatesNeeded = true;
            }
        }

        // Handle origin airport update if changed
        if (urlParams.origin && (!selectedOriginAirport || urlParams.origin !== selectedOriginAirport.code)) {
            const originAirport = findAirport(urlParams.origin);
            if (originAirport) {
                setOrigin(`${originAirport.cityName} (${originAirport.code})`);
                setSelectedOriginAirport({
                    code: originAirport.code,
                    name: originAirport.cityName,
                    city: originAirport.cityName,
                    country: originAirport.countryName,
                    countryCode: originAirport.countryCode
                });
                updatesNeeded = true;
            }
        }

        // Handle destination airport update if changed
        if (urlParams.destination && (!selectedDestinationAirport || urlParams.destination !== selectedDestinationAirport.code)) {
            const destAirport = findAirport(urlParams.destination);
            if (destAirport) {
                setDestination(`${destAirport.cityName} (${destAirport.code})`);
                setSelectedDestinationAirport({
                    code: destAirport.code,
                    name: destAirport.cityName,
                    city: destAirport.cityName,
                    country: destAirport.countryName,
                    countryCode: destAirport.countryCode
                });
                updatesNeeded = true;
            }
        }

        // Only update parent component's search params if something changed
        if (updatesNeeded) {
            setSearchParams({
                origin: selectedOriginAirport?.code || '',
                destination: selectedDestinationAirport?.code || '',
                departureDate: departDate,
                returnDate: tripType === 'roundTrip' ? returnDate : undefined,
                adults: passengers.adults || 1,
                children: passengers.children || 0,
                infants: passengers.infants || 0,
                tripType: tripType === 'roundTrip' ? 'roundTrip' : 'oneWay'
            });
        }
    }, [urlSearchParams]); // Add urlSearchParams as dependency to react to URL changes    // Convert GeoCodeItem to Airport type
    const convertToAirport = (airport: any): Airport => {
        return {
            code: airport.code,
            name: airport.cityName,
            city: airport.cityName,
            country: airport.countryName,
            countryCode: airport.countryCode || ''
        };
    };

    // Initial setup for default values or first load - Runs immediately after component mounts
    useEffect(() => {
        const urlParams = getUrlParams();

        // Set default origin if not already set
        if (!selectedOriginAirport) {
            const originCode = urlParams.origin || searchParams.origin || 'HAN';
            const originAirport = findAirport(originCode);

            if (originAirport) {
                // Set both the display text and the selected airport object
                setOrigin(`${originAirport.cityName} (${originAirport.code})`);
                setSelectedOriginAirport(convertToAirport(originAirport));
            }
        }

        // Set default destination if not already set
        if (!selectedDestinationAirport) {
            const destCode = urlParams.destination || searchParams.destination || 'SGN';
            const destAirport = findAirport(destCode);

            if (destAirport) {
                // Set both the display text and the selected airport object
                setDestination(`${destAirport.cityName} (${destAirport.code})`);
                setSelectedDestinationAirport(convertToAirport(destAirport));
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Run only on mount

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