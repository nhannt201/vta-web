import React, { useState, useRef, useEffect } from 'react';
import { UserGroupIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { formStyles, counterButtonStyles } from '@/styles/formStyles';

interface CounterSelectProps {
  rooms: number;
  guests: number;
  onRoomsChange: (rooms: number) => void;
  onGuestsChange: (guests: number) => void;
  className?: string;
  maxRooms?: number;
  maxGuests?: number;
}

const CounterSelect: React.FC<CounterSelectProps> = ({
  rooms,
  guests,
  onRoomsChange,
  onGuestsChange,
  className = '',
  maxRooms = 5,
  maxGuests = 10
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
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
    if (newValue > 0 && newValue <= maxGuests) {
      onGuestsChange(newValue);
    }
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      <div
        className={formStyles.dropdown}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={formStyles.iconContainer}>
          <UserGroupIcon className={formStyles.icon} />
        </div>
        <span>{`${rooms} phòng, ${guests} khách`}</span>
        <ChevronDownIcon className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute z-[60] w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 sm:p-4">
          {/* Rooms */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <div className="font-medium text-xs sm:text-sm">Phòng</div>
            </div>
            <div className="flex items-center">
              <button
                type="button"
                className={rooms <= 1 ? counterButtonStyles.disabled : counterButtonStyles.enabled}
                onClick={() => handleRoomChange(-1)}
                disabled={rooms <= 1}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">{rooms}</span>
              <button
                type="button"
                className={rooms >= maxRooms ? counterButtonStyles.disabled : counterButtonStyles.enabled}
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
              {maxGuests !== 10 && <p className="text-xs text-gray-500">Tối đa {maxGuests} khách</p>}
            </div>
            <div className="flex items-center">
              <button
                type="button"
                className={guests <= 1 ? counterButtonStyles.disabled : counterButtonStyles.enabled}
                onClick={() => handleGuestChange(-1)}
                disabled={guests <= 1}
              >
                <span className="text-xs sm:text-sm">-</span>
              </button>
              <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">{guests}</span>
              <button
                type="button"
                className={guests >= maxGuests ? counterButtonStyles.disabled : counterButtonStyles.enabled}
                onClick={() => handleGuestChange(1)}
                disabled={guests >= maxGuests}
              >
                <span className="text-xs sm:text-sm">+</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CounterSelect;
