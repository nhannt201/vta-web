'use client';
import React, { useState, useEffect } from 'react';
import {
  CalendarDaysIcon,
  TagIcon,
} from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import { calculateNights, formatToISODate, parseDate } from '@/utils/dateUtils';
import RoomsGuestPicker from '@/components/molecules/RoomsGuestPicker';
import { RoomContent } from '@/types/content';
import { scrollToElement } from '@/utils/scrollUtils';
import useModalStore from '@/store/useModalStore';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, addDays } from 'date-fns';
import MobileHotelBookingBottomNav from './MobileHotelBookingBottomNav';

interface BookingFormProps {
  priceRange: { min: number; max: number };
  roomData?: RoomContent[];
}

// Default search params
const DEFAULT_SEARCH_PARAMS = {
  checkInDate: format(new Date(), 'yyyy-MM-dd'),
  checkOutDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
  roomCount: 1,
  guestCount: 1,
};

const BookingForm: React.FC<BookingFormProps> = ({
  priceRange,
  roomData = [],
}) => {
  const router = useRouter();
  const urlSearchParams = useSearchParams();

  // Setup state directly from URL search params
  const [internalDates, setInternalDates] = useState({
    checkInDate: parseDate(
      urlSearchParams.get('checkIn') || DEFAULT_SEARCH_PARAMS.checkInDate
    ),
    checkOutDate: parseDate(
      urlSearchParams.get('checkOut') || DEFAULT_SEARCH_PARAMS.checkOutDate
    ),
  });

  const [internalCounts, setInternalCounts] = useState({
    roomCount: urlSearchParams.get('rooms')
      ? parseInt(urlSearchParams.get('rooms')!)
      : DEFAULT_SEARCH_PARAMS.roomCount,
    guestCount: urlSearchParams.get('guests')
      ? parseInt(urlSearchParams.get('guests')!)
      : DEFAULT_SEARCH_PARAMS.guestCount,
  });

  // State for tracking date picker key to force remounts
  const [datePickerKey, setDatePickerKey] = useState(0);

  // Get setModalOpen from store
  const setModalOpen = useModalStore(state => state.setModalOpen);

  // Cập nhật state khi URL thay đổi
  useEffect(() => {
    // Parse values from URL
    const checkInFromUrl = urlSearchParams.get('checkIn');
    const checkOutFromUrl = urlSearchParams.get('checkOut');
    const roomsFromUrl = urlSearchParams.get('rooms');
    const guestsFromUrl = urlSearchParams.get('guests');

    // Update dates if needed
    if (checkInFromUrl) {
      setInternalDates(prev => ({
        ...prev,
        checkInDate: parseDate(checkInFromUrl),
      }));
    }

    if (checkOutFromUrl) {
      setInternalDates(prev => ({
        ...prev,
        checkOutDate: parseDate(checkOutFromUrl),
      }));
    }

    // Update counts if needed
    if (roomsFromUrl && !isNaN(parseInt(roomsFromUrl))) {
      setInternalCounts(prev => ({
        ...prev,
        roomCount: parseInt(roomsFromUrl),
      }));
    }

    if (guestsFromUrl && !isNaN(parseInt(guestsFromUrl))) {
      setInternalCounts(prev => ({
        ...prev,
        guestCount: parseInt(guestsFromUrl),
      }));
    }

    // Force date picker to rerender with new dates
    setDatePickerKey(prev => prev + 1);
  }, [urlSearchParams]);

  // Get formatted dates for calculations
  const formattedDates = {
    checkInDate: formatToISODate(internalDates.checkInDate),
    checkOutDate: formatToISODate(internalDates.checkOutDate),
  };

  // Calculate nights between dates
  const nights = calculateNights(
    formattedDates.checkInDate,
    formattedDates.checkOutDate,
  );

  // Hàm cập nhật URL chỉ với các tham số cần thay đổi
  const updateUrlParams = (params: Record<string, string | number>) => {
    // Lấy đối tượng URL hiện tại để giữ lại tất cả thông tin (bao gồm cả hash)
    const url = new URL(window.location.href);

    // Cập nhật chỉ những tham số mới
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, value.toString());
      }
    });

    // Thay đổi URL mà không tải lại trang và không thay đổi vị trí cuộn
    router.replace(url.pathname + url.search + url.hash, {
      scroll: false // Quan trọng: ngăn Next.js tự động cuộn trang
    });
  };
  // Handle date changes
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    // Always update internal state
    setInternalDates({
      checkInDate: startDate,
      checkOutDate: endDate || internalDates.checkOutDate,
    });

    // Only update URL params (which causes re-renders) when both dates are selected
    if (endDate) {
      // Format dates for URL
      const formattedStartDate = formatToISODate(startDate);
      const formattedEndDate = formatToISODate(endDate);

      // Cập nhật URL trực tiếp
      updateUrlParams({
        checkIn: formattedStartDate,
        checkOut: formattedEndDate,
      });
    }
    // Don't update URL when only start date is selected
  };

  // Handlers for room and guest count changes
  const handleRoomCountChange = (count: number) => {
    setInternalCounts(prev => ({ ...prev, roomCount: count }));
    updateUrlParams({ rooms: count });
  };

  const handleGuestCountChange = (count: number) => {
    setInternalCounts(prev => ({ ...prev, guestCount: count }));
    updateUrlParams({ guests: count });
  };

  // Calculate discount information
  const getDiscountInfo = () => {
    if (!roomData.length)
      return { hasDiscount: false, minDiscount: 0, maxDiscount: 0 };

    // Get all discounts that are defined
    const discounts = roomData
      .map(room => room.discount)
      .filter((discount): discount is number => discount !== undefined);

    if (!discounts.length)
      return { hasDiscount: false, minDiscount: 0, maxDiscount: 0 };

    const minDiscount = Math.min(...discounts);
    const maxDiscount = Math.max(...discounts);

    return {
      hasDiscount: minDiscount > 0,
      minDiscount,
      maxDiscount,
    };
  };

  const { hasDiscount, minDiscount, maxDiscount } = getDiscountInfo();

  // Calculate price estimation
  const priceEstimate = {
    min: priceRange.min * internalCounts.roomCount * nights,
    max: priceRange.max * internalCounts.roomCount * nights,
  };

  // Check if we should show the summary
  const showSummary = nights > 0;

  // Add a smooth scroll handler
  const handleScrollToRooms = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToElement('rooms', -50);
  };

  // Cleanup modal state on unmount
  useEffect(() => {
    return () => {
      setModalOpen(false);
    };
  }, [setModalOpen]);

  // Reduced bottom padding for mobile to avoid unnecessary space
  return (
    <>
      {/* Desktop version - hidden on screens below large breakpoint */}
      <div className="hidden lg:flex h-full flex-col w-full">
        {/* Booking Form Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex-grow flex flex-col border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Đặt phòng của bạn</h3>

          <div className="space-y-4">
            {/* Date picker */}
            <DateRangePicker
              key={`datepicker-${datePickerKey}`}
              mode="range"
              startDate={internalDates.checkInDate}
              endDate={internalDates.checkOutDate}
              onChange={handleDateChange}
              minDate={new Date()}
              startPlaceholder="Nhận phòng"
              endPlaceholder="Trả phòng"
            />

            {/* Guest and Room selector */}
            <RoomsGuestPicker
              rooms={internalCounts.roomCount}
              guests={internalCounts.guestCount}
              onRoomsChange={handleRoomCountChange}
              onGuestsChange={handleGuestCountChange}
              maxRooms={10}
              maxGuests={30}
              minGuests={1}
              immediateUpdate={true}
              labelText="Số phòng và khách"
            />
          </div>

          {/* Booking summary section */}
          {showSummary && (
            <div className="mt-4 bg-blue-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center text-blue-700">
                  <CalendarDaysIcon className="h-4 w-4 mr-2" />
                  <span className="text-sm font-medium">
                    Thời gian lưu trú:
                  </span>
                </div>
                <span className="text-sm font-semibold text-blue-800">
                  {nights} đêm
                </span>
              </div>

              {/* Display room and guest info */}
              <div className="text-sm text-blue-700">
                <div className="flex justify-between">
                  <span>Số phòng:</span>
                  <span className="font-medium">
                    {internalCounts.roomCount} phòng
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Số khách:</span>
                  <span className="font-medium">
                    {internalCounts.guestCount} khách
                  </span>
                </div>
              </div>

              {/* Display price range */}
              <div className="pt-2 border-t border-blue-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-700">Giá phòng từ:</span>
                  <span className="font-semibold text-blue-800">
                    {priceRange.min.toLocaleString()}₫ -{' '}
                    {priceRange.max.toLocaleString()}₫
                  </span>
                </div>
                {/* Total price estimation */}
                <div className="flex justify-between items-center mt-1 text-xs">
                  <span className="text-blue-700">Ước tính tổng tiền:</span>
                  <span className="font-semibold text-blue-800">
                    {priceEstimate.min.toLocaleString()}₫ -{' '}
                    {priceEstimate.max.toLocaleString()}₫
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

          {/* Message when no summary is available */}
          {!showSummary && (
            <div className="mt-4 bg-gray-50 rounded-lg p-4 text-center text-sm text-gray-500">
              Vui lòng chọn ngày nhận phòng và trả phòng để xem thông tin chi
              tiết
            </div>
          )}

          {/* Booking button - update to use smooth scroll */}
          <div className="mt-auto pt-4">
            <a
              href="#rooms"
              onClick={handleScrollToRooms}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors shadow-sm flex items-center justify-center"
            >
              Xem danh sách phòng
            </a>
          </div>
        </div>
      </div>

      {/* Mobile/tablet version - using MobileBookingPanel */}
      <div className="lg:hidden">
        <MobileHotelBookingBottomNav
          priceRange={priceRange}
          searchParams={{
            checkInDate: formatToISODate(internalDates.checkInDate),
            checkOutDate: formatToISODate(internalDates.checkOutDate),
            roomCount: internalCounts.roomCount,
            guestCount: internalCounts.guestCount,
          }}
          updateUrlParams={updateUrlParams} // Pass updateUrlParams directly
          datePickerKey={datePickerKey}
        />
      </div>
    </>
  );
};

export default BookingForm;