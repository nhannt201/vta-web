import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import {
  XMarkIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { RoomContent } from "@/types/content";
import { calculateNights, formatDate } from "@/utils/dateUtils";
import useModalStore from "@/store/useModalStore";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: RoomContent;
  hotelName: string;
  checkInDate: string;
  checkOutDate: string;
  roomCount: number;
  guestCount: number;
  isGuestCountEditable?: boolean;
}

const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  room,
  hotelName,
  checkInDate: initialCheckInDate,
  checkOutDate: initialCheckOutDate,
  roomCount: initialRoomCount,
  guestCount: initialGuestCount,
  isGuestCountEditable = false,
}) => {
  const [step, setStep] = useState<"form" | "success">("form");
  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    note: "",
  });
  const [checkInDate, setCheckInDate] = useState<string>(initialCheckInDate);
  const [checkOutDate, setCheckOutDate] = useState<string>(initialCheckOutDate);
  const [roomCount, setRoomCount] = useState<number>(initialRoomCount);
  const [guestCount, setGuestCount] = useState<number>(initialGuestCount);
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Refs
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Check if we're on desktop
  useEffect(() => {
    const checkIfDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkIfDesktop();
    window.addEventListener("resize", checkIfDesktop);

    return () => {
      window.removeEventListener("resize", checkIfDesktop);
    };
  }, []);

  // Effect for initializing with query params
  useEffect(() => {
    if (!isOpen) return;

    setCheckInDate(initialCheckInDate);
    setCheckOutDate(initialCheckOutDate);
    setRoomCount(initialRoomCount);

    if (room && !isGuestCountEditable) {
      const maxCapacity = room.maxGuests * initialRoomCount;
      setGuestCount(maxCapacity);
    } else {
      setGuestCount(initialGuestCount);
    }

    if (step === "success") {
      setStep("form");
    }
  }, [
    initialCheckInDate,
    initialCheckOutDate,
    initialRoomCount,
    initialGuestCount,
    room,
    isOpen,
    isGuestCountEditable,
  ]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !contentRef.current?.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  // Calculate number of nights
  const nights = calculateNights(checkInDate, checkOutDate);

  // Calculate price with discount if available
  const calculateDiscountedPrice = (
    price: number,
    discount?: number
  ): number => {
    if (!discount) return price;
    return price * (1 - discount / 100);
  };

  const displayPrice = calculateDiscountedPrice(
    room?.price || 0,
    room?.discount
  );
  const totalPrice = displayPrice * nights * roomCount;

  // Validation states
  const maxAllowedGuests = room ? room.maxGuests * roomCount : 0;
  const isGuestCountValid = guestCount <= maxAllowedGuests;
  const isRoomGuestRatioValid = guestCount >= roomCount;
  const isBookingValid =
    isGuestCountValid &&
    isRoomGuestRatioValid &&
    checkInDate &&
    checkOutDate &&
    checkInDate !== checkOutDate &&
    bookingData.fullName &&
    bookingData.email &&
    bookingData.phone;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isBookingValid) {
      alert("Vui lòng kiểm tra lại thông tin đặt phòng.");
      return;
    }

    console.log("Booking data:", {
      room,
      checkInDate,
      checkOutDate,
      roomCount,
      guestCount,
      ...bookingData,
    });

    setStep("success");
  };

  // Modal animation variants - different based on desktop or mobile
  const modalVariants = isDesktop
    ? {
        hidden: {
          opacity: 0,
          scale: 0.95,
        },
        visible: {
          opacity: 1,
          scale: 1,
          transition: {
            type: "spring",
            damping: 30,
            stiffness: 500,
          },
        },
        exit: {
          opacity: 0,
          scale: 0.95,
          transition: {
            duration: 0.2,
          },
        },
      }
    : {
        hidden: {
          y: "100%",
          opacity: 0,
        },
        visible: {
          y: 0,
          opacity: 1,
          transition: {
            type: "spring",
            damping: 25,
            stiffness: 300,
          },
        },
        exit: {
          y: "100%",
          opacity: 0,
          transition: {
            duration: 0.3,
          },
        },
      };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const setModalOpen = useModalStore((state) => state.setModalOpen);

  // Update modal context when modal opens/closes
  useEffect(() => {
    setModalOpen(isOpen);
    return () => {
      setModalOpen(false);
    };
  }, [isOpen, setModalOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60]"
          ref={modalRef}
          // Đảm bảo modal nằm trên các UI khác kể cả FixedActionButtons
          style={{ zIndex: 9999 }}
        >
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-opacity-50 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          {/* Modal Container - different layout for desktop vs mobile */}
          {isDesktop ? (
            // Desktop modal - centered with right padding to avoid FixedActionButtons
            <div className="fixed inset-0 overflow-y-auto flex items-center justify-center">
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative w-full max-w-4xl mx-auto my-8 pr-16" // Add right padding
                ref={contentRef}
              >
                <div className="bg-white rounded-xl shadow-xl overflow-hidden max-h-[85vh] flex flex-col">
                  {/* Modal header */}
                  <div className="px-6 py-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                    <h2 className="text-xl font-semibold text-gray-800">
                      {step === "form" ? "Đặt phòng" : "Đặt phòng thành công"}
                    </h2>
                    <button
                      onClick={onClose}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <XMarkIcon className="h-6 w-6 text-gray-500" />
                    </button>
                  </div>

                  {/* Modal content */}
                  <div className="flex-grow overflow-y-auto">
                    {step === "form" ? (
                      <div className="p-6 grid grid-cols-5 gap-6">
                        {/* Left side - Room info */}
                        <div className="col-span-2 border-r pr-6">
                          <div className="mb-6">
                            <div className="rounded-lg overflow-hidden mb-4 h-48">
                              <img
                                src={room.image}
                                alt={room.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="text-gray-500 text-sm mb-1">
                                {hotelName}
                              </p>
                              <h3 className="font-bold text-xl mb-2">
                                {room.name}
                              </h3>
                              <div className="flex flex-wrap gap-2 mb-3">
                                <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-md font-medium">
                                  {room.squareMeters}m²
                                </span>
                                <span className="bg-green-100 text-green-800 text-xs px-2.5 py-1 rounded-md font-medium">
                                  Tối đa {room.maxGuests} khách/phòng
                                </span>
                              </div>
                              <p className="text-gray-700 text-sm">
                                {room.description}
                              </p>
                            </div>
                          </div>

                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-medium mb-3">
                              Chi tiết đặt phòng
                            </h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">
                                  Nhận phòng:
                                </span>
                                <span className="font-medium">
                                  {formatDate(checkInDate)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">
                                  Trả phòng:
                                </span>
                                <span className="font-medium">
                                  {formatDate(checkOutDate)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Số đêm:</span>
                                <span className="font-medium">
                                  {nights} đêm
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Số phòng:</span>
                                <span className="font-medium">
                                  {roomCount} phòng
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Số khách:</span>
                                <span className="font-medium">
                                  {guestCount} khách
                                </span>
                              </div>
                              <div className="pt-3 border-t">
                                <div className="flex justify-between font-bold">
                                  <span>Tổng tiền:</span>
                                  <span className="text-blue-600">
                                    {totalPrice.toLocaleString()}₫
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right side - Booking form */}
                        <div className="col-span-3">
                          <form onSubmit={handleSubmit}>
                            <h3 className="font-semibold text-lg mb-4">
                              Thông tin người đặt
                            </h3>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Họ và tên
                                </label>
                                <input
                                  type="text"
                                  name="fullName"
                                  value={bookingData.fullName}
                                  onChange={handleChange}
                                  required
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  placeholder="Họ và tên của bạn"
                                />
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                  </label>
                                  <input
                                    type="email"
                                    name="email"
                                    value={bookingData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="email@example.com"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Số điện thoại
                                  </label>
                                  <input
                                    type="tel"
                                    name="phone"
                                    value={bookingData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0xxxxxxxxx"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Ghi chú đặc biệt
                                </label>
                                <textarea
                                  name="note"
                                  value={bookingData.note}
                                  onChange={handleChange}
                                  rows={4}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  placeholder="Ví dụ: phòng tầng cao, phòng yên tĩnh, phòng không hút thuốc..."
                                />
                              </div>

                              <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-700 mb-4">
                                <div className="flex">
                                  <InformationCircleIcon className="h-5 w-5 mr-2 flex-shrink-0" />
                                  <div>
                                    <p className="font-medium mb-1">
                                      Thông tin quan trọng
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-blue-600">
                                      <li>
                                        Giá có thể bao gồm thuế và phí dịch vụ
                                        (tùy khách sạn)
                                      </li>
                                      <li>
                                        Check-in từ{" "}
                                        {room?.checkInTime || "14:00"},
                                        check-out trước{" "}
                                        {room?.checkOutTime || "12:00"}
                                      </li>
                                      <li>Có thể hủy miễn phí trước 48 giờ</li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="mt-6 flex justify-between items-center">
                              <div>
                                <div className="text-sm text-gray-500">
                                  Tổng tiền
                                </div>
                                <div className="font-bold text-blue-600 text-xl">
                                  {totalPrice.toLocaleString()}₫
                                </div>
                              </div>
                              <button
                                type="submit"
                                className={`px-6 py-3 rounded-lg ${
                                  isBookingValid
                                    ? "bg-blue-600 text-white hover:bg-blue-700"
                                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                } transition-colors font-medium`}
                                disabled={!isBookingValid}
                              >
                                Xác nhận đặt phòng
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <CheckCircleIcon className="h-16 w-16 text-green-500" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          Đặt phòng thành công!
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                          Cảm ơn bạn đã đặt phòng tại {hotelName}. Chúng tôi đã
                          nhận được yêu cầu đặt phòng của bạn và sẽ gửi xác nhận
                          đến email {bookingData.email}.
                        </p>
                        <div className="bg-green-50 rounded-lg p-4 mb-6 text-left max-w-lg mx-auto">
                          <h4 className="font-medium text-green-800 mb-2">
                            Chi tiết đặt phòng
                          </h4>
                          <div className="space-y-2 text-sm">
                            <p>
                              <span className="font-medium">Khách sạn:</span>{" "}
                              {hotelName}
                            </p>
                            <p>
                              <span className="font-medium">Loại phòng:</span>{" "}
                              {room.name}
                            </p>
                            <p>
                              <span className="font-medium">Thời gian:</span>{" "}
                              {formatDate(checkInDate)} -{" "}
                              {formatDate(checkOutDate)} ({nights} đêm)
                            </p>
                            <p>
                              <span className="font-medium">
                                Phòng & Khách:
                              </span>{" "}
                              {roomCount} phòng, {guestCount} khách
                            </p>
                            <p>
                              <span className="font-medium">Tổng tiền:</span>{" "}
                              {totalPrice.toLocaleString()}₫
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={onClose}
                          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                        >
                          Đóng
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            // Mobile/Tablet modal - slide up from bottom
            <motion.div
              className="fixed bottom-0 inset-x-0"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div
                ref={contentRef}
                className="bg-white rounded-t-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
              >
                {/* Drag handle */}
                <div
                  className="w-full flex justify-center py-2 cursor-pointer"
                  onClick={onClose}
                >
                  <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
                </div>

                {/* Modal header */}
                <div className="px-4 sm:px-6 py-3 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {step === "form" ? "Đặt phòng" : "Đặt phòng thành công"}
                  </h2>
                  <button
                    onClick={onClose}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Đóng"
                  >
                    <XMarkIcon className="h-6 w-6 text-gray-500" />
                  </button>
                </div>

                {/* Scrollable content area */}
                <div className="overflow-y-auto flex-grow">
                  {step === "form" ? (
                    <div className="px-4 sm:px-6 py-4 divide-y divide-gray-200">
                      {/* Room info section */}
                      <div className="pb-4">
                        <div className="flex items-start gap-4">
                          <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden">
                            <img
                              src={room.image}
                              alt={room.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="text-gray-500 text-sm mb-1">
                              {hotelName}
                            </div>
                            <h3 className="font-bold text-lg mb-1">
                              {room.name}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {room.squareMeters}m²
                              </span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Tối đa {room.maxGuests} khách/phòng
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Booking details toggle */}
                        <div
                          className="mt-4 flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg cursor-pointer"
                          onClick={() =>
                            setIsDetailsExpanded(!isDetailsExpanded)
                          }
                        >
                          <div className="font-medium">Chi tiết đặt phòng</div>
                          <ChevronDownIcon
                            className={`h-5 w-5 text-gray-500 transition-transform ${
                              isDetailsExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </div>

                        {/* Expandable booking details */}
                        <AnimatePresence>
                          {isDetailsExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="py-3 px-3 bg-gray-50 rounded-b-lg space-y-4 mt-1">
                                {/* Check-in/out dates */}
                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">
                                      Nhận phòng
                                    </div>
                                    <div className="font-medium">
                                      {formatDate(checkInDate)}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">
                                      Trả phòng
                                    </div>
                                    <div className="font-medium">
                                      {formatDate(checkOutDate)}
                                    </div>
                                  </div>
                                </div>

                                {/* Rooms & Guests */}
                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">
                                      Số phòng
                                    </div>
                                    <div className="font-medium">
                                      {roomCount} phòng
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">
                                      Số khách
                                    </div>
                                    <div className="font-medium">
                                      {guestCount} khách
                                    </div>
                                  </div>
                                </div>

                                {/* Price summary */}
                                <div>
                                  <div className="text-xs text-gray-500 mb-1">
                                    Tổng tiền
                                  </div>
                                  <div className="font-bold text-blue-600 text-lg">
                                    {totalPrice.toLocaleString()}₫
                                    <span className="text-gray-500 text-xs font-normal ml-1">
                                      ({nights} đêm)
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Booking form section */}
                      <form onSubmit={handleSubmit} className="py-4">
                        <h3 className="font-medium text-gray-800 mb-4">
                          Thông tin người đặt
                        </h3>

                        {/* Form fields */}
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Họ và tên
                            </label>
                            <input
                              type="text"
                              name="fullName"
                              value={bookingData.fullName}
                              onChange={handleChange}
                              required
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="Họ và tên của bạn"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={bookingData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="email@example.com"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Số điện thoại
                              </label>
                              <input
                                type="tel"
                                name="phone"
                                value={bookingData.phone}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="0xxxxxxxxx"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Ghi chú đặc biệt
                            </label>
                            <textarea
                              name="note"
                              value={bookingData.note}
                              onChange={handleChange}
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="Ví dụ: phòng tầng cao, phòng yên tĩnh, phòng không hút thuốc..."
                            />
                          </div>

                          <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-700">
                            <div className="flex">
                              <InformationCircleIcon className="h-5 w-5 mr-2 flex-shrink-0" />
                              <div>
                                <p className="font-medium mb-1">
                                  Thông tin quan trọng
                                </p>
                                <ul className="list-disc list-inside space-y-1 text-blue-600">
                                  <li>
                                    Giá có thể bao gồm thuế và phí dịch vụ (tùy
                                    khách sạn)
                                  </li>
                                  <li>
                                    Check-in từ {room?.checkInTime || "14:00"},
                                    check-out trước{" "}
                                    {room?.checkOutTime || "12:00"}
                                  </li>
                                  <li>Có thể hủy miễn phí trước 48 giờ</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Terms */}
                        <div className="mt-6 text-sm text-gray-500">
                          <p>Bằng việc nhấn nút đặt phòng, bạn đồng ý với:</p>
                          <ul className="list-disc list-inside mt-1 space-y-1">
                            <li>Điều khoản dịch vụ của chúng tôi</li>
                            <li>Chính sách hủy phòng và hoàn tiền</li>
                          </ul>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div className="px-4 sm:px-6 py-6 text-center">
                      <div className="flex justify-center mb-4">
                        <CheckCircleIcon className="h-16 w-16 text-green-500" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        Đặt phòng thành công!
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Cảm ơn bạn đã đặt phòng tại {hotelName}. Chúng tôi đã
                        nhận được yêu cầu đặt phòng của bạn và sẽ gửi xác nhận
                        đến email {bookingData.email}.
                      </p>
                      <div className="bg-green-50 rounded-lg p-4 mb-6 text-left">
                        <h4 className="font-medium text-green-800 mb-2">
                          Chi tiết đặt phòng
                        </h4>
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="font-medium">Khách sạn:</span>{" "}
                            {hotelName}
                          </p>
                          <p>
                            <span className="font-medium">Loại phòng:</span>{" "}
                            {room.name}
                          </p>
                          <p>
                            <span className="font-medium">Thời gian:</span>{" "}
                            {formatDate(checkInDate)} -{" "}
                            {formatDate(checkOutDate)} ({nights} đêm)
                          </p>
                          <p>
                            <span className="font-medium">Phòng & Khách:</span>{" "}
                            {roomCount} phòng, {guestCount} khách
                          </p>
                          <p>
                            <span className="font-medium">Tổng tiền:</span>{" "}
                            {totalPrice.toLocaleString()}₫
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={onClose}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium w-full sm:w-auto"
                      >
                        Đóng
                      </button>
                    </div>
                  )}
                </div>

                {/* Fixed bottom action bar */}
                <div className="px-4 sm:px-6 py-4 border-t sticky bottom-0 bg-white z-10">
                  {step === "form" ? (
                    <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
                      <div className="text-center sm:text-left w-full sm:w-auto">
                        <div className="text-sm text-gray-500">Tổng tiền</div>
                        <div className="font-bold text-blue-600 text-xl">
                          {totalPrice.toLocaleString()}₫
                        </div>
                      </div>
                      <button
                        type="submit"
                        onClick={handleSubmit}
                        className={`w-full sm:w-auto px-6 py-3 rounded-lg ${
                          isBookingValid
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        } transition-colors font-medium flex-shrink-0`}
                        disabled={!isBookingValid}
                      >
                        Xác nhận đặt phòng
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-center">
                      <button
                        onClick={onClose}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium w-full sm:w-auto"
                      >
                        Đóng
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
