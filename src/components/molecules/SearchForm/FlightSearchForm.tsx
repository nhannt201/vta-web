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

interface FlightSearchFormProps {
  showTripType?: boolean;
}

const FlightSearchForm: React.FC<FlightSearchFormProps> = ({
  showTripType = false,
}) => {
  const router = useRouter();

  // Local state management instead of using SearchFormContext
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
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
    searchParams.set('tripType', tripType);
    searchParams.set('origin', originCode);
    searchParams.set('destination', destinationCode);
    searchParams.set('departDate', format(departDate, 'yyyy-MM-dd'));

    if (tripType === 'roundtrip') {
      searchParams.set('returnDate', format(returnDate, 'yyyy-MM-dd'));
    }

    searchParams.set('adults', passengers.adults.toString());
    searchParams.set('children', passengers.children.toString());
    searchParams.set('infants', passengers.infants.toString());

    // Remove originDisplay and destinationDisplay from search params
    // They are not needed as we have the codes

    // Navigate to flight search results with query parameters
    router.push(`/ve-may-bay?${searchParams.toString()}`);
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
          name: defaultOrigin.cityName, // Just use the city name as provided in data
          city: defaultOrigin.cityName,
          country: defaultOrigin.countryName,
          countryCode: defaultOrigin.countryCode // This field does exist in the data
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
          name: defaultDestination.cityName, // Just use the city name as provided in data
          city: defaultDestination.cityName,
          country: defaultDestination.countryName,
          countryCode: defaultDestination.countryCode // This field does exist in the data
        });
      }
    }
  }, []);

  return (
    <form onSubmit={handleSearch} className="flex flex-col space-y-4">
      {/* Trip Type Selection - only if needed */}
      {showTripType && (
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
      )}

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
            className={`h-3.5 w-3.5 text-blue-600 transition-transform duration-300 ${isSwapping ? 'rotate-180' : ''
              }`}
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
  );
};

export default FlightSearchForm;
