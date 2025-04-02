import React, { RefObject } from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import {
  XMarkIcon,
  CheckCircleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import { RoomContent } from "@/types/content";
import { formatDate } from "@/utils/dateUtils";

interface DesktopModalContentProps {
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
  onClose: () => void;
}

const DesktopModalContent: React.FC<DesktopModalContentProps> = ({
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
  onClose,
}) => {
  return (
    <div className="fixed inset-0 overflow-y-auto flex items-center justify-center">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-4xl mx-auto my-8 pr-16"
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
                    <div className="rounded-lg overflow-hidden mb-4 h-48 relative">
                      <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 300px"
                        className="object-cover"
                        priority
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{room.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">
                        {room.description}
                      </p>
                      {/* Removed amenities section for a more compact view */}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-3">Chi tiết đặt phòng</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Khách sạn:</span>
                        <span className="font-medium">{hotelName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Loại phòng:</span>
                        <span className="font-medium">{room.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Ngày nhận phòng:</span>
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
                            Thông tin chi tiết về đặt phòng sẽ được gửi đến
                            email của bạn. Vui lòng kiểm tra kỹ thông tin trước
                            khi xác nhận.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-between items-center">
                      <div>
                        <div className="text-gray-600 text-sm">
                          Tổng thanh toán
                        </div>
                        <div className="font-bold text-2xl text-blue-600">
                          {totalPrice.toLocaleString()}₫
                        </div>
                        <div className="text-gray-500 text-xs">
                          {roomCount} phòng × {nights} đêm ×{" "}
                          {displayPrice.toLocaleString()}₫
                        </div>
                      </div>
                      <button
                        type="submit"
                        className={`px-6 py-3 rounded-lg ${
                          isBookingValid
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        } transition-colors font-medium flex-shrink-0`}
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
                  Cảm ơn bạn đã đặt phòng tại {hotelName}. Đội ngũ tư vấn viên
                  của chúng tôi sẽ sớm liên hệ với bạn qua số điện thoại{" "}
                  {bookingData.phone} hoặc email {bookingData.email} để xác nhận
                  đặt phòng.
                </p>
                <div className="bg-green-50 rounded-lg p-4 mb-6 text-left max-w-lg mx-auto">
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
  );
};

export default DesktopModalContent;
