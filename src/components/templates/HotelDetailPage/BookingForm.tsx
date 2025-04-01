import React, { useState, useEffect } from "react";
import {
  UserGroupIcon,
  InformationCircleIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import { formatDate, calculateNights } from "@/utils/dateUtils";
import RoomsGuestPicker from "@/components/molecules/RoomsGuestPicker";

interface BookingFormProps {
  priceRange: { min: number; max: number };
  checkInDate: string;
  setCheckInDate: (date: string) => void;
  checkOutDate: string;
  setCheckOutDate: (date: string) => void;
  roomCount: number;
  setRoomCount: (count: number) => void;
  guestCount: number;
  setGuestCount: (count: number) => void;
  maxGuestsPerRoom: number;
}

const BookingForm: React.FC<BookingFormProps> = ({
  priceRange,
  checkInDate,
  setCheckInDate,
  checkOutDate,
  setCheckOutDate,
  roomCount,
  setRoomCount,
  guestCount,
  setGuestCount,
  maxGuestsPerRoom,
}) => {
  // Hàm chuyển đổi format ngày từ ISO string sang Date object
  const parseDate = (dateString: string): Date => {
    return dateString ? new Date(dateString) : new Date();
  };

  // Handler cho DateRangePicker
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    // Convert to ISO string for consistent format
    const startDateStr = startDate.toISOString().split("T")[0];
    setCheckInDate(startDateStr);

    if (endDate) {
      const endDateStr = endDate.toISOString().split("T")[0];
      setCheckOutDate(endDateStr);
    }
  };

  // Calculate number of nights
  const nights = calculateNights(checkInDate, checkOutDate);

  return (
    <div className="h-full flex flex-col w-full">
      {/* Booking Form Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex-grow flex flex-col border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">Đặt phòng của bạn</h3>

        <div className="space-y-4">
          {/* Date picker */}
          <DateRangePicker
            mode="range"
            startDate={parseDate(checkInDate)}
            endDate={parseDate(checkOutDate)}
            onChange={handleDateChange}
            minDate={new Date()}
            startPlaceholder="Ngày đến"
            endPlaceholder="Ngày đi"
          />

          {/* Guest and Room selector - sử dụng RoomsGuestPicker component */}
          <RoomsGuestPicker
            rooms={roomCount}
            guests={guestCount}
            onRoomsChange={setRoomCount}
            onGuestsChange={setGuestCount}
            maxRooms={10}
            maxGuests={30}
            minGuests={1}
            placeholder="Khách & Phòng"
          />
        </div>

        {/* Booking button */}
        <div className="mt-auto pt-4">
          <a
            href="#rooms"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors shadow-sm flex items-center justify-center"
          >
            Xem danh sách phòng
          </a>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
