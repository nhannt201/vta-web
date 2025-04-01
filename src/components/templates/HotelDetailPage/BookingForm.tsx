import React, { useState, useEffect, useRef, useMemo } from "react";
import { CalendarDaysIcon, TagIcon } from "@heroicons/react/24/outline";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import { calculateNights, parseDate } from "@/utils/dateUtils";
import RoomsGuestPicker from "@/components/molecules/RoomsGuestPicker";
import { RoomContent } from "@/types/content";
import {
  loadHotelSearchParams,
  updateHotelSearchParams,
} from "@/utils/storageUtils";

interface BookingFormProps {
  priceRange: { min: number; max: number };
  roomData?: RoomContent[]; // Only keeping roomData prop
}

const BookingForm: React.FC<BookingFormProps> = ({
  priceRange,
  roomData = [], // Default to empty array if not provided
}) => {
  // Internal state for dates, rooms and guests
  const [internalCheckInDate, setInternalCheckInDate] = useState<Date>(
    new Date()
  );
  const [internalCheckOutDate, setInternalCheckOutDate] = useState<Date>(
    new Date()
  );
  const [internalRoomCount, setInternalRoomCount] = useState(1);
  const [internalGuestCount, setInternalGuestCount] = useState(1);

  // State for tracking date picker key to force remounts
  const [datePickerKey, setDatePickerKey] = useState(0);

  // Flag to prevent useEffect cycles
  const isUserInteracting = useRef(false);
  // Flag to track if initialization is complete
  const isInitialized = useRef(false);

  // Load values from localStorage when component mounts
  useEffect(() => {
    if (isInitialized.current) return;

    const storedParams = loadHotelSearchParams();
    let paramsChanged = false;

    if (storedParams) {
      // Load dates from localStorage
      if (storedParams.checkInDate) {
        setInternalCheckInDate(parseDate(storedParams.checkInDate));
        paramsChanged = true;
      }

      if (storedParams.checkOutDate) {
        setInternalCheckOutDate(parseDate(storedParams.checkOutDate));
        paramsChanged = true;
      }

      // Load room and guest counts
      if (storedParams.roomCount) {
        setInternalRoomCount(storedParams.roomCount);
        paramsChanged = true;
      }

      if (storedParams.guestCount) {
        setInternalGuestCount(storedParams.guestCount);
        paramsChanged = true;
      }
    }

    // Set default dates if nothing is available in localStorage
    if (!storedParams || !storedParams.checkInDate) {
      const today = new Date();
      const todayStr = formatDateToISOString(today);
      setInternalCheckInDate(today);
      updateHotelSearchParams({ checkInDate: todayStr });
      paramsChanged = true;
    }

    if (!storedParams || !storedParams.checkOutDate) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = formatDateToISOString(tomorrow);
      setInternalCheckOutDate(tomorrow);
      updateHotelSearchParams({ checkOutDate: tomorrowStr });
      paramsChanged = true;
    }

    // If we made changes, update the date picker key to force remount
    if (paramsChanged) {
      setDatePickerKey((prev) => prev + 1);
    }

    isInitialized.current = true;
  }, []);

  // Helper function to format date correctly for ISO string to prevent timezone issues
  const formatDateToISOString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Get formatted dates for UI and calculations
  const checkInDate = useMemo(() => {
    return formatDateToISOString(internalCheckInDate);
  }, [internalCheckInDate]);

  const checkOutDate = useMemo(() => {
    return formatDateToISOString(internalCheckOutDate);
  }, [internalCheckOutDate]);

  // Calculate number of nights
  const nights = useMemo(() => {
    return calculateNights(checkInDate, checkOutDate);
  }, [checkInDate, checkOutDate]);

  // Handler for DateRangePicker
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    // Mark that user is interacting to prevent cycles
    isUserInteracting.current = true;

    // Update internal state first
    setInternalCheckInDate(startDate);

    // Format the date properly to avoid timezone issues
    const startDateStr = formatDateToISOString(startDate);

    if (endDate) {
      // Update internal end date
      setInternalCheckOutDate(endDate);

      // Format the end date properly
      const endDateStr = formatDateToISOString(endDate);

      // Update localStorage directly
      updateHotelSearchParams({
        checkInDate: startDateStr,
        checkOutDate: endDateStr,
      });
    } else {
      // Just update check-in date in localStorage
      updateHotelSearchParams({
        checkInDate: startDateStr,
      });
    }

    // Reset the interaction flag after a short delay
    setTimeout(() => {
      isUserInteracting.current = false;
    }, 100);
  };

  // Handlers for room and guest count changes
  const handleRoomCountChange = (count: number) => {
    isUserInteracting.current = true;
    setInternalRoomCount(count);

    // Update localStorage with the new room count
    updateHotelSearchParams({ roomCount: count });

    // Reset the interaction flag after a short delay
    setTimeout(() => {
      isUserInteracting.current = false;
    }, 100);
  };

  const handleGuestCountChange = (count: number) => {
    isUserInteracting.current = true;
    setInternalGuestCount(count);

    // Update localStorage with the new guest count
    updateHotelSearchParams({ guestCount: count });

    // Reset the interaction flag after a short delay
    setTimeout(() => {
      isUserInteracting.current = false;
    }, 100);
  };

  // Calculate discount range from room data
  const [minDiscount, maxDiscount] = useMemo(() => {
    if (!roomData || roomData.length === 0) return [0, 0];

    // Filter out undefined discounts and get min/max
    const discounts = roomData
      .map((room) => room.discount)
      .filter((discount): discount is number => discount !== undefined);

    if (discounts.length === 0) return [0, 0];
    return [Math.min(...discounts), Math.max(...discounts)];
  }, [roomData]);

  // Determine if we have any discount to show
  const hasDiscount = minDiscount > 0;

  // Check if we have valid dates to show the summary
  const showSummary = checkInDate && checkOutDate && nights > 0;

  // Calculate total price based on internal state for immediate updates
  const estimatedMinTotal = useMemo(() => {
    return priceRange.min * internalRoomCount * nights;
  }, [priceRange.min, internalRoomCount, nights]);

  const estimatedMaxTotal = useMemo(() => {
    return priceRange.max * internalRoomCount * nights;
  }, [priceRange.max, internalRoomCount, nights]);

  return (
    <div className="h-full flex flex-col w-full">
      {/* Booking Form Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex-grow flex flex-col border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">Đặt phòng của bạn</h3>

        <div className="space-y-4">
          {/* Date picker - Use internal state */}
          <DateRangePicker
            key={`datepicker-${datePickerKey}`} // Key to force remount when dates change significantly
            mode="range"
            startDate={internalCheckInDate}
            endDate={internalCheckOutDate}
            onChange={handleDateChange}
            minDate={new Date()}
            startPlaceholder="Nhận phòng"
            endPlaceholder="Trả phòng"
          />

          {/* Guest and Room selector - using internal state */}
          <RoomsGuestPicker
            rooms={internalRoomCount}
            guests={internalGuestCount}
            onRoomsChange={handleRoomCountChange}
            onGuestsChange={handleGuestCountChange}
            maxRooms={10}
            maxGuests={30}
            minGuests={1}
          />
        </div>

        {/* Booking summary section - only show when we have valid dates */}
        {showSummary && (
          <div className="mt-4 bg-blue-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center text-blue-700">
                <CalendarDaysIcon className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Thời gian lưu trú:</span>
              </div>
              <span className="text-sm font-semibold text-blue-800">
                {nights} đêm
              </span>
            </div>

            {/* Display room and guest info with internal state */}
            <div className="text-sm text-blue-700">
              <div className="flex justify-between">
                <span>Số phòng:</span>
                <span className="font-medium">{internalRoomCount} phòng</span>
              </div>
              <div className="flex justify-between">
                <span>Số khách:</span>
                <span className="font-medium">{internalGuestCount} khách</span>
              </div>
            </div>

            {/* Display price range */}
            <div className="pt-2 border-t border-blue-100">
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-700">Giá phòng từ:</span>
                <span className="font-semibold text-blue-800">
                  {priceRange.min.toLocaleString()}₫ -{" "}
                  {priceRange.max.toLocaleString()}₫
                </span>
              </div>
              {/* Total price estimation */}
              <div className="flex justify-between items-center mt-1 text-xs">
                <span className="text-blue-700">Ước tính tổng tiền:</span>
                <span className="font-semibold text-blue-800">
                  {estimatedMinTotal.toLocaleString()}₫ -{" "}
                  {estimatedMaxTotal.toLocaleString()}₫
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Discount information */}
        {hasDiscount && (
          <div className="mt-3 bg-amber-50 rounded-lg p-3 flex items-start">
            <TagIcon className="h-5 w-5 text-amber-600 mr-2 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-amber-800">
                Ưu đãi đặc biệt!
              </p>
              <p className="text-xs text-amber-700">
                {minDiscount === maxDiscount
                  ? `Giảm giá ${minDiscount}% cho tất cả phòng`
                  : `Đang có ưu đãi từ ${minDiscount}% đến ${maxDiscount}% tùy loại phòng`}
              </p>
            </div>
          </div>
        )}

        {/* Message when no dates are selected */}
        {!showSummary && (
          <div className="mt-4 bg-gray-50 rounded-lg p-4 text-center text-sm text-gray-500">
            Vui lòng chọn ngày nhận phòng và trả phòng để xem thông tin chi tiết
          </div>
        )}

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
