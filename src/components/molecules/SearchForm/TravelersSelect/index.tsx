import React, { useState, useEffect, useRef } from "react";
import { UserGroupIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { formStyles, counterButtonStyles } from "@/styles/formStyles";
import SlideUpModal from "@/components/atoms/Modal/SlideUpModal";

interface TravelersSelectProps {
  travelers: number;
  onChange: (value: number) => void;
  label?: string;
  isMobileView?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
  maxTravelers?: number;
}

const TravelersSelect: React.FC<TravelersSelectProps> = ({
  travelers,
  onChange,
  label = "Du khách",
  isMobileView = false,
  isOpen = false,
  onToggle,
  maxTravelers = 20,
}) => {
  const [localTravelers, setLocalTravelers] = useState<number>(travelers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Update local state when props change
  useEffect(() => {
    setLocalTravelers(travelers);
  }, [travelers]);

  // Handle clicks outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(event.target as Node) &&
        isOpen
      ) {
        onToggle?.();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onToggle]);

  // Handle traveler count change
  const handleTravelerChange = (change: number) => {
    const newValue = localTravelers + change;

    if (newValue >= 1 && newValue <= maxTravelers) {
      setLocalTravelers(newValue);

      // Only update parent state in desktop mode or when confirming in mobile mode
      if (!isMobileView) {
        onChange(newValue);
      }
    }
  };

  // Confirm selection in mobile mode
  const confirmSelection = () => {
    onChange(localTravelers);
    setIsModalOpen(false);
  };

  // Toggle dropdown or open modal
  const toggleDropdown = () => {
    if (isMobileView) {
      setIsModalOpen(true);
    } else {
      onToggle?.();
    }
  };

  return (
    <>
      {/* Input field */}
      <div className="relative" ref={ref}>
        <div className={formStyles.dropdown} onClick={toggleDropdown}>
          <div className={formStyles.iconContainer}>
            <UserGroupIcon className={formStyles.icon} />
          </div>

          {/* Floating label */}
          <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 pointer-events-none">
            <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm text-[8px] sm:text-[10px] font-medium whitespace-nowrap">
              {label}
            </span>
          </div>

          <span>{`${localTravelers} du khách`}</span>
          <ChevronDownIcon
            className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>

        {/* Desktop dropdown */}
        {!isMobileView && isOpen && (
          <div className="absolute z-50 w-full right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-xs sm:text-sm">Du khách</div>
                <div className="text-xxs sm:text-xs text-gray-500">
                  Tổng số người tham gia
                </div>
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  className={
                    localTravelers <= 1
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() => handleTravelerChange(-1)}
                  disabled={localTravelers <= 1}
                >
                  <span className="text-xs sm:text-sm">-</span>
                </button>
                <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                  {localTravelers}
                </span>
                <button
                  type="button"
                  className={
                    localTravelers >= maxTravelers
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() => handleTravelerChange(1)}
                  disabled={localTravelers >= maxTravelers}
                >
                  <span className="text-xs sm:text-sm">+</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Modal */}
      {isMobileView && (
        <SlideUpModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Chọn ${label.toLowerCase()}`}
          height="auto"
        >
          <div className="p-4 space-y-6">
            {/* Travelers counter */}
            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <div>
                <h4 className="font-medium text-sm sm:text-base text-gray-800">
                  Du khách
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Tổng số người tham gia
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localTravelers <= 1
                      ? "text-gray-300 cursor-not-allowed border border-gray-200"
                      : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                  }`}
                  onClick={() => handleTravelerChange(-1)}
                  disabled={localTravelers <= 1}
                >
                  <span className="text-base">-</span>
                </button>
                <span className="w-6 text-center text-base font-medium">
                  {localTravelers}
                </span>
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localTravelers >= maxTravelers
                      ? "text-gray-300 cursor-not-allowed border border-gray-200"
                      : "text-gray-600 hover:bg-gray-100 border border-gray-300"
                  }`}
                  onClick={() => handleTravelerChange(1)}
                  disabled={localTravelers >= maxTravelers}
                >
                  <span className="text-base">+</span>
                </button>
              </div>
            </div>

            {/* Confirmation button */}
            <button
              onClick={confirmSelection}
              className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm sm:text-base hover:bg-blue-700 transition-colors mt-6"
            >
              Xác nhận
            </button>
          </div>
        </SlideUpModal>
      )}
    </>
  );
};

export default TravelersSelect;
