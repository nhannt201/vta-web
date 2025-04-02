import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  UserGroupIcon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import useModalStore from "@/store/useModalStore";

interface RoomsGuestPickerProps {
  rooms: number;
  guests: number;
  onRoomsChange: (rooms: number) => void;
  onGuestsChange: (guests: number) => void;
  maxRooms?: number;
  maxGuests?: number;
  minGuests?: number;
  className?: string;
  immediateUpdate?: boolean;
}

const RoomsGuestPicker: React.FC<RoomsGuestPickerProps> = ({
  rooms,
  guests,
  onRoomsChange,
  onGuestsChange,
  maxRooms = 10,
  maxGuests = 30,
  minGuests = 1,
  className = "",
  immediateUpdate = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [localRooms, setLocalRooms] = useState(rooms);
  const [localGuests, setLocalGuests] = useState(guests);

  const setModalOpen = useModalStore((state) => state.setModalOpen);
  const ref = useRef<HTMLDivElement>(null);

  // Detect if we're on mobile - change breakpoint to 1024px
  useEffect(() => {
    setIsMounted(true);
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  const handleClose = useCallback(() => {
    // For desktop dropdown, apply changes immediately
    if (!isMobile && !immediateUpdate) {
      onRoomsChange(localRooms);
      onGuestsChange(localGuests);
    }
    setIsOpen(false);
  }, [
    isMobile,
    immediateUpdate,
    localRooms,
    localGuests,
    onRoomsChange,
    onGuestsChange,
  ]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        // For desktop, close on click outside
        if (!isMobile) {
          handleClose();
        }
        // For mobile, we DON'T close on click outside - only via Confirm button
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      if (isMobile) {
        document.body.style.overflow = "hidden";
        setModalOpen(true); // This hides FixedActionButtons
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (isMobile && isOpen) {
        document.body.style.overflow = "";
        setModalOpen(false); // Restore FixedActionButtons
      }
    };
  }, [isOpen, isMobile, setModalOpen, handleClose]);

  // Initialize local state when props change
  useEffect(() => {
    setLocalRooms(rooms);
    setLocalGuests(guests);
  }, [rooms, guests]);

  const handleOpen = () => {
    setIsOpen(true);
  };

  // Close the modal and apply changes
  const handleConfirm = () => {
    // Apply all changes
    onRoomsChange(localRooms);
    onGuestsChange(localGuests);
    setIsOpen(false);
  };

  const handleRoomChange = (change: number) => {
    const newValue = localRooms + change;
    if (newValue > 0 && newValue <= maxRooms) {
      setLocalRooms(newValue);

      // If guests are less than rooms, increase guests to match
      if (localGuests < newValue) {
        setLocalGuests(newValue);
        if (immediateUpdate) onGuestsChange(newValue);
      }

      if (immediateUpdate) onRoomsChange(newValue);
    }
  };

  const handleGuestChange = (change: number) => {
    const newValue = localGuests + change;
    if (newValue >= minGuests && newValue <= maxGuests) {
      setLocalGuests(newValue);

      // If guests are less than rooms, decrease rooms
      if (newValue < localRooms && minGuests <= 1) {
        setLocalRooms(newValue);
        if (immediateUpdate) onRoomsChange(newValue);
      }

      if (immediateUpdate) onGuestsChange(newValue);
    }
  };

  // Mobile slide-up modal
  const renderMobileModal = () => {
    if (!isMounted || !isOpen || !isMobile) return null;

    return createPortal(
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
        <motion.div
          className="bg-white w-full rounded-t-xl max-h-[80vh] overflow-hidden flex flex-col"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          {/* Header - enhanced with better styling */}
          <div className="flex justify-between items-center p-3 border-b border-gray-200 sticky top-0 bg-gray-50 shadow-sm">
            <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
              Số lượng khách và phòng
            </h3>
            <button
              className="p-1.5 hover:bg-gray-200 rounded-full"
              onClick={handleClose}
            >
              <XMarkIcon className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Content - adjusted for better mobile UI */}
          <div className="p-4 space-y-5">
            {/* Rooms control - improved spacing and contrast */}
            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <div>
                <h4 className="font-medium text-sm sm:text-base text-gray-800">
                  Phòng
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Số lượng phòng cần đặt
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localRooms <= 1
                      ? "text-gray-300 cursor-not-allowed border border-gray-200"
                      : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                  }`}
                  onClick={() => handleRoomChange(-1)}
                  disabled={localRooms <= 1}
                >
                  <span className="text-base">-</span>
                </button>
                <span className="w-6 text-center text-base font-medium">
                  {localRooms}
                </span>
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localRooms >= maxRooms
                      ? "text-gray-300 cursor-not-allowed border border-gray-200"
                      : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                  }`}
                  onClick={() => handleRoomChange(1)}
                  disabled={localRooms >= maxRooms}
                >
                  <span className="text-base">+</span>
                </button>
              </div>
            </div>

            {/* Guests control - improved spacing and contrast */}
            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <div>
                <h4 className="font-medium text-sm sm:text-base text-gray-800">
                  Số khách
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Gồm cả em bé và trẻ nhỏ
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localGuests <= Math.max(minGuests, localRooms)
                      ? "text-gray-300 cursor-not-allowed border border-gray-200"
                      : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                  }`}
                  onClick={() => handleGuestChange(-1)}
                  disabled={localGuests <= Math.max(minGuests, localRooms)}
                >
                  <span className="text-base">-</span>
                </button>
                <span className="w-6 text-center text-base font-medium">
                  {localGuests}
                </span>
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localGuests >= maxGuests
                      ? "text-gray-300 cursor-not-allowed border border-gray-200"
                      : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                  }`}
                  onClick={() => handleGuestChange(1)}
                  disabled={localGuests >= maxGuests}
                >
                  <span className="text-base">+</span>
                </button>
              </div>
            </div>

            {/* Confirmation button - improved styling */}
            <button
              onClick={handleConfirm}
              className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm sm:text-base hover:bg-blue-700 transition-colors mt-6"
            >
              Xác nhận
            </button>
          </div>

          {/* Reduced safety area for iOS */}
          <div className="h-4 bg-white"></div>
        </motion.div>
      </div>,
      document.body
    );
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      <div
        onClick={handleOpen}
        className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 rounded-lg cursor-pointer flex items-center"
      >
        <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full">
          <UserGroupIcon className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-700" />
        </div>
        <span className="block truncate">
          {localRooms} phòng, {localGuests} khách
        </span>
        <ChevronDownIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2" />
      </div>

      {/* Desktop dropdown - only on screens > 1024px */}
      {isOpen && !isMobile && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 sm:p-4">
          {/* Rooms control */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <div className="font-medium text-xs sm:text-sm">Phòng</div>
            </div>
            <div className="flex items-center">
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  localRooms <= 1
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleRoomChange(-1)}
                disabled={localRooms <= 1}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                {localRooms}
              </span>
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  localRooms >= maxRooms
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleRoomChange(1)}
                disabled={localRooms >= maxRooms}
              >
                <span className="text-xs sm:text-sm">+</span>
              </button>
            </div>
          </div>

          {/* Guests control */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-xs sm:text-sm">Số khách</div>
            </div>
            <div className="flex items-center">
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  localGuests <= Math.max(minGuests, localRooms)
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleGuestChange(-1)}
                disabled={localGuests <= Math.max(minGuests, localRooms)}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                {localGuests}
              </span>
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  localGuests >= maxGuests
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleGuestChange(1)}
                disabled={localGuests >= maxGuests}
              >
                <span className="text-xs sm:text-sm">+</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile modal - Rendered via Portal */}
      {renderMobileModal()}
    </div>
  );
};

export default RoomsGuestPicker;
