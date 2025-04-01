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
  iconColor?: string;
  // Add immediateUpdate prop - determines whether changes trigger immediate navigation
  immediateUpdate?: boolean;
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
  iconColor = "text-blue-700",
  // Default to false for search forms
  immediateUpdate = false,
}) => {
  // Add internal state to track values before committing them
  const [internalRooms, setInternalRooms] = useState(rooms);
  const [internalGuests, setInternalGuests] = useState(guests);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Update internal state when props change
  useEffect(() => {
    setInternalRooms(rooms);
    setInternalGuests(guests);
  }, [rooms, guests]);

  // Xử lý click bên ngoài để đóng dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);

        // When dropdown closes, commit changes if they differ from props
        if (!immediateUpdate) {
          if (internalRooms !== rooms) {
            onRoomsChange(internalRooms);
          }
          if (internalGuests !== guests) {
            onGuestsChange(internalGuests);
          }
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    immediateUpdate,
    internalGuests,
    internalRooms,
    guests,
    onGuestsChange,
    onRoomsChange,
    rooms,
  ]);

  const handleRoomChange = (change: number) => {
    const newValue = internalRooms + change;
    if (newValue > 0 && newValue <= maxRooms) {
      setInternalRooms(newValue);

      // Only call the parent update function immediately if immediateUpdate is true
      if (immediateUpdate) {
        onRoomsChange(newValue);
      }
    }
  };

  const handleGuestChange = (change: number) => {
    const newValue = internalGuests + change;
    if (newValue >= minGuests && newValue <= maxGuests) {
      setInternalGuests(newValue);

      // Only call the parent update function immediately if immediateUpdate is true
      if (immediateUpdate) {
        onGuestsChange(newValue);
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
          <UserGroupIcon className={`h-2 w-2 sm:h-2.5 sm:w-2.5 ${iconColor}`} />
        </div>
        <span className="block truncate">
          {/* Show internal state values for immediate feedback */}
          {internalGuests} khách, {internalRooms} phòng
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
                onClick={() => handleRoomChange(-1)}
                disabled={internalRooms <= 1}
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  internalRooms <= 1
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                {internalRooms}
              </span>
              <button
                type="button"
                onClick={() => handleRoomChange(1)}
                disabled={internalRooms >= maxRooms}
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  internalRooms >= maxRooms
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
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
                onClick={() => handleGuestChange(-1)}
                disabled={internalGuests <= minGuests}
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  internalGuests <= minGuests
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                {internalGuests}
              </span>
              <button
                type="button"
                onClick={() => handleGuestChange(1)}
                disabled={internalGuests >= maxGuests}
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                  internalGuests >= maxGuests
                    ? "text-gray-300 cursor-not-allowed border border-gray-200"
                    : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                }`}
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
