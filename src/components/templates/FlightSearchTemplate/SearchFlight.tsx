'use client';
import React, { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { MagnifyingGlassIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import { formStyles } from '@/styles/formStyles';
import AirportInput from '@/components/molecules/SearchForm/AirportInput';
import PassengersSelect from '@/components/molecules/PassengersSelect';
import { geocodeData } from '@/components/molecules/SearchForm/AirportInput/data';

interface SearchFlightProps {
    minPrice: number;
    maxPrice: number;
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    searchParams: any;
    setSearchParams: (params: any) => void;
    applySearch: () => void;
}

const SearchFlight: React.FC<SearchFlightProps> = ({
    minPrice,
    maxPrice,
    searchTerm,
    setSearchTerm,
    searchParams,
    setSearchParams,
    applySearch
}) => {
    const router = useRouter();

    // Form state
    const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [departDate, setDepartDate] = useState(new Date());
    const [returnDate, setReturnDate] = useState(new Date());
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [selectedOriginAirport, setSelectedOriginAirport] = useState<any>(null);
    const [selectedDestinationAirport, setSelectedDestinationAirport] = useState<any>(null);
    const [passengers, setPassengers] = useState({
        adults: 1,
        children: 0,
        infants: 0
    });

    // State for detecting mobile view
    const [isMobileView, setIsMobileView] = useState(false);

    // Add state for origin/destination swap animation
    const [isSwapping, setIsSwapping] = useState(false);

    // Toggle dropdown function
    const toggleDropdown = (id: string) => {
        setOpenDropdown(openDropdown === id ? null : id);
    };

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

        // Update search params
        setSearchParams({
            origin: originCode,
            destination: destinationCode,
            departureDate: format(departDate, 'yyyy-MM-dd'),
            returnDate: tripType === 'roundtrip' ? format(returnDate, 'yyyy-MM-dd') : '',
            passengers: passengers.adults + passengers.children + passengers.infants,
            tripType: tripType === 'roundtrip' ? 'roundTrip' : 'oneWay'
        });

        // Apply the search
        applySearch();
    };

    // Set default origin and destination based on geocodeData
    useEffect(() => {
        if (!origin && !selectedOriginAirport) {
            // Find Hanoi (HAN) airport from geocodeData
            const defaultOrigin = geocodeData[0].datas[0].dataGeoCode.find(
                airport => airport.code === 'HAN'
            );

            if (defaultOrigin) {
                // Use the exact city name and code from data
                setOrigin(`${defaultOrigin.cityName} (${defaultOrigin.code})`);
                setSelectedOriginAirport({
                    code: defaultOrigin.code,
                    name: defaultOrigin.cityName,
                    city: defaultOrigin.cityName,
                    country: defaultOrigin.countryName,
                    countryCode: defaultOrigin.countryCode
                });
            }
        }

        if (!destination && !selectedDestinationAirport) {
            // Find Ho Chi Minh (SGN) airport from geocodeData
            const defaultDestination = geocodeData[0].datas[0].dataGeoCode.find(
                airport => airport.code === 'SGN'
            );

            if (defaultDestination) {
                // Use the exact city name and code from data
                setDestination(`${defaultDestination.cityName} (${defaultDestination.code})`);
                setSelectedDestinationAirport({
                    code: defaultDestination.code,
                    name: defaultDestination.cityName,
                    city: defaultDestination.cityName,
                    country: defaultDestination.countryName,
                    countryCode: defaultDestination.countryCode
                });
            }
        }
    }, []);

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-4">Tìm kiếm chuyến bay</h2>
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
