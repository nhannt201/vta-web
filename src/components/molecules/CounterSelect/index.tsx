import React, { useState, useRef, useEffect } from "react";
import { UserGroupIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { formStyles, counterButtonStyles } from "@/styles/formStyles";

interface CounterSelectProps {
  rooms: number;
  guests: number;
  onRoomsChange: (rooms: number) => void;
  onGuestsChange: (guests: number) => void;
  className?: string;
  maxRooms?: number;
  maxGuests?: number;
  minGuests?: number;
  disableGuestEdit?: boolean;
}

const CounterSelect: React.FC<CounterSelectProps> = ({
  rooms,
  guests,
  onRoomsChange,
  onGuestsChange,
  className = "",
  maxRooms = 5,
  maxGuests = 10,
  minGuests = 1,
  disableGuestEdit = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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

  // Lắng nghe khi props thay đổi để đóng dropdown nếu cần
  useEffect(() => {
    // Đóng dropdown nếu có thay đổi đột ngột từ bên ngoài
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsOpen(false);
      }, 3000); // Tự động đóng sau 3 giây nếu không có tương tác
      return () => clearTimeout(timer);
    }
  }, [rooms, guests]);

  const handleRoomChange = (change: number) => {
    const newValue = rooms + change;
    if (newValue > 0 && newValue <= maxRooms) {
      onRoomsChange(newValue);

      // Ensure guest count is still valid after room count change
      if (guests < newValue) {
        // If guests are less than rooms, increase guests to match rooms
        onGuestsChange(newValue);
      } else if (guests > newValue * (maxGuests / maxRooms)) {
        // If guests are more than allowed for the new room count, adjust down
        onGuestsChange(newValue * Math.floor(maxGuests / maxRooms));
      }
    }
  };

  const handleGuestChange = (change: number) => {
    const newValue = guests + change;
    if (newValue >= minGuests && newValue <= maxGuests) {
      onGuestsChange(newValue);

      // Adjust room count if needed
      if (newValue < rooms) {
        // If new guest count is less than rooms and minGuests is 1, reduce rooms
        if (minGuests <= 1) {
          onRoomsChange(newValue);
        }
      } else if (newValue > maxGuests * (rooms / maxRooms)) {
        // If new guest count requires more rooms, increase room count
        const roomsNeeded = Math.ceil(newValue / (maxGuests / maxRooms));
        if (roomsNeeded > rooms && roomsNeeded <= maxRooms) {
          onRoomsChange(roomsNeeded);
        }
      }
    }
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 rounded-lg cursor-pointer flex items-center"
      >
        <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full">
          <UserGroupIcon className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-700" />
        </div>
        <span className="block truncate">
          {rooms} phòng, {guests} khách
        </span>
        <ChevronDownIcon
          className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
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

          {/* Guests control */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-xs sm:text-sm">Số khách</div>
              {(maxGuests !== 10 || minGuests > 1 || disableGuestEdit) && (
                <p className="text-xs text-gray-500">
                  {disableGuestEdit
                    ? `Tự động cập nhật theo số phòng`
                    : `${
                        minGuests > 1
                          ? `${minGuests}-${maxGuests}`
                          : `Tối đa ${maxGuests}`
                      } khách`}
                </p>
              )}
            </div>
            <div className="flex items-center">
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  guests <= Math.max(minGuests, rooms) || disableGuestEdit
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleGuestChange(-1)}
                disabled={
                  guests <= Math.max(minGuests, rooms) || disableGuestEdit
                }
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                {guests}
              </span>
              <button
                type="button"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  guests >= maxGuests || disableGuestEdit
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
                onClick={() => handleGuestChange(1)}
                disabled={guests >= maxGuests || disableGuestEdit}
              >
                <span className="text-xs sm:text-sm">+</span>
              </button>
            </div>
          </div>

          {/* Thông báo giải thích khi disableGuestEdit = true */}
          {disableGuestEdit && (
            <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-600">
              Số khách được tự động tính theo sức chứa tối đa của loại phòng
              này.
            </div>
          )}

          {/* Show warning if rooms > guests */}
          {rooms > guests && !disableGuestEdit && (
            <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-amber-600">
              Lưu ý: Mỗi phòng cần ít nhất 1 khách
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CounterSelect;
