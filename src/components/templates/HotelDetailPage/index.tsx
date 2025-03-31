import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { HotelContent } from '@/types/content';
import ImageGallery from './ImageGallery';
import HotelInfo from './HotelInfo';
import BookingForm from './BookingForm';
import RoomList from './RoomList';
import HotelPolicies from './HotelPolicies';
import { StarIcon, MapPinIcon, CheckCircleIcon } from '@heroicons/react/24/solid';

interface HotelDetailPageProps {
  content: HotelContent;  
}

function HotelDetailPage({ content }: HotelDetailPageProps) {
  const router = useRouter();
  const { checkIn, checkOut, rooms: roomsQuery, guests: guestsQuery } = router.query;
  
  // State for image gallery
  const allImages = [content.rooms[0].image, ...content.rooms.map(room => room.image)];
  
  // State for booking
  const [checkInDate, setCheckInDate] = useState<string>(checkIn as string || '');
  const [checkOutDate, setCheckOutDate] = useState<string>(checkOut as string || '');
  const [roomCount, setRoomCount] = useState(Number(roomsQuery) || 1);
  const [guestCount, setGuestCount] = useState(Number(guestsQuery) || 1);
  
  // Tracking previous values to detect changes
  const [prevParams, setPrevParams] = useState({
    checkIn: checkIn as string || '',
    checkOut: checkOut as string || '',
    rooms: Number(roomsQuery) || 1,
    guests: Number(guestsQuery) || 1
  });
  
  // Effect to handle URL query parameters
  useEffect(() => {
    if (checkIn) setCheckInDate(checkIn as string);
    if (checkOut) setCheckOutDate(checkOut as string);
    if (roomsQuery) setRoomCount(Number(roomsQuery));
    if (guestsQuery) setGuestCount(Number(guestsQuery));
    
    setPrevParams({
      checkIn: checkIn as string || '',
      checkOut: checkOut as string || '',
      rooms: Number(roomsQuery) || 1,
      guests: Number(guestsQuery) || 1
    });
  }, [checkIn, checkOut, roomsQuery, guestsQuery]);
  
  // Update URL when booking params change and are not empty
  useEffect(() => {
    // Skip update if nothing has changed
    if (
      checkInDate === prevParams.checkIn &&
      checkOutDate === prevParams.checkOut &&
      roomCount === prevParams.rooms &&
      guestCount === prevParams.guests
    ) {
      return;
    }
    
    const currentPath = router.asPath.split('?')[0];
    const query = new URLSearchParams();
    let hasParams = false;
    
    if (checkInDate) {
      query.set('checkIn', checkInDate);
      hasParams = true;
    }
    if (checkOutDate) {
      query.set('checkOut', checkOutDate);
      hasParams = true;
    }
    if (roomCount !== 1) {
      query.set('rooms', roomCount.toString());
      hasParams = true;
    }
    if (guestCount !== 1) {
      query.set('guests', guestCount.toString());
      hasParams = true;
    }
    
    // Only update URL if we have params to add
    if (hasParams) {
      const queryString = query.toString();
      const newUrl = `${currentPath}${queryString ? `?${queryString}` : ''}`;
      
      // Replace the URL without refreshing the page
      router.replace(newUrl, undefined, { shallow: true });
    }
    
    // Update previous params
    setPrevParams({
      checkIn: checkInDate,
      checkOut: checkOutDate,
      rooms: roomCount,
      guests: guestCount
    });
  }, [checkInDate, checkOutDate, roomCount, guestCount, router, prevParams]);
  
  // Custom setters that update state
  const handleCheckInDateChange = (date: string) => {
    setCheckInDate(date);
  };
  
  const handleCheckOutDateChange = (date: string) => {
    setCheckOutDate(date);
  };
  
  const handleRoomCountChange = (count: number) => {
    setRoomCount(count);
  };
  
  const handleGuestCountChange = (count: number) => {
    setGuestCount(count);
  };

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb navigation */}
        <div className="mb-4 text-sm flex items-center text-gray-500">
          <a href="/" className="hover:text-blue-600">Trang chủ</a>
          <span className="mx-2">/</span>
          <a href="/tim-khach-san" className="hover:text-blue-600">Khách sạn</a>
          <span className="mx-2">/</span>
          <span className="text-gray-700">{content.title}</span>
        </div>
        
        {/* New layout with title and gallery side by side */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="w-full md:w-1/2">
            {/* Hotel title & basic info */}
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-1">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  {content.keywords[0]}
                </span>
                <div className="flex items-center">
                  {[...Array(content.starHotel)].map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4 text-yellow-400" />
                  ))}
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{content.title}</h1>
              <p className="flex items-center text-gray-600 mb-3">
                <MapPinIcon className="h-5 w-5 mr-1 text-red-500" />
                {content.location}
              </p>
              <p className="text-gray-700 line-clamp-3">{content.description}</p>
            </div>
            
            {/* Gallery */}
            <div className="rounded-lg overflow-hidden">
              <ImageGallery images={allImages} title={content.title} />
            </div>
          </div>
          
          {/* Booking form */}
          <div className="w-full md:w-1/2 flex">
            <BookingForm 
              priceRange={content.priceRange}
              checkInDate={checkInDate}
              setCheckInDate={handleCheckInDateChange}
              checkOutDate={checkOutDate}
              setCheckOutDate={handleCheckOutDateChange}
              roomCount={roomCount}
              setRoomCount={handleRoomCountChange}
              guestCount={guestCount}
              setGuestCount={handleGuestCountChange}
            />
          </div>
        </div>
        
        {/* Hotel overview */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Tổng quan</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{content.description}</p>
          
          <div className="border-t border-gray-200 pt-4 mt-4">
            <h3 className="font-medium mb-2">Tiện ích chính</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {content.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Room list */}
        <RoomList 
          rooms={content.rooms}
          hotelName={content.title}
          checkInDate={checkInDate}
          checkOutDate={checkOutDate}
          roomCount={roomCount}
          guestCount={guestCount}
        />
        
        {/* Policies section */}
        <HotelPolicies />
      </div>
    </div>
  );
}

export default HotelDetailPage;