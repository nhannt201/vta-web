import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  XMarkIcon,
  UserGroupIcon,
  HomeModernIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import { RoomContent } from "@/types/content";
import { getAmenityIcon } from "@/utils/iconUtils";

interface RoomDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: RoomContent | null;
  onBookRoom: (room: RoomContent) => void;
  isMobile: boolean;
}

const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  isOpen,
  onClose,
  room,
  onBookRoom,
  isMobile,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !room) return null;

  // Consistent icon rendering
  const renderAmenityIcon = (amenity: string) => {
    return getAmenityIcon(amenity, "sm", true); // true for consistent color
  };

  const modalContent = (
    <div
      className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center overflow-y-auto"
      onClick={isMobile ? undefined : onClose}
    >
      {isMobile ? (
        // Mobile slide-up modal
        <motion.div
          ref={modalRef}
          className="fixed bottom-0 inset-x-0 bg-white rounded-t-2xl max-h-[90vh] overflow-auto"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Mobile header with close button */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200 flex justify-between items-center p-4">
            <h3 className="text-lg font-bold">Chi tiết phòng {room.name}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-gray-100"
            >
              <XMarkIcon className="h-6 w-6 text-gray-500" />
            </button>
          </div>

          {/* Room content - Add padding bottom to account for the fixed booking section */}
          <div className="p-4 pb-28">
            {/* Room image */}
            <div className="relative w-full h-52 mb-4 rounded-lg overflow-hidden">
              <Image
                src={room.image}
                alt={room.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Room details */}
            <div className="space-y-4">
              {/* Room capacity and size */}
              <div className="flex flex-wrap gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center">
                  <UserGroupIcon className="h-4 w-4 text-gray-500 mr-1.5" />
                  <span className="text-sm">Tối đa {room.maxGuests} khách</span>
                </div>
                {room.squareMeters > 0 && (
                  <div className="flex items-center">
                    <HomeModernIcon className="h-4 w-4 text-gray-500 mr-1.5" />
                    <span className="text-sm">{room.squareMeters} m²</span>
                  </div>
                )}
                {room.bedType && (
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600">
                      {room.bedCount} {room.bedType}
                    </span>
                  </div>
                )}
              </div>

              {/* Room description */}
              <div>
                <h4 className="text-sm font-medium mb-2">Mô tả</h4>
                <p className="text-sm text-gray-600">{room.description}</p>
              </div>

              {/* Amenities with consistent colors */}
              <div>
                <h4 className="text-sm font-medium mb-2">Tiện nghi phòng</h4>
                <div className="grid grid-cols-2 gap-2">
                  {room.amenities.map((amenity, index) => (
                    <div
                      key={index}
                      className="flex items-center py-1.5 px-2 bg-gray-50 rounded-md"
                    >
                      {renderAmenityIcon(amenity)}
                      <span className="text-xs text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking policies */}
              <div>
                <h4 className="text-sm font-medium mb-2">
                  Chính sách đặt phòng
                </h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>• Giờ nhận phòng: từ 14:00</p>
                  <p>• Giờ trả phòng: trước 12:00</p>
                  <p>• Hủy miễn phí trước 3 ngày</p>
                  <p>• Phụ thu trẻ em: Trẻ dưới 6 tuổi được miễn phí</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fixed booking section at the bottom */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-md z-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-baseline">
                  {room.discount && room.discount > 0 ? (
                    <>
                      <span className="line-through text-gray-400 text-xs mr-1">
                        {room.price.toLocaleString()}₫
                      </span>
                      <span className="text-lg font-bold text-red-600">
                        {Math.round(
                          room.price * (1 - room.discount / 100)
                        ).toLocaleString()}
                        ₫
                      </span>
                    </>
                  ) : (
                    <span className="text-lg font-bold text-gray-900">
                      {room.price.toLocaleString()}₫
                    </span>
                  )}
                  <span className="text-xs text-gray-500 ml-1">/ đêm</span>
                </div>
              </div>

              <button
                onClick={() => onBookRoom(room)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center justify-center shadow-sm transition-colors"
              >
                Đặt ngay
                <ArrowRightIcon className="h-4 w-4 ml-1" />
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        // Desktop modal
        <motion.div
          ref={modalRef}
          className="bg-white rounded-xl shadow-xl overflow-hidden max-w-3xl w-full max-h-[85vh] flex flex-col"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="text-lg font-bold">Chi tiết phòng {room.name}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-gray-200"
            >
              <XMarkIcon className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Content area with scrolling */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col md:flex-row">
              {/* Left side - Image */}
              <div className="md:w-1/2 p-4">
                <div className="relative w-full h-64 rounded-lg overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Room capacity and price */}
                <div className="mt-4 space-y-3">
                  <div className="bg-gray-50 p-3 rounded-lg flex flex-wrap gap-3">
                    <div className="flex items-center">
                      <UserGroupIcon className="h-4 w-4 text-gray-500 mr-1.5" />
                      <span className="text-sm">
                        Tối đa {room.maxGuests} khách
                      </span>
                    </div>
                    {room.squareMeters > 0 && (
                      <div className="flex items-center">
                        <HomeModernIcon className="h-4 w-4 text-gray-500 mr-1.5" />
                        <span className="text-sm">{room.squareMeters} m²</span>
                      </div>
                    )}
                    {room.bedType && (
                      <div className="flex items-center">
                        <span className="text-sm text-gray-600">
                          {room.bedCount} {room.bedType}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 border border-gray-200 rounded-lg">
                    <h4 className="text-sm font-medium mb-2">Giá phòng</h4>
                    <div className="flex items-baseline">
                      {room.discount && room.discount > 0 ? (
                        <>
                          <span className="line-through text-gray-400 text-sm mr-2">
                            {room.price.toLocaleString()}₫
                          </span>
                          <span className="text-xl font-bold text-red-600">
                            {Math.round(
                              room.price * (1 - room.discount / 100)
                            ).toLocaleString()}
                            ₫
                          </span>
                        </>
                      ) : (
                        <span className="text-xl font-bold text-gray-900">
                          {room.price.toLocaleString()}₫
                        </span>
                      )}
                      <span className="text-sm text-gray-500 ml-1">/ đêm</span>
                    </div>

                    <button
                      onClick={() => onBookRoom(room)}
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center justify-center shadow-sm transition-colors mt-4"
                    >
                      Đặt ngay
                      <ArrowRightIcon className="h-4 w-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right side - Details */}
              <div className="md:w-1/2 p-4 border-t md:border-t-0 md:border-l border-gray-200">
                <div className="space-y-5">
                  {/* Room description */}
                  <div>
                    <h4 className="text-sm font-medium mb-2">Mô tả</h4>
                    <p className="text-sm text-gray-600">{room.description}</p>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Tiện nghi phòng
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {room.amenities.map((amenity, index) => (
                        <div
                          key={index}
                          className="flex items-center py-1.5 px-2 bg-gray-50 rounded-md"
                        >
                          <div className="mr-2">
                            {getAmenityIcon(amenity, "sm")}
                          </div>
                          <span className="text-sm text-gray-700">
                            {amenity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Booking policies */}
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Chính sách đặt phòng
                    </h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>• Giờ nhận phòng: từ 14:00</p>
                      <p>• Giờ trả phòng: trước 12:00</p>
                      <p>• Hủy miễn phí trước 3 ngày</p>
                      <p>• Phụ thu trẻ em: Trẻ dưới 6 tuổi được miễn phí</p>
                    </div>
                  </div>

                  {/* Contact support section */}
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-blue-800">
                      Cần hỗ trợ đặt phòng? Gọi{" "}
                      <span className="font-bold">19003173</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default RoomDetailModal;
