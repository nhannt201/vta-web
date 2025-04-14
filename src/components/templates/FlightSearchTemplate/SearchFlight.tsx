'use client';
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { MagnifyingGlassIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import { formStyles } from '@/styles/formStyles';
import AirportInput from '@/components/molecules/SearchForm/AirportInput';
import PassengersSelect from '@/components/molecules/PassengersSelect';
import { geocodeData } from '@/components/molecules/SearchForm/AirportInput/data';
import { FlightSearchParams } from './index';
import { useRouter } from 'next/navigation';

interface SearchFlightProps {
    searchParams: FlightSearchParams;
    setSearchParams: (params: FlightSearchParams) => void;
    applySearch: () => void;
    isMobileView?: boolean;
    // Add the missing props
    minPrice?: number;
    maxPrice?: number;
    searchTerm?: string;
    setSearchTerm?: (term: string) => void;
}

const SearchFlight: React.FC<SearchFlightProps> = ({
    searchParams,
    setSearchParams,
    applySearch,
    isMobileView = false
}) => {
    const router = useRouter();

    // Form state
    const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>(
        searchParams.tripType === 'oneWay' ? 'oneway' : 'roundtrip'
    );
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [departDate, setDepartDate] = useState(searchParams.departureDate || new Date());
    const [returnDate, setReturnDate] = useState(searchParams.returnDate || new Date());
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [selectedOriginAirport, setSelectedOriginAirport] = useState<any>(null);
    const [selectedDestinationAirport, setSelectedDestinationAirport] = useState<any>(null);
    const [passengers, setPassengers] = useState({
        adults: Math.max(searchParams.passengers || 1, 1),
        children: 0,
        infants: 0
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

    // Handle date changes
    const handleDateChange = (start: Date, end?: Date) => {
        setDepartDate(start);
        if (end) {
            setReturnDate(end);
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

        // Prepare flight search as URL search params
        const searchParams = new URLSearchParams();
        searchParams.set('tripType', tripType === 'roundtrip' ? 'roundTrip' : 'oneWay');
        searchParams.set('origin', originCode);
        searchParams.set('destination', destinationCode);
        searchParams.set('departDate', format(departDate, 'yyyy-MM-dd'));

        if (tripType === 'roundtrip') {
            searchParams.set('returnDate', format(returnDate, 'yyyy-MM-dd'));
        }

        searchParams.set('adults', passengers.adults.toString());
        searchParams.set('children', passengers.children.toString());
        searchParams.set('infants', passengers.infants.toString());

        // Update local search params state
        setSearchParams({
            origin: originCode,
            destination: destinationCode,
            departureDate: departDate,
            returnDate: tripType === 'roundtrip' ? returnDate : undefined,
            passengers: passengers.adults + passengers.children + passengers.infants,
            tripType: tripType === 'roundtrip' ? 'roundTrip' : 'oneWay'
        });

        // Navigate to flight search results with query parameters
        // Use the current URL pattern to maintain consistency
        router.push(`/ve-may-bay?${searchParams.toString()}`);

        // Also apply search for current view
        applySearch();
    };

    // Set default origin and destination based on geocodeData or searchParams
    useEffect(() => {
        // Find airport data for origin
        const originAirport = searchParams.origin
            ? geocodeData[0].datas[0].dataGeoCode.find(airport => airport.code === searchParams.origin)
            : geocodeData[0].datas[0].dataGeoCode.find(airport => airport.code === 'HAN');

        // Find airport data for destination
        const destAirport = searchParams.destination
            ? geocodeData[0].datas[0].dataGeoCode.find(airport => airport.code === searchParams.destination)
            : geocodeData[0].datas[0].dataGeoCode.find(airport => airport.code === 'SGN');

        if (originAirport) {
            setOrigin(`${originAirport.cityName} (${originAirport.code})`);
            setSelectedOriginAirport({
                code: originAirport.code,
                name: originAirport.cityName,
                city: originAirport.cityName,
                country: originAirport.countryName,
                countryCode: originAirport.countryCode
            });
        }

        if (destAirport) {
            setDestination(`${destAirport.cityName} (${destAirport.code})`);
            setSelectedDestinationAirport({
                code: destAirport.code,
                name: destAirport.cityName,
                city: destAirport.cityName,
                country: destAirport.countryName,
                countryCode: destAirport.countryCode
            });
        }
    }, [searchParams.origin, searchParams.destination]);

    // Sync trip type with searchParams
    useEffect(() => {
        setTripType(searchParams.tripType === 'oneWay' ? 'oneway' : 'roundtrip');
    }, [searchParams.tripType]);

    // Sync dates with searchParams
    useEffect(() => {
        if (searchParams.departureDate) {
            setDepartDate(searchParams.departureDate);
        }
        if (searchParams.returnDate) {
            setReturnDate(searchParams.returnDate);
        }
    }, [searchParams.departureDate, searchParams.returnDate]);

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
                                value="roundtrip"
                                checked={tripType === 'roundtrip'}
                                onChange={() => setTripType('roundtrip')}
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
                                onChange={() => setTripType('oneway')}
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
                            mode={tripType === 'oneway' ? 'single' : 'range'}
                            startDate={departDate}
                            endDate={tripType === 'roundtrip' ? returnDate : undefined}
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
