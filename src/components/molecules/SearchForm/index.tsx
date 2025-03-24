import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { format, addDays } from 'date-fns';
import DateRangePicker from '../DateRangePicker';
import { 
  ArrowPathIcon, 
  PaperAirplaneIcon, 
  BuildingOfficeIcon, 
  GlobeAsiaAustraliaIcon,
  UserGroupIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  MapPinIcon,
  CalendarDaysIcon,
  HomeModernIcon,
  UsersIcon
} from '@heroicons/react/24/outline';
import Button from '../../atoms/Button';
import { airports, Airport } from '@/config/site';

// Interface cho hành khách
interface Passengers {
  adults: number;
  children: number;
  infants: number;
}

interface SearchFormProps {
  showTripType?: boolean;
}

// Interface for search data
interface SearchData {
  searchType: 'flight' | 'hotel' | 'tour';
  tripType: 'roundtrip' | 'oneway';
  origin: string;
  destination: string;
  departDate: string;
  returnDate?: string;
  passengers: Passengers;
}

// Component chính SearchForm
const SearchForm = ({ showTripType = false }: SearchFormProps) => {
  const router = useRouter();
  const [searchType, setSearchType] = useState<'flight' | 'hotel' | 'tour'>('flight');
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  // Default origin and destination (HCM -> HN)
  const [origin, setOrigin] = useState<string>('TP. Hồ Chí Minh (SGN)');
  const [destination, setDestination] = useState<string>('Hà Nội (HAN)');
  const [departDate, setDepartDate] = useState<Date>(new Date());
  const [returnDate, setReturnDate] = useState<Date>(addDays(new Date(), 1));
  const [passengers, setPassengers] = useState<Passengers>({
    adults: 1,
    children: 0,
    infants: 0
  });
  const [showOriginSuggestions, setShowOriginSuggestions] = useState<boolean>(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState<boolean>(false);
  const [originSearchTerm, setOriginSearchTerm] = useState<string>('');
  const [destinationSearchTerm, setDestinationSearchTerm] = useState<string>('');
  
  // Hotel search states
  const [hotelLocation, setHotelLocation] = useState<string>('');
  const [checkInDate, setCheckInDate] = useState<Date>(new Date());
  const [checkOutDate, setCheckOutDate] = useState<Date>(addDays(new Date(), 2));
  const [rooms, setRooms] = useState<number>(1);
  const [guests, setGuests] = useState<number>(2);
  const [showHotelLocationSuggestions, setShowHotelLocationSuggestions] = useState<boolean>(false);
  const [hotelSearchTerm, setHotelSearchTerm] = useState<string>('');
  
  // Tour search states
  const [tourDestination, setTourDestination] = useState<string>('');
  const [tourStartDate, setTourStartDate] = useState<Date>(new Date());
  const [tourEndDate, setTourEndDate] = useState<Date>(addDays(new Date(), 5));
  const [tourTravelers, setTourTravelers] = useState<number>(2);
  const [showTourDestinationSuggestions, setShowTourDestinationSuggestions] = useState<boolean>(false);
  const [tourSearchTerm, setTourSearchTerm] = useState<string>('');
  
  const originRef = useRef<HTMLDivElement>(null);
  const destinationRef = useRef<HTMLDivElement>(null);
  const flightPassengersRef = useRef<HTMLDivElement>(null);
  const hotelPassengersRef = useRef<HTMLDivElement>(null);
  const tourPassengersRef = useRef<HTMLDivElement>(null);
  const hotelLocationRef = useRef<HTMLDivElement>(null);
  const tourDestinationRef = useRef<HTMLDivElement>(null);

  // Combined state for all passengers dropdowns
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Fix for handleOriginSearch function
  const handleOriginSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setOrigin(value);
    setOriginSearchTerm(value);
    setShowOriginSuggestions(true);
  };

  const handleDestinationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDestination(value);
    setDestinationSearchTerm(value);
    setShowDestinationSuggestions(true);
  };
  
  // Hotel location search handler
  const handleHotelLocationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHotelLocation(value);
    setHotelSearchTerm(value);
    setShowHotelLocationSuggestions(true);
  };
  
  // Tour destination search handler
  const handleTourDestinationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTourDestination(value);
    setTourSearchTerm(value);
    setShowTourDestinationSuggestions(true);
  };

  // Modified to ensure origin input is always in the dropdown and highlighted when selected
  const getFilteredOriginResults = (): Airport[] => {
    // If search term is empty but we have a selection, show all results with the selection
    if (!originSearchTerm.trim() || originSearchTerm === origin) {
      return airports;
    }
    
    // Filter based on search term
    return airports.filter(airport => 
      airport.city.toLowerCase().includes(originSearchTerm.toLowerCase()) || 
      airport.name.toLowerCase().includes(originSearchTerm.toLowerCase()) ||
      airport.code.toLowerCase().includes(originSearchTerm.toLowerCase())
    );
  };

  // Same modification for destination
  const getFilteredDestinationResults = (): Airport[] => {
    // If search term is empty but we have a selection, show all results with the selection
    if (!destinationSearchTerm.trim() || destinationSearchTerm === destination) {
      return airports;
    }
    
    // Filter based on search term
    return airports.filter(airport => 
      airport.city.toLowerCase().includes(destinationSearchTerm.toLowerCase()) || 
      airport.name.toLowerCase().includes(destinationSearchTerm.toLowerCase()) ||
      airport.code.toLowerCase().includes(destinationSearchTerm.toLowerCase())
    );
  };

  // Filter for hotel locations (use airports as sample locations)
  const getFilteredHotelLocations = (): Airport[] => {
    // If search term is empty but we have a selection, show all results
    if (!hotelSearchTerm.trim() || hotelSearchTerm === hotelLocation) {
      return airports;
    }
    
    return airports.filter(airport => 
      airport.city.toLowerCase().includes(hotelSearchTerm.toLowerCase()) || 
      airport.country.toLowerCase().includes(hotelSearchTerm.toLowerCase())
    );
  };
  
  // Filter for tour destinations (use airports as sample destinations)
  const getFilteredTourDestinations = (): Airport[] => {
    // If search term is empty but we have a selection, show all results
    if (!tourSearchTerm.trim() || tourSearchTerm === tourDestination) {
      return airports;
    }
    
    return airports.filter(airport => 
      airport.city.toLowerCase().includes(tourSearchTerm.toLowerCase()) || 
      airport.country.toLowerCase().includes(tourSearchTerm.toLowerCase())
    );
  };

  // Helper to check if an airport is selected
  const isOriginSelected = (airport: Airport): boolean => {
    const code = airport.code;
    const pattern = new RegExp(`\\(${code}\\)$`);
    return pattern.test(origin);
  };
  
  const isDestinationSelected = (airport: Airport): boolean => {
    const code = airport.code;
    const pattern = new RegExp(`\\(${code}\\)$`);
    return pattern.test(destination);
  };
  
  const isHotelLocationSelected = (airport: Airport): boolean => {
    return hotelLocation === `${airport.city}, ${airport.country}`;
  };
  
  const isTourDestinationSelected = (airport: Airport): boolean => {
    return tourDestination === `${airport.city}, ${airport.country}`;
  };

  // Xử lý chọn sân bay từ gợi ý
  const selectOriginAirport = (airport: Airport): void => {
    setOrigin(`${airport.city} (${airport.code})`);
    setOriginSearchTerm(''); // Clear search term after selection
    setShowOriginSuggestions(false);
  };

  const selectDestinationAirport = (airport: Airport): void => {
    setDestination(`${airport.city} (${airport.code})`);
    setDestinationSearchTerm(''); // Clear search term after selection
    setShowDestinationSuggestions(false);
  };
  
  // Select hotel location
  const selectHotelLocation = (airport: Airport): void => {
    setHotelLocation(airport.city + ', ' + airport.country);
    setHotelSearchTerm(''); // Clear search term after selection
    setShowHotelLocationSuggestions(false);
  };
  
  // Select tour destination
  const selectTourDestination = (airport: Airport): void => {
    setTourDestination(airport.city + ', ' + airport.country);
    setTourSearchTerm(''); // Clear search term after selection
    setShowTourDestinationSuggestions(false);
  };

  // Xử lý đổi chỗ sân bay đi/đến
  const swapAirports = (): void => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  // Handler for opening specific dropdown
  const toggleDropdown = (dropdown: string) => {
    if (openDropdown === dropdown) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(dropdown);
    }
  };

  // Handle outside clicks for dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      // Flight section
      if (originRef.current && !originRef.current.contains(event.target as Node)) {
        setShowOriginSuggestions(false);
      }
      
      if (destinationRef.current && !destinationRef.current.contains(event.target as Node)) {
        setShowDestinationSuggestions(false);
      }
      
      if (flightPassengersRef.current && !flightPassengersRef.current.contains(event.target as Node) && openDropdown === 'flightPassengers') {
        setOpenDropdown(null);
      }
      
      // Hotel section
      if (hotelLocationRef.current && !hotelLocationRef.current.contains(event.target as Node)) {
        setShowHotelLocationSuggestions(false);
      }
      
      if (hotelPassengersRef.current && !hotelPassengersRef.current.contains(event.target as Node) && openDropdown === 'hotelPassengers') {
        setOpenDropdown(null);
      }
      
      // Tour section
      if (tourDestinationRef.current && !tourDestinationRef.current.contains(event.target as Node)) {
        setShowTourDestinationSuggestions(false);
      }
      
      if (tourPassengersRef.current && !tourPassengersRef.current.contains(event.target as Node) && openDropdown === 'tourPassengers') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown]);

  // Tăng/giảm số lượng hành khách
  const handlePassengerChange = (type: keyof Passengers, value: number): void => {
    const total = passengers.adults + passengers.children + passengers.infants;
    
    // Kiểm tra giới hạn
    if (value < 0) return;
    if (type === 'adults' && value === 0) return; // Yêu cầu ít nhất 1 người lớn
    if (total + value - passengers[type] > 9) return; // Tổng số hành khách không quá 9
    
    // Trẻ sơ sinh không quá số người lớn
    if (type === 'infants' && value > passengers.adults) return;
    
    setPassengers({
      ...passengers,
      [type]: value
    });
  };
  
  // Room and guest handlers for hotel search
  const handleRoomChange = (change: number) => {
    const newValue = rooms + change;
    if (newValue > 0 && newValue <= 5) {
      setRooms(newValue);
    }
  };
  
  const handleGuestChange = (change: number) => {
    const newValue = guests + change;
    if (newValue > 0 && newValue <= 10) {
      setGuests(newValue);
    }
  };
  
  // Travelers handler for tour search
  const handleTravelersChange = (change: number) => {
    const newValue = tourTravelers + change;
    if (newValue > 0 && newValue <= 20) {
      setTourTravelers(newValue);
    }
  };

  // Handle date changes for flights
  const handleDateChange = (start: Date, end?: Date) => {
    setDepartDate(start);
    if (end) {
      setReturnDate(end);
    }
  };
  
  // Handle date changes for hotels
  const handleHotelDateChange = (checkIn: Date, checkOut?: Date) => {
    setCheckInDate(checkIn);
    if (checkOut) {
      setCheckOutDate(checkOut);
    }
  };
  
  // Handle date changes for tours
  const handleTourDateChange = (startDate: Date, endDate?: Date) => {
    setTourStartDate(startDate);
    if (endDate) {
      setTourEndDate(endDate);
    }
  };

  // Xử lý submit form tìm kiếm
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();
    
    if (searchType === 'flight') {
      // Dữ liệu để chuyển sang trang kết quả
      const searchData: SearchData = {
        searchType, 
        tripType,
        origin, 
        destination, 
        departDate: format(departDate, 'yyyy-MM-dd'),
        returnDate: tripType === 'roundtrip' ? format(returnDate, 'yyyy-MM-dd') : undefined,
        passengers
      };
      
      // Chuyển đến trang kết quả tìm kiếm
      router.push(`/flights/search-results?data=${encodeURIComponent(JSON.stringify(searchData))}`);
    } else if (searchType === 'hotel') {
      // Hotel search handler
      router.push(`/hotels/search-results?location=${encodeURIComponent(hotelLocation)}&checkIn=${format(checkInDate, 'yyyy-MM-dd')}&checkOut=${format(checkOutDate, 'yyyy-MM-dd')}&rooms=${rooms}&guests=${guests}`);
    } else if (searchType === 'tour') {
      // Tour search handler
      router.push(`/tours/search-results?destination=${encodeURIComponent(tourDestination)}&startDate=${format(tourStartDate, 'yyyy-MM-dd')}&endDate=${format(tourEndDate, 'yyyy-MM-dd')}&travelers=${tourTravelers}`);
    }
  };

  const getTotalPassengers = (): string => {
    const { adults, children, infants } = passengers;
    const total = adults + children + infants;
    return `${total} hành khách`;
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-xl p-6 w-full max-w-5xl mx-auto"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      {/* Search Type Tabs */}
      <div className="flex border-b mb-6">
        <button
          className={`pb-3 px-6 font-medium text-sm ${searchType === 'flight' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
          onClick={() => setSearchType('flight')}
        >
          <div className="flex items-center">
            <PaperAirplaneIcon className="h-4 w-4 mr-2" />
            Vé máy bay
          </div>
        </button>
        <button
          className={`pb-3 px-6 font-medium text-sm ${searchType === 'hotel' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
          onClick={() => setSearchType('hotel')}
        >
          <div className="flex items-center">
            <BuildingOfficeIcon className="h-4 w-4 mr-2" />
            Khách sạn
          </div>
        </button>
        <button
          className={`pb-3 px-6 font-medium text-sm ${searchType === 'tour' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
          onClick={() => setSearchType('tour')}
        >
          <div className="flex items-center">
            <GlobeAsiaAustraliaIcon className="h-4 w-4 mr-2" />
            Tour du lịch
          </div>
        </button>
      </div>
      
      {searchType === 'flight' && (
        <form onSubmit={handleSearch}>
          {/* Trip Type Selection - only show if needed */}
          {showTripType && (
            <div className="mb-4">
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="tripType"
                    value="roundtrip"
                    checked={tripType === 'roundtrip'}
                    onChange={() => setTripType('roundtrip')}
                    className="form-radio h-4 w-4 text-blue-600"
                  />
                  <span className="ml-2 text-sm text-gray-700">Khứ hồi</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="tripType"
                    value="oneway"
                    checked={tripType === 'oneway'}
                    onChange={() => setTripType('oneway')}
                    className="form-radio h-4 w-4 text-blue-600"
                  />
                  <span className="ml-2 text-sm text-gray-700">Một chiều</span>
                </label>
              </div>
            </div>
          )}

          {/* Origin and Destination */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Origin */}
            <div className="relative" ref={originRef}>
              <div className="relative">
                <MapPinIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="Điểm đi"
                  value={origin}
                  onChange={handleOriginSearch}
                  onClick={() => setShowOriginSuggestions(true)}
                  autoComplete="off"
                />
              </div>
              {showOriginSuggestions && (
                <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {getFilteredOriginResults().map((airport) => (
                    <div
                      key={airport.code}
                      className={`p-3 hover:bg-gray-100 cursor-pointer ${isOriginSelected(airport) ? 'bg-blue-50' : ''}`}
                      onClick={() => selectOriginAirport(airport)}
                    >
                      <div className="font-medium">{airport.city} ({airport.code})</div>
                      <div className="text-xs text-gray-500">{airport.name}, {airport.country}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Destination */}
            <div className="relative" ref={destinationRef}>
              <div className="relative">
                <MapPinIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="Điểm đến"
                  value={destination}
                  onChange={handleDestinationSearch}
                  onClick={() => setShowDestinationSuggestions(true)}
                  autoComplete="off"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500 hover:text-blue-700"
                  onClick={swapAirports}
                >
                  <ArrowPathIcon className="h-5 w-5" />
                </button>
              </div>
              {showDestinationSuggestions && (
                <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {getFilteredDestinationResults().map((airport) => (
                    <div
                      key={airport.code}
                      className={`p-3 hover:bg-gray-100 cursor-pointer ${isDestinationSelected(airport) ? 'bg-blue-50' : ''}`}
                      onClick={() => selectDestinationAirport(airport)}
                    >
                      <div className="font-medium">{airport.city} ({airport.code})</div>
                      <div className="text-xs text-gray-500">{airport.name}, {airport.country}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Dates & Passengers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="md:col-span-2">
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
            
            {/* Flight Passengers dropdown */}
            <div className="relative" ref={flightPassengersRef}>
              <div
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer flex justify-between items-center"
                onClick={() => toggleDropdown('flightPassengers')}
              >
                <div className="flex items-center">
                  <UserGroupIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <span>{getTotalPassengers()}</span>
                </div>
                <ChevronDownIcon className={`h-4 w-4 transition-transform ${openDropdown === 'flightPassengers' ? 'rotate-180' : ''}`} />
              </div>
              
              {/* Passengers dropdown */}
              {openDropdown === 'flightPassengers' && (
                <div className="absolute z-30 w-72 mt-1 right-0 bg-white border border-gray-200 rounded-md shadow-lg p-4">
                  {/* Adults */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-medium">Người lớn</div>
                      <div className="text-xs text-gray-500">Từ 12 tuổi trở lên</div>
                    </div>
                    <div className="flex items-center">
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${passengers.adults <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handlePassengerChange('adults', passengers.adults - 1)}
                        disabled={passengers.adults <= 1}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{passengers.adults}</span>
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${passengers.adults + passengers.children + passengers.infants >= 9 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handlePassengerChange('adults', passengers.adults + 1)}
                        disabled={passengers.adults + passengers.children + passengers.infants >= 9}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  {/* Children */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-medium">Trẻ em</div>
                      <div className="text-xs text-gray-500">Từ 2 - 11 tuổi</div>
                    </div>
                    <div className="flex items-center">
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${passengers.children <= 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handlePassengerChange('children', passengers.children - 1)}
                        disabled={passengers.children <= 0}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{passengers.children}</span>
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${passengers.adults + passengers.children + passengers.infants >= 9 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handlePassengerChange('children', passengers.children + 1)}
                        disabled={passengers.adults + passengers.children + passengers.infants >= 9}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  {/* Infants */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Em bé</div>
                      <div className="text-xs text-gray-500">Dưới 2 tuổi</div>
                    </div>
                    <div className="flex items-center">
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${passengers.infants <= 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handlePassengerChange('infants', passengers.infants - 1)}
                        disabled={passengers.infants <= 0}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{passengers.infants}</span>
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${passengers.infants >= passengers.adults || passengers.adults + passengers.children + passengers.infants >= 9 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handlePassengerChange('infants', passengers.infants + 1)}
                        disabled={passengers.infants >= passengers.adults || passengers.adults + passengers.children + passengers.infants >= 9}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                      onClick={() => setOpenDropdown(null)}
                    >
                      Xác nhận
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Search Button */}
          <div className="flex justify-center">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all">
              <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
              Tìm chuyến bay
            </Button>
          </div>
        </form>
      )}
      
      {/* Hotel search form */}
      {searchType === 'hotel' && (
        <form onSubmit={handleSearch}>
          {/* Hotel location input */}
          <div className="mb-4" ref={hotelLocationRef}>
            <div className="relative">
              <MapPinIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Thành phố, địa điểm hoặc tên khách sạn"
                value={hotelLocation}
                onChange={handleHotelLocationSearch}
                onClick={() => setShowHotelLocationSuggestions(true)}
                autoComplete="off"
              />
            </div>
            {showHotelLocationSuggestions && (
              <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {getFilteredHotelLocations().map((location) => (
                  <div
                    key={location.code}
                    className={`p-3 hover:bg-gray-100 cursor-pointer ${isHotelLocationSelected(location) ? 'bg-blue-50' : ''}`}
                    onClick={() => selectHotelLocation(location)}
                  >
                    <div className="font-medium">{location.city}, {location.country}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Check-in/check-out dates */}
            <div>
              <DateRangePicker 
                mode="range"
                startDate={checkInDate}
                endDate={checkOutDate}
                onChange={handleHotelDateChange}
                minDate={new Date()}
                startPlaceholder="Nhận phòng"
                endPlaceholder="Trả phòng"
              />
            </div>
            
            {/* Rooms & Guests */}
            <div className="relative" ref={hotelPassengersRef}>
              <div
                className="w-full pl-10 pr-4 py-3 border rounded-lg cursor-pointer flex justify-between items-center"
                onClick={() => toggleDropdown('hotelPassengers')}
              >
                <div className="flex items-center">
                  <UsersIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <span>{`${rooms} phòng, ${guests} khách`}</span>
                </div>
                <ChevronDownIcon className={`h-4 w-4 transition-transform ${openDropdown === 'hotelPassengers' ? 'rotate-180' : ''}`} />
              </div>
              
              {openDropdown === 'hotelPassengers' && (
                <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-4">
                  {/* Rooms */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-medium">Phòng</div>
                    </div>
                    <div className="flex items-center">
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${rooms <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handleRoomChange(-1)}
                        disabled={rooms <= 1}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{rooms}</span>
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${rooms >= 5 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handleRoomChange(1)}
                        disabled={rooms >= 5}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  {/* Guests */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Số khách</div>
                    </div>
                    <div className="flex items-center">
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${guests <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handleGuestChange(-1)}
                        disabled={guests <= 1}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{guests}</span>
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${guests >= 10 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handleGuestChange(1)}
                        disabled={guests >= 10}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                      onClick={() => setOpenDropdown(null)}
                    >
                      Xác nhận
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Search button */}
          <div className="flex justify-center">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all">
              <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
              Tìm khách sạn
            </Button>
          </div>
        </form>
      )}
      
      {/* Tour search form */}
      {searchType === 'tour' && (
        <form onSubmit={handleSearch}>
          {/* Tour destination input */}
          <div className="mb-4" ref={tourDestinationRef}>
            <div className="relative">
              <MapPinIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Bạn muốn du lịch đến đâu?"
                value={tourDestination}
                onChange={handleTourDestinationSearch}
                onClick={() => setShowTourDestinationSuggestions(true)}
                autoComplete="off"
              />
            </div>
            {showTourDestinationSuggestions && (
              <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {getFilteredTourDestinations().map((destination) => (
                  <div
                    key={destination.code}
                    className={`p-3 hover:bg-gray-100 cursor-pointer ${isTourDestinationSelected(destination) ? 'bg-blue-50' : ''}`}
                    onClick={() => selectTourDestination(destination)}
                  >
                    <div className="font-medium">{destination.city}, {destination.country}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Tour dates */}
            <div>
              <DateRangePicker 
                mode="range"
                startDate={tourStartDate}
                endDate={tourEndDate}
                onChange={handleTourDateChange}
                minDate={new Date()}
                startPlaceholder="Ngày bắt đầu"
                endPlaceholder="Ngày kết thúc"
              />
            </div>
            
            {/* Travelers */}
            <div className="relative" ref={tourPassengersRef}>
              <div
                className="w-full pl-10 pr-4 py-3 border rounded-lg cursor-pointer flex justify-between items-center"
                onClick={() => toggleDropdown('tourPassengers')}
              >
                <div className="flex items-center">
                  <UserGroupIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <span>{`${tourTravelers} du khách`}</span>
                </div>
                <ChevronDownIcon className={`h-4 w-4 transition-transform ${openDropdown === 'tourPassengers' ? 'rotate-180' : ''}`} />
              </div>
              
              {openDropdown === 'tourPassengers' && (
                <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Du khách</div>
                    </div>
                    <div className="flex items-center">
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${tourTravelers <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handleTravelersChange(-1)}
                        disabled={tourTravelers <= 1}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{tourTravelers}</span>
                      <button
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${tourTravelers >= 20 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                        onClick={() => handleTravelersChange(1)}
                        disabled={tourTravelers >= 20}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                      onClick={() => setOpenDropdown(null)}
                    >
                      Xác nhận
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Search button */}
          <div className="flex justify-center">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all">
              <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
              Tìm tour
            </Button>
          </div>
        </form>
      )}
    </motion.div>
  );
};

export default SearchForm;
