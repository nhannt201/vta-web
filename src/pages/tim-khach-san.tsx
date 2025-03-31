import React, { useState, useEffect } from 'react';
import { mockData } from '@/data/mockData';
import { HotelContent } from '@/types/content';
import { useRouter } from 'next/router';
import { MagnifyingGlassIcon, AdjustmentsHorizontalIcon, XMarkIcon, StarIcon } from '@heroicons/react/24/outline';

const HotelSearchPage = () => {
  const router = useRouter();
  const { location, checkIn, checkOut, rooms, guests } = router.query; 
  
  // States
  const [searchTerm, setSearchTerm] = useState(location as string || location || '');
  const [filters, setFilters] = useState({
    stars: [] as number[],
    amenities: [] as string[],
    priceRange: [0, 10000000] as [number, number],
    sortByPrice: 'asc' as 'asc' | 'desc',
  });
  const [showFilters, setShowFilters] = useState(false);
  
  // Get all hotels
  const hotels = mockData.filter((item) => item.contentType === 'hotel') as HotelContent[];
  
  // Extract all unique amenities for filters
  const allAmenities = Array.from(new Set(hotels.flatMap(hotel => hotel.amenities)));
  
  // Price range info
  const minPrice = Math.min(...hotels.map(hotel => hotel.priceRange.min));
  const maxPrice = Math.max(...hotels.map(hotel => hotel.priceRange.max));
  
  useEffect(() => {
    if (location) {
      setSearchTerm(location as string);
    }
    
    // Set initial price range
    setFilters(prev => ({
      ...prev,
      priceRange: [minPrice, maxPrice]
    }));
  }, [location, minPrice, maxPrice]);
  
  // Filtering logic
  const filteredHotels = hotels.filter((hotel) => {
    // Search term filtering (keywords, location, title)
    if (searchTerm) {
      const searchTerms = searchTerm.toLowerCase().split(',').map(term => term.trim());
      const matchesSearch = searchTerms.some(term => {
        return (
          hotel.keywords.some(keyword => keyword.toLowerCase().includes(term)) ||
          hotel.location.toLowerCase().includes(term) ||
          hotel.title.toLowerCase().includes(term) ||
          hotel.description.toLowerCase().includes(term)
        );
      });
      
      if (!matchesSearch) return false;
    }
    
    // Star rating filter
    if (filters.stars.length > 0 && !filters.stars.includes(hotel.starHotel)) {
      return false;
    }
    
    // Amenities filter
    if (filters.amenities.length > 0 && !filters.amenities.every(amenity => hotel.amenities.includes(amenity))) {
      return false;
    }
    
    // Price range filter
    if (
      hotel.priceRange.min > filters.priceRange[1] ||
      hotel.priceRange.max < filters.priceRange[0]
    ) {
      return false;
    }
    
    return true;
  });
  
  // Sort hotels
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    if (filters.sortByPrice === 'asc') {
      return a.priceRange.min - b.priceRange.min;
    }
    return b.priceRange.min - a.priceRange.min;
  });
  
  // Toggle star filter
  const toggleStarFilter = (star: number) => {
    setFilters(prev => {
      const newStars = prev.stars.includes(star)
        ? prev.stars.filter(s => s !== star)
        : [...prev.stars, star];
      return { ...prev, stars: newStars };
    });
  };
  
  // Toggle amenity filter
  const toggleAmenityFilter = (amenity: string) => {
    setFilters(prev => {
      const newAmenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity];
      return { ...prev, amenities: newAmenities };
    });
  };
  
  // Handle price range change
  const handlePriceRangeChange = (index: number, value: number) => {
    setFilters(prev => {
      const newPriceRange = [...prev.priceRange] as [number, number];
      newPriceRange[index] = value;
      return { ...prev, priceRange: newPriceRange };
    });
  };
  
  // Reset all filters
  const resetFilters = () => {
    setFilters({
      stars: [],
      amenities: [],
      priceRange: [minPrice, maxPrice],
      sortByPrice: 'asc',
    });
    setSearchTerm('');
  };
  
  return (
    <div className="container mx-auto py-8 px-4 pt-24">
      <h1 className="text-2xl font-bold mb-6">Tìm khách sạn</h1>
      
      {/* Search bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            className="w-full px-4 py-2 pl-10 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tìm kiếm theo địa điểm, từ khóa (cách nhau bởi dấu phẩy)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          {searchTerm && (
            <button
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              onClick={() => setSearchTerm('')}
            >
              <XMarkIcon className="h-5 w-5 text-gray-400" />
            </button>
          )}
        </div>
      </div>
      
      <div className="lg:flex gap-6">
        {/* Filter sidebar */}
        <div className="lg:w-1/4 mb-6 lg:mb-0">
          <div className="bg-white p-4 rounded-lg border shadow-sm">
            <div className="mb-4 flex justify-between items-center">
              <h2 className="text-lg font-semibold flex items-center">
                <AdjustmentsHorizontalIcon className="h-5 w-5 mr-2" />
                Bộ lọc
              </h2>
              <button
                className="text-sm text-blue-500 hover:underline lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                {showFilters ? 'Ẩn bộ lọc' : 'Hiện bộ lọc'}
              </button>
              {(filters.stars.length > 0 || filters.amenities.length > 0 || 
                filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice) && (
                <button
                  className="text-sm text-red-500 hover:underline"
                  onClick={resetFilters}
                >
                  Xóa bộ lọc
                </button>
              )}
            </div>
            
            <div className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-6`}>
              {/* Star rating filter */}
              <div>
                <h3 className="font-medium mb-2">Hạng sao</h3>
                <div className="space-y-2">
                  {[3, 4, 5].map((star) => (
                    <div key={star} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`star-${star}`}
                        checked={filters.stars.includes(star)}
                        onChange={() => toggleStarFilter(star)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor={`star-${star}`} className="ml-2 text-sm text-gray-700 flex items-center">
                        {star} sao
                        <div className="flex ml-1">
                          {[...Array(star)].map((_, i) => (
                            <StarIcon key={i} className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Amenities filter */}
              <div>
                <h3 className="font-medium mb-2">Tiện ích</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                  {allAmenities.map((amenity) => (
                    <div key={amenity} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`amenity-${amenity}`}
                        checked={filters.amenities.includes(amenity)}
                        onChange={() => toggleAmenityFilter(amenity)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor={`amenity-${amenity}`} className="ml-2 text-sm text-gray-700">
                        {amenity}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Price range filter */}
              <div>
                <h3 className="font-medium mb-2">Khoảng giá</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-gray-700">
                    <span>{filters.priceRange[0].toLocaleString()}₫</span>
                    <span>{filters.priceRange[1].toLocaleString()}₫</span>
                  </div>
                  <div className="flex gap-4 items-center">
                    <input
                      type="range"
                      min={minPrice}
                      max={maxPrice}
                      step={100000}
                      value={filters.priceRange[0]}
                      onChange={(e) => handlePriceRangeChange(0, Number(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                    <input
                      type="range"
                      min={minPrice}
                      max={maxPrice}
                      step={100000}
                      value={filters.priceRange[1]}
                      onChange={(e) => handlePriceRangeChange(1, Number(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              {/* Sort */}
              <div>
                <h3 className="font-medium mb-2">Sắp xếp theo giá</h3>
                <select
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  value={filters.sortByPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, sortByPrice: e.target.value as 'asc' | 'desc' }))}
                >
                  <option value="asc">Giá: Thấp đến cao</option>
                  <option value="desc">Giá: Cao đến thấp</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        {/* Hotel list */}
        <div className="lg:w-3/4">
          <div className="mb-4 flex justify-between items-center">
            <p className="text-gray-600">Tìm thấy {sortedHotels.length} khách sạn</p>
          </div>
          
          {sortedHotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedHotels.map((hotel) => (
                <div key={hotel.id} className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img 
                    src={hotel.rooms[0].image} 
                    alt={hotel.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold line-clamp-1">{hotel.title}</h3>
                      <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                        {hotel.starHotel} sao
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{hotel.location}</p>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{hotel.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {hotel.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                          {amenity}
                        </span>
                      ))}
                      {hotel.amenities.length > 3 && (
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                          +{hotel.amenities.length - 3}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-gray-600 text-sm">Giá từ</p>
                        <p className="text-lg font-bold text-blue-700">{hotel.priceRange.min.toLocaleString()}₫</p>
                      </div>
                      <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
                        onClick={() => router.push(`/${hotel.slug.join('/')}?checkIn=${checkIn || ''}&checkOut=${checkOut || ''}&rooms=${rooms || ''}&guests=${guests || ''}`)}
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-gray-50 rounded-lg">
              <p className="text-gray-500">Không tìm thấy khách sạn phù hợp với bộ lọc</p>
              <button
                className="mt-2 text-blue-500 hover:underline"
                onClick={resetFilters}
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotelSearchPage;
