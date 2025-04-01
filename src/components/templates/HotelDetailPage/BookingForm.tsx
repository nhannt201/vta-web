import React, { useState, useEffect } from "react";
import {
  CalendarDaysIcon,
  TagIcon,
  ChevronUpIcon,
} from "@heroicons/react/24/outline";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import { calculateNights, parseDate } from "@/utils/dateUtils";
import RoomsGuestPicker from "@/components/molecules/RoomsGuestPicker";
import { RoomContent } from "@/types/content";
import { scrollToElement } from "@/utils/scrollUtils";
import useModalStore from "@/store/useModalStore";
import { useShallow } from "zustand/react/shallow";

interface SearchParamsType {
  checkInDate: string;
  checkOutDate: string;
  roomCount: number;
  guestCount: number;
}

interface BookingFormProps {
  priceRange: { min: number; max: number };
  roomData?: RoomContent[];
  searchParams: SearchParamsType;
  onUpdateSearchParams: (params: Partial<SearchParamsType>) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({
  priceRange,
  roomData = [],
  searchParams,
  onUpdateSearchParams,
}) => {
  // Setup state directly from searchParams - no default values to override incoming params
  const [internalDates, setInternalDates] = useState({
    checkInDate: parseDate(searchParams.checkInDate),
    checkOutDate: parseDate(searchParams.checkOutDate),
  });

  const [internalCounts, setInternalCounts] = useState({
    roomCount: searchParams.roomCount,
    guestCount: searchParams.guestCount,
  });

  // State for tracking date picker key to force remounts
  const [datePickerKey, setDatePickerKey] = useState(0);

  // Add state for mobile form expansion
  const [mobileExpanded, setMobileExpanded] = useState(false);

  // Get setModalOpen from store
  const { setModalOpen, setButtonsPosition } = useModalStore(
    useShallow((state) => ({
      setModalOpen: state.setModalOpen,
      setButtonsPosition: state.setButtonsPosition,
    }))
  );

  // Initialize from searchParams - without conditional early returns
  useEffect(() => {
    // Always update internal state from searchParams
    setInternalDates({
      checkInDate: parseDate(searchParams.checkInDate),
      checkOutDate: parseDate(searchParams.checkOutDate),
    });

    setInternalCounts({
      roomCount: searchParams.roomCount,
      guestCount: searchParams.guestCount,
    });

    // Force date picker to rerender with new dates
    setDatePickerKey((prev) => prev + 1);
  }, [searchParams]); // Only depend on searchParams to avoid loops

  // Format dates for display and calculations
  const formatDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Get formatted dates for calculations
  const formattedDates = {
    checkInDate: formatDateString(internalDates.checkInDate),
    checkOutDate: formatDateString(internalDates.checkOutDate),
  };

  // Calculate nights between dates
  const nights = calculateNights(
    formattedDates.checkInDate,
    formattedDates.checkOutDate
  );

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
      const formattedStartDate = formatDateString(startDate);
      const formattedEndDate = formatDateString(endDate);

      // Update parent component with formatted dates
      onUpdateSearchParams({
        checkInDate: formattedStartDate,
        checkOutDate: formattedEndDate,
      });
    }
    // Don't update URL when only start date is selected
  };

  // Handlers for room and guest count changes
  const handleRoomCountChange = (count: number) => {
    setInternalCounts((prev) => ({ ...prev, roomCount: count }));
    onUpdateSearchParams({ roomCount: count });
  };

  const handleGuestCountChange = (count: number) => {
    setInternalCounts((prev) => ({ ...prev, guestCount: count }));
    onUpdateSearchParams({ guestCount: count });
  };

  // Calculate discount information
  const getDiscountInfo = () => {
    if (!roomData.length)
      return { hasDiscount: false, minDiscount: 0, maxDiscount: 0 };

    // Get all discounts that are defined
    const discounts = roomData
      .map((room) => room.discount)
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
    scrollToElement("rooms", -50);
  };

  // Toggle mobile form expansion
  const toggleMobileForm = () => {
    const newExpandedState = !mobileExpanded;
    setMobileExpanded(newExpandedState);
    // Set modal state to show/hide FixedActionButtons
    setModalOpen(newExpandedState);
    setButtonsPosition("top");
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
                    {priceRange.min.toLocaleString()}₫ -{" "}
                    {priceRange.max.toLocaleString()}₫
                  </span>
                </div>
                {/* Total price estimation */}
                <div className="flex justify-between items-center mt-1 text-xs">
                  <span className="text-blue-700">Ước tính tổng tiền:</span>
                  <span className="font-semibold text-blue-800">
                    {priceEstimate.min.toLocaleString()}₫ -{" "}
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

      {/* Mobile/tablet version - fixed at bottom of screen on screens below large breakpoint */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
        {/* Collapsed view - always visible at bottom */}
        <div
          className="bg-white shadow-lg border-t border-gray-200 transition-all duration-300"
          style={{
            borderTopLeftRadius: "1rem",
            borderTopRightRadius: "1rem",
            transform: mobileExpanded
              ? "translateY(0)"
              : "translateY(calc(100% - 60px))",
            height: mobileExpanded ? "auto" : "100%",
            maxHeight: mobileExpanded ? "90vh" : "100%", // Prevent covering entire screen
            overflowY: mobileExpanded ? "auto" : "hidden", // Add scrolling when expanded
          }}
        >
          {/* Mobile header with toggle */}
          <div
            className="p-3 flex justify-between items-center cursor-pointer sticky top-0 bg-white z-10"
            onClick={toggleMobileForm}
          >
            <div className="flex-1 flex flex-col">
              <h3 className="font-semibold text-gray-800">Đặt phòng của bạn</h3>
              {showSummary && !mobileExpanded && (
                <p className="text-xs text-gray-500">
                  {nights} đêm · {internalCounts.roomCount} phòng ·{" "}
                  {internalCounts.guestCount} khách
                </p>
              )}
            </div>
            <div className="flex items-center">
              {showSummary && !mobileExpanded && (
                <span className="mr-2 font-bold text-blue-600">
                  {priceEstimate.min.toLocaleString()}₫
                </span>
              )}
              <div
                className={`p-1 rounded-full bg-gray-100 transition-transform duration-300 ${
                  mobileExpanded ? "rotate-180" : ""
                }`}
              >
                <ChevronUpIcon className="h-5 w-5 text-gray-500" />
              </div>
            </div>
          </div>

          {/* Mobile form content - only visible when expanded */}
          <div
            className={`px-4 pb-5 space-y-4 ${
              mobileExpanded ? "block" : "hidden"
            }`}
          >
            {/* Date picker */}
            <DateRangePicker
              key={`datepicker-mobile-${datePickerKey}`}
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
            />

            {/* Booking button */}
            <a
              href="#rooms"
              onClick={(e) => {
                handleScrollToRooms(e);
                toggleMobileForm(); // Close the form after clicking
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors shadow-sm flex items-center justify-center"
            >
              Xem danh sách phòng
            </a>

            <div className="h-4"></div>
          </div>
        </div>
      </div>

      {/* Bottom spacing for non-large screens */}
      <div className="lg:hidden h-8"></div>
    </>
  );
};

export default BookingForm;
