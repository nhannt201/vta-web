import React, { useState, useRef, useEffect } from "react";
import { UserGroupIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

interface RoomsGuestPickerProps {
  rooms: number;
  guests: number;
  onRoomsChange: (rooms: number) => void;
  onGuestsChange: (guests: number) => void;
  maxRooms?: number;
  maxGuests?: number;
  minGuests?: number;
  className?: string;
  placeholder?: string;
  iconColor?: string;
}

const RoomsGuestPicker: React.FC<RoomsGuestPickerProps> = ({
  rooms,
  guests,
  onRoomsChange,
  onGuestsChange,
  maxRooms = 5,
  maxGuests = 10,
  minGuests = 1,
  className = "",
  placeholder = "Phòng & Khách",
  iconColor = "text-blue-700",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Xử lý click bên ngoài để đóng dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleRoomChange = (change: number) => {
    const newValue = rooms + change;
    if (newValue > 0 && newValue <= maxRooms) {
      onRoomsChange(newValue);
    }
  };

  const handleGuestChange = (change: number) => {
    const newValue = guests + change;
    if (newValue >= minGuests && newValue <= maxGuests) {
      onGuestsChange(newValue);
    }
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 rounded-lg cursor-pointer flex items-center"
      >
        <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full">
          <UserGroupIcon className={`h-2 w-2 sm:h-2.5 sm:w-2.5 ${iconColor}`} />
        </div>
        <span className="block truncate">
          {guests} khách, {rooms} phòng
        </span>
        <ChevronDownIcon
          className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 sm:p-4">
          {/* Rooms */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <div className="font-medium text-xs sm:text-sm">Phòng</div>
            </div>
            <div className="flex items-center">
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  rooms <= 1
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleRoomChange(-1)}
                disabled={rooms <= 1}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                {rooms}
              </span>
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  rooms >= maxRooms
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleRoomChange(1)}
                disabled={rooms >= maxRooms}
              >
                <span className="text-xs sm:text-sm">+</span>
              </button>
            </div>
          </div>

          {/* Guests */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-xs sm:text-sm">Số khách</div>
            </div>
            <div className="flex items-center">
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  guests <= minGuests
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleGuestChange(-1)}
                disabled={guests <= minGuests}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                {guests}
              </span>
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  guests >= maxGuests
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleGuestChange(1)}
                disabled={guests >= maxGuests}
              >
                <span className="text-xs sm:text-sm">+</span>
              </button>
            </div>
          </div>

          {/* Suggestion message */}
          <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-600">
            Số khách và phòng bạn chọn sẽ được dùng để tìm loại phòng phù hợp.
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomsGuestPicker;
