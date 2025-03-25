import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { NextPage } from 'next';
import Image from 'next/image';
import { format, parseISO, addHours } from 'date-fns';
import { 
  AdjustmentsHorizontalIcon, 
  CalendarDaysIcon,
  UserGroupIcon,
  PaperAirplaneIcon,
  ArrowPathIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import BackToTop from '@/components/atoms/BackToTop';
import Button from '@/components/atoms/Button';
import { airlines } from '@/config/site';
import SearchForm from '@/components/molecules/SearchForm';

// Interfaces for search data
interface SearchPassengers {
  adults: number;
  children: number;
  infants: number;
}

interface SearchData {
  searchType: 'flight' | 'hotel' | 'tour';
  tripType: 'roundtrip' | 'oneway';
  origin: string;
  destination: string;
  departDate: string;
  returnDate?: string;
  passengers: SearchPassengers;
}

// Interfaces for flight data
interface Airline {
  id: string;
  name: string;
  logo: string;
}

interface StopDetail {
  airport: string;
  duration: number;
}

interface Flight {
  id: string;
  airline: Airline;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: number;
  price: number;
  stops: number;
  seatsAvailable: number;
  stopDetails: StopDetail[];
}

// Interface for filter state
interface FlightFilters {
  airlines: string[];
  maxPrice: number;
  stops: number[];
  departureTime: string[];
}

// Dữ liệu mẫu cho chuyến bay
const generateFlights = (date: string, origin: string, destination: string, count = 10): Flight[] => {
  const flights: Flight[] = [];
  const originCode = origin.includes('(') 
    ? origin.substring(origin.lastIndexOf('(') + 1, origin.lastIndexOf(')')) 
    : origin;
  const destinationCode = destination.includes('(')
    ? destination.substring(destination.lastIndexOf('(') + 1, destination.lastIndexOf(')'))
    : destination;
  
  for (let i = 0; i < count; i++) {
    const departureHour = 6 + Math.floor(Math.random() * 15); // 6 AM to 9 PM
    const departureTime = new Date(`${date}T${departureHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}:00`);
    const duration = 60 + Math.floor(Math.random() * 300); // 1 to 6 hours
    const arrivalTime = addHours(departureTime, Math.floor(duration / 60));
    const price = 500000 + Math.floor(Math.random() * 3000000); // 500k to 3.5M VND
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const flightNumber = `${airline.id}${100 + Math.floor(Math.random() * 900)}`;
    const stops = Math.floor(Math.random() * 2); // 0, 1 stops
    
    flights.push({
      id: `flight-${i}`,
      airline,
      flightNumber,
      origin: originCode,
      destination: destinationCode,
      departureTime: departureTime.toISOString(),
      arrivalTime: arrivalTime.toISOString(),
      duration,
      price,
      stops,
      seatsAvailable: 5 + Math.floor(Math.random() * 15),
      stopDetails: stops ? [{
        airport: ['HKG', 'BKK', 'KUL'][Math.floor(Math.random() * 3)],
        duration: 45 + Math.floor(Math.random() * 75)
      }] : [],
    });
  }
  
  return flights;
};

// Format thời gian hh:mm
const formatTime = (dateString: string) => {
  return format(parseISO(dateString), 'HH:mm');
};

// Format thời gian bay từ phút sang giờ:phút
const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

const SearchResultsPage: NextPage = () => {
  const router = useRouter();
  const { data } = router.query;
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FlightFilters>({
    airlines: [],
    maxPrice: 5000000,
    stops: [],
    departureTime: [],
  });
  const [filteredFlights, setFilteredFlights] = useState<Flight[]>([]);
  const [sortOption, setSortOption] = useState<'price' | 'duration' | 'departure' | 'arrival'>('price');
  const [isFilterMobileOpen, setIsFilterMobileOpen] = useState(false);

  useEffect(() => {
    if (data) {
      try {
        const parsedData = JSON.parse(data as string) as SearchData;
        setSearchData(parsedData);
        
        // Giả lập API call
        setTimeout(() => {
          const generatedFlights = generateFlights(
            parsedData.departDate,
            parsedData.origin,
            parsedData.destination,
            15
          );
          setFlights(generatedFlights);
          setFilteredFlights(generatedFlights);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error parsing search data:', error);
        router.push('/');
      }
    }
  }, [data, router]);

  // Xử lý filters
  const handleAirlineFilter = (airlineId: string) => {
    const newAirlines = filters.airlines.includes(airlineId)
      ? filters.airlines.filter(id => id !== airlineId)
      : [...filters.airlines, airlineId];
    
    setFilters({
      ...filters,
      airlines: newAirlines
    });
  };

  const handleStopFilter = (stops: number) => {
    const newStops = filters.stops.includes(stops)
      ? filters.stops.filter(s => s !== stops)
      : [...filters.stops, stops];
    
    setFilters({
      ...filters,
      stops: newStops
    });
  };

  const handleDepartureTimeFilter = (timeSlot: string) => {
    const newDepartureTimes = filters.departureTime.includes(timeSlot)
      ? filters.departureTime.filter(t => t !== timeSlot)
      : [...filters.departureTime, timeSlot];
    
    setFilters({
      ...filters,
      departureTime: newDepartureTimes
    });
  };

  const handlePriceRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({
      ...filters,
      maxPrice: parseInt(e.target.value)
    });
  };

  // Apply filters
  useEffect(() => {
    if (flights.length > 0) {
      let result = [...flights];
      
      // Filter by airlines
      if (filters.airlines.length > 0) {
        result = result.filter(flight => filters.airlines.includes(flight.airline.id));
      }
      
      // Filter by stops
      if (filters.stops.length > 0) {
        result = result.filter(flight => filters.stops.includes(flight.stops));
      }
      
      // Filter by price
      result = result.filter(flight => flight.price <= filters.maxPrice);
      
      // Filter by departure time
      if (filters.departureTime.length > 0) {
        result = result.filter(flight => {
          const hour = new Date(flight.departureTime).getHours();
          
          return filters.departureTime.some(timeSlot => {
            switch (timeSlot) {
              case 'morning': return hour >= 5 && hour < 12;
              case 'afternoon': return hour >= 12 && hour < 18;
              case 'evening': return hour >= 18 && hour < 24;
              case 'night': return hour >= 0 && hour < 5;
              default: return false;
            }
          });
        });
      }
      
      // Sort results
      result = sortFlights(result, sortOption);
      
      setFilteredFlights(result);
    }
  }, [flights, filters, sortOption]);

  // Sorting function
  const sortFlights = (flightsToSort: Flight[], option: string): Flight[] => {
    const sorted = [...flightsToSort];
    
    switch (option) {
      case 'price':
        return sorted.sort((a, b) => a.price - b.price);
      case 'duration':
        return sorted.sort((a, b) => a.duration - b.duration);
      case 'departure':
        return sorted.sort((a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime());
      case 'arrival':
        return sorted.sort((a, b) => new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime());
      default:
        return sorted;
    }
  };

  // Format currency
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  // Handling to clear all filters
  const clearAllFilters = () => {
    setFilters({
      airlines: [],
      maxPrice: 5000000,
      stops: [],
      departureTime: [],
    });
  };

  if (loading || !searchData) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Đang tìm kiếm chuyến bay phù hợp cho bạn...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Search Form with Trip Type Selection */}
          {!loading && searchData && (
            <div className="mb-6">
              <SearchForm showTripType={true} />
            </div>
          )}
          
          {/* Search summary */}
          {searchData && (
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex flex-wrap items-center justify-between">
                <div className="flex items-center mb-2 md:mb-0">
                  <PaperAirplaneIcon className="h-5 w-5 text-blue-500 mr-2 rotate-45" />
                  <div>
                    <h2 className="text-lg font-semibold">
                      {searchData.origin} {searchData.tripType === 'roundtrip' ? '↔' : '→'} {searchData.destination}
                    </h2>
                    <div className="text-sm text-gray-500 flex flex-wrap items-center">
                      <span className="flex items-center mr-4">
                        <CalendarDaysIcon className="h-4 w-4 mr-1" />
                        {format(parseISO(searchData.departDate), 'dd/MM/yyyy')}
                        {searchData.tripType === 'roundtrip' && searchData.returnDate && ` - ${format(parseISO(searchData.returnDate), 'dd/MM/yyyy')}`}
                      </span>
                      <span className="flex items-center">
                        <UserGroupIcon className="h-4 w-4 mr-1" />
                        {searchData.passengers.adults} người lớn
                        {searchData.passengers.children > 0 && `, ${searchData.passengers.children} trẻ em`}
                        {searchData.passengers.infants > 0 && `, ${searchData.passengers.infants} em bé`}
                      </span>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => router.push('/')}
                >
                  Thay đổi tìm kiếm
                </Button>
              </div>
            </div>
          )}
          
          {/* Mobile filter button */}
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setIsFilterMobileOpen(true)}
              className="w-full bg-white text-gray-700 border border-gray-300 rounded-md px-4 py-2 shadow-sm flex items-center justify-center"
            >
              <AdjustmentsHorizontalIcon className="h-5 w-5 mr-2" />
              Lọc kết quả ({filteredFlights.length})
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters - Desktop */}
            <div className="lg:col-span-1 hidden lg:block">
              <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Bộ lọc tìm kiếm</h3>
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Xóa bộ lọc
                  </button>
                </div>
                
                {/* Airlines filter */}
                <div className="mb-6">
                  <h4 className="font-medium mb-2">Hãng hàng không</h4>
                  <div className="space-y-2">
                    {airlines.map((airline) => (
                      <label key={airline.id} className="flex items-center">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600 rounded"
                          checked={filters.airlines.includes(airline.id)}
                          onChange={() => handleAirlineFilter(airline.id)}
                        />
                        <span className="ml-2 text-sm">{airline.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Price filter */}
                <div className="mb-6">
                  <h4 className="font-medium mb-2">Giá vé</h4>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">{formatCurrency(0)}</span>
                    <span className="text-sm">{formatCurrency(filters.maxPrice)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5000000"
                    step="100000"
                    value={filters.maxPrice}
                    onChange={handlePriceRangeChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                
                {/* Stops filter */}
                <div className="mb-6">
                  <h4 className="font-medium mb-2">Điểm dừng</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox h-4 w-4 text-blue-600 rounded"
                        checked={filters.stops.includes(0)}
                        onChange={() => handleStopFilter(0)}
                      />
                      <span className="ml-2 text-sm">Bay thẳng</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox h-4 w-4 text-blue-600 rounded"
                        checked={filters.stops.includes(1)}
                        onChange={() => handleStopFilter(1)}
                      />
                      <span className="ml-2 text-sm">1 điểm dừng</span>
                    </label>
                  </div>
                </div>
                
                {/* Departure time filter */}
                <div className="mb-6">
                  <h4 className="font-medium mb-2">Giờ khởi hành</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox h-4 w-4 text-blue-600 rounded"
                        checked={filters.departureTime.includes('morning')}
                        onChange={() => handleDepartureTimeFilter('morning')}
                      />
                      <span className="ml-2 text-sm">Sáng (05:00 - 11:59)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox h-4 w-4 text-blue-600 rounded"
                        checked={filters.departureTime.includes('afternoon')}
                        onChange={() => handleDepartureTimeFilter('afternoon')}
                      />
                      <span className="ml-2 text-sm">Chiều (12:00 - 17:59)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox h-4 w-4 text-blue-600 rounded"
                        checked={filters.departureTime.includes('evening')}
                        onChange={() => handleDepartureTimeFilter('evening')}
                      />
                      <span className="ml-2 text-sm">Tối (18:00 - 23:59)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox h-4 w-4 text-blue-600 rounded"
                        checked={filters.departureTime.includes('night')}
                        onChange={() => handleDepartureTimeFilter('night')}
                      />
                      <span className="ml-2 text-sm">Đêm (00:00 - 04:59)</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mobile filters */}
            {isFilterMobileOpen && (
              <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
                <div className="bg-white w-full max-w-xs h-full overflow-y-auto p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold">Bộ lọc tìm kiếm</h3>
                    <button
                      onClick={() => setIsFilterMobileOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <XMarkIcon className="h-6 w-6" />
                    </button>
                  </div>
                  
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-blue-600 hover:text-blue-800 mb-4 block"
                  >
                    Xóa bộ lọc
                  </button>
                  
                  {/* Airlines filter */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">Hãng hàng không</h4>
                    <div className="space-y-2">
                      {airlines.map((airline) => (
                        <label key={airline.id} className="flex items-center">
                          <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 text-blue-600 rounded"
                            checked={filters.airlines.includes(airline.id)}
                            onChange={() => handleAirlineFilter(airline.id)}
                          />
                          <span className="ml-2 text-sm">{airline.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  {/* Price filter */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">Giá vé: {formatCurrency(filters.maxPrice)}</h4>
                    <input
                      type="range"
                      min="0"
                      max="5000000"
                      step="100000"
                      value={filters.maxPrice}
                      onChange={handlePriceRangeChange}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  
                  {/* Other filters similar to desktop */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">Điểm dừng</h4>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600 rounded"
                          checked={filters.stops.includes(0)}
                          onChange={() => handleStopFilter(0)}
                        />
                        <span className="ml-2 text-sm">Bay thẳng</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600 rounded"
                          checked={filters.stops.includes(1)}
                          onChange={() => handleStopFilter(1)}
                        />
                        <span className="ml-2 text-sm">1 điểm dừng</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">Giờ khởi hành</h4>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600 rounded"
                          checked={filters.departureTime.includes('morning')}
                          onChange={() => handleDepartureTimeFilter('morning')}
                        />
                        <span className="ml-2 text-sm">Sáng (05:00 - 11:59)</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600 rounded"
                          checked={filters.departureTime.includes('afternoon')}
                          onChange={() => handleDepartureTimeFilter('afternoon')}
                        />
                        <span className="ml-2 text-sm">Chiều (12:00 - 17:59)</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600 rounded"
                          checked={filters.departureTime.includes('evening')}
                          onChange={() => handleDepartureTimeFilter('evening')}
                        />
                        <span className="ml-2 text-sm">Tối (18:00 - 23:59)</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600 rounded"
                          checked={filters.departureTime.includes('night')}
                          onChange={() => handleDepartureTimeFilter('night')}
                        />
                        <span className="ml-2 text-sm">Đêm (00:00 - 04:59)</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-4">
                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => setIsFilterMobileOpen(false)}
                    >
                      Áp dụng ({filteredFlights.length} kết quả)
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Results */}
            <div className="lg:col-span-3">
              {/* Sorting options */}
              <div className="bg-white rounded-lg shadow-md p-4 mb-4 flex flex-wrap items-center justify-between">
                <div className="flex items-center mb-2 sm:mb-0">
                  <span className="text-gray-600 mr-2">Sắp xếp theo:</span>
                  <select
                    className="border-0 bg-transparent focus:ring-0 text-gray-800 font-medium cursor-pointer"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as 'price' | 'duration' | 'departure' | 'arrival')}
                  >
                    <option value="price">Giá (Thấp - Cao)</option>
                    <option value="duration">Thời gian bay (Ngắn nhất)</option>
                    <option value="departure">Giờ khởi hành (Sớm nhất)</option>
                    <option value="arrival">Giờ đến (Sớm nhất)</option>
                  </select>
                </div>
                <div className="text-gray-600">
                  Hiển thị {filteredFlights.length} kết quả
                </div>
              </div>

              {/* Flight list */}
              {filteredFlights.length > 0 ? (
                <div className="space-y-4">
                  {filteredFlights.map((flight) => (
                    <div 
                      key={flight.id} 
                      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row md:items-center">
                        {/* Airline info */}
                        <div className="md:w-1/5 mb-3 md:mb-0 flex flex-col items-center">
                          <div className="h-10 w-10 relative mb-1">
                            {flight.airline.logo ? (
                              <Image 
                                src={flight.airline.logo} 
                                alt={flight.airline.name}
                                fill
                                className="object-contain"
                              />
                            ) : (
                              <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                                <PaperAirplaneIcon className="h-6 w-6 text-gray-500" />
                              </div>
                            )}
                          </div>
                          <div className="text-center">
                            <div className="font-medium">{flight.airline.name}</div>
                            <div className="text-xs text-gray-500">{flight.flightNumber}</div>
                          </div>
                        </div>
                        
                        {/* Flight info */}
                        <div className="md:w-3/5 flex items-center justify-between">
                          {/* Departure */}
                          <div className="text-center">
                            <div className="text-xl font-bold">{formatTime(flight.departureTime)}</div>
                            <div className="text-sm text-gray-500">{flight.origin}</div>
                          </div>
                          
                          {/* Duration & Stops */}
                          <div className="flex flex-col items-center px-3">
                            <div className="text-xs text-gray-500 mb-1">
                              {formatDuration(flight.duration)}
                            </div>
                            <div className="relative w-24 md:w-32 h-px bg-gray-300">
                              {flight.stops > 0 && (
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full" />
                              )}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {flight.stops === 0 ? 'Bay thẳng' : `${flight.stops} điểm dừng`}
                            </div>
                            {flight.stops > 0 && (
                              <div className="text-xs text-gray-500">{flight.stopDetails[0].airport} ({formatDuration(flight.stopDetails[0].duration)})</div>
                            )}
                          </div>
                          
                          {/* Arrival */}
                          <div className="text-center">
                            <div className="text-xl font-bold">{formatTime(flight.arrivalTime)}</div>
                            <div className="text-sm text-gray-500">{flight.destination}</div>
                          </div>
                        </div>
                        
                        {/* Price & Book */}
                        <div className="md:w-1/5 mt-4 md:mt-0 text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-2">
                            {formatCurrency(flight.price)}
                          </div>
                          <Button variant="primary" size="sm" className="w-full">
                            Chọn
                          </Button>
                          <div className="text-xs text-green-600 mt-1">
                            Còn {flight.seatsAvailable} chỗ
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-700 mb-2">Không tìm thấy chuyến bay</h3>
                  <p className="text-gray-500">
                    Không có chuyến bay nào phù hợp với các tiêu chí tìm kiếm của bạn. Vui lòng thử lại với các bộ lọc khác.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Xóa bộ lọc và thử lại
                  </button>
                </div>
              )}

              {/* Return flight notice if roundtrip */}
              {searchData.tripType === 'roundtrip' && searchData.returnDate && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6 text-center">
                  <div className="flex items-center justify-center text-blue-600 mb-3">
                    <ArrowPathIcon className="h-5 w-5 mr-2" />
                    <h3 className="font-medium">Chuyến bay khứ hồi</h3>
                  </div>
                  <p className="text-gray-600">
                    Sau khi chọn chuyến bay đi từ {searchData.origin} đến {searchData.destination}, 
                    bạn sẽ được chuyển đến để chọn chuyến bay về từ {searchData.destination} đến {searchData.origin} vào ngày {format(parseISO(searchData.returnDate), 'dd/MM/yyyy')}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      <BackToTop />
    </div>
  );
};

export default SearchResultsPage;
