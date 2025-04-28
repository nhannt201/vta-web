'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import { format, addDays } from 'date-fns';
import { formStyles } from '@/styles/formStyles';
import LocationInput from '@/components/molecules/LocationInput';
import Button from '@/components/atoms/Button';
import RoomsGuestPicker from '@/components/molecules/RoomsGuestPicker';

const HotelSearchForm: React.FC = () => {
  const router = useRouter();

  // Local state management instead of using SearchFormContext
  const [hotelLocation, setHotelLocation] = useState<string>('');
  const [checkInDate, setCheckInDate] = useState<Date>(new Date());
  const [checkOutDate, setCheckOutDate] = useState<Date>(
    addDays(new Date(), 2),
  );
  const [rooms, setRooms] = useState<number>(1);
  const [guests, setGuests] = useState<number>(2);

  // Handle date changes
  const handleHotelDateChange = (checkIn: Date, checkOut?: Date) => {
    setCheckInDate(checkIn);

    if (checkOut) {
      // Ensure checkout is at least one day after checkin
      const checkInDay = new Date(checkIn);
      checkInDay.setHours(0, 0, 0, 0);

      const checkOutDay = new Date(checkOut);
      checkOutDay.setHours(0, 0, 0, 0);

      if (checkInDay.getTime() === checkOutDay.getTime()) {
        const nextDay = new Date(checkIn);
        nextDay.setDate(nextDay.getDate() + 1);
        setCheckOutDate(nextDay);
      } else {
        setCheckOutDate(checkOut);
      }
    }
  };

  // Form submit handler - use URL string for navigation
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Navigate with query params in the URL
    const queryString = new URLSearchParams({
      q: hotelLocation,
      checkIn: format(checkInDate, 'yyyy-MM-dd'),
      checkOut: format(checkOutDate, 'yyyy-MM-dd'),
      rooms: rooms.toString(),
      guests: guests.toString(),
    }).toString();

    router.push(`/khach-san?${queryString}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col space-y-4">
      {/* Hotel location input with floating label */}
      <div>
        <LocationInput
          id="hotel-location"
          value={hotelLocation}
          onChange={setHotelLocation}
          placeholder="Thành phố, địa điểm hoặc tên khách sạn"
          labelText="Điểm đến"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 space-y-1">
        <div className="relative">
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

        {/* Rooms & Guests - use enhanced RoomsGuestPicker */}
        <div className="relative">
          <RoomsGuestPicker
            id="room-guest-picker"
            rooms={rooms}
            guests={guests}
            onRoomsChange={setRooms}
            onGuestsChange={setGuests}
            maxRooms={5}
            maxGuests={10}
            minGuests={1}
            immediateUpdate={true}
            labelText="Số phòng & khách"
          />
        </div>
      </div>

      <div className="flex justify-center">
        <Button type="submit" className={formStyles.searchButton}>
          <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          Tìm kiếm
        </Button>
      </div>
    </form>
  );
};

export default HotelSearchForm;
