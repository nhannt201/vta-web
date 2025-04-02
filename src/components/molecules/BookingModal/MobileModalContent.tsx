import React, { RefObject } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";
import {
  XMarkIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import { RoomContent } from "@/types/content";
import { formatDate } from "@/utils/dateUtils";

interface MobileModalContentProps {
  contentRef: RefObject<HTMLDivElement>;
  modalVariants: Variants;
  room: RoomContent;
  hotelName: string;
  step: "form" | "success";
  bookingData: {
    fullName: string;
    email: string;
    phone: string;
    note: string;
  };
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  handleSubmit: (e: React.FormEvent) => void;
  checkInDate: string;
  checkOutDate: string;
  roomCount: number;
  guestCount: number;
  nights: number;
  displayPrice: number;
  totalPrice: number;
  isBookingValid: boolean;
  isDetailsExpanded: boolean;
  setIsDetailsExpanded: (expanded: boolean) => void;
  onClose: () => void;
}

const MobileModalContent: React.FC<MobileModalContentProps> = ({
  contentRef,
  modalVariants,
  room,
  hotelName,
  step,
  bookingData,
  handleChange,
  handleSubmit,
  checkInDate,
  checkOutDate,
  roomCount,
  guestCount,
  nights,
  displayPrice,
  totalPrice,
  isBookingValid,
  isDetailsExpanded,
  setIsDetailsExpanded,
  onClose,
}) => {
  return (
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
              {/* Room info section - Removed amenities badges for more compact view */}
              <div className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden relative">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="(max-width: 640px) 96px, 112px"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-gray-500 text-sm mb-1">
                      {hotelName}
                    </div>
                    <h3 className="font-bold text-lg mb-1">{room.name}</h3>
                    {/* Removed amenities badges */}
                  </div>
                </div>

                {/* Booking details toggle */}
                <div
                  className="mt-4 flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg cursor-pointer"
                  onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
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
                      <div className="p-3 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Ngày nhận phòng:
                          </span>
                          <span className="font-medium">
                            {formatDate(checkInDate)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Ngày trả phòng:</span>
                          <span className="font-medium">
                            {formatDate(checkOutDate)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Thời gian lưu trú:
                          </span>
                          <span className="font-medium">{nights} đêm</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Số phòng:</span>
                          <span className="font-medium">{roomCount} phòng</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Số khách:</span>
                          <span className="font-medium">
                            {guestCount} khách
                          </span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-gray-200">
                          <span className="text-gray-600">Giá phòng:</span>
                          <span className="font-medium">
                            {displayPrice.toLocaleString()}₫/đêm
                          </span>
                        </div>
                        <div className="flex justify-between font-medium">
                          <span className="text-gray-800">Tổng tiền:</span>
                          <span className="text-blue-600">
                            {totalPrice.toLocaleString()}₫
                          </span>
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
                        placeholder="Email của bạn"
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
                        placeholder="Số điện thoại của bạn"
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
                    <div className="flex items-start">
                      <InformationCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5 mr-2" />
                      <p>
                        Thông tin chi tiết về đặt phòng sẽ được gửi đến email
                        của bạn. Vui lòng kiểm tra kỹ thông tin trước khi xác
                        nhận.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <div className="mt-6 text-sm text-gray-500">
                  <p>Bằng việc nhấn nút đặt phòng, bạn đồng ý với:</p>
                  <ul className="list-disc list-inside mt-1 space-y-1">
                    <li>Điều khoản sử dụng của VietnamTickets</li>
                    <li>Chính sách hủy phòng của khách sạn</li>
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
                Cảm ơn bạn đã đặt phòng tại {hotelName}. Đội ngũ tư vấn viên của
                chúng tôi sẽ sớm liên hệ với bạn qua số điện thoại{" "}
                {bookingData.phone} để xác nhận đặt phòng.
              </p>
              <div className="bg-green-50 rounded-lg p-4 mb-6 text-left">
                <h4 className="font-medium text-green-800 mb-2">
                  Chi tiết đặt phòng
                </h4>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="text-gray-700">Khách sạn:</span>{" "}
                    <span className="font-medium">{hotelName}</span>
                  </p>
                  <p>
                    <span className="text-gray-700">Loại phòng:</span>{" "}
                    <span className="font-medium">{room.name}</span>
                  </p>
                  <p>
                    <span className="text-gray-700">Thời gian:</span>{" "}
                    <span className="font-medium">
                      {formatDate(checkInDate)} - {formatDate(checkOutDate)} (
                      {nights} đêm)
                    </span>
                  </p>
                  <p>
                    <span className="text-gray-700">Đặt cho:</span>{" "}
                    <span className="font-medium">
                      {roomCount} phòng, {guestCount} khách
                    </span>
                  </p>
                  <p>
                    <span className="text-gray-700">Tổng tiền:</span>{" "}
                    <span className="font-medium text-blue-700">
                      {totalPrice.toLocaleString()}₫
                    </span>
                  </p>
                </div>
              </div>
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
  );
};

export default MobileModalContent;
