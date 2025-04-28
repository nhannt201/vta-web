'use client';
import React, { useState, useEffect, useRef } from 'react';
import { UserGroupIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { formStyles, counterButtonStyles } from '@/styles/formStyles';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';

interface PassengerCounts {
  adults: number;
  children: number;
  infants: number;
}

interface PassengersSelectProps {
  passengers: PassengerCounts;
  onChange: (passengers: PassengerCounts) => void;
  label?: string;
  isMobileView?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
  dropdownId?: string;
}

const PassengersSelect: React.FC<PassengersSelectProps> = ({
  passengers,
  onChange,
  label = 'Hành khách',
  isMobileView = false,
  isOpen = false,
  onToggle,
}) => {
  const [localPassengers, setLocalPassengers] =
    useState<PassengerCounts>(passengers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Update local state when props change
  useEffect(() => {
    setLocalPassengers(passengers);
  }, [passengers]);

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

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onToggle]);

  // Handle passenger type change
  const handlePassengerChange = (
    type: keyof PassengerCounts,
    value: number,
  ): void => {
    const total =
      (type === 'adults' ? value : localPassengers.adults) +
      (type === 'children' ? value : localPassengers.children) +
      (type === 'infants' ? value : localPassengers.infants);

    // Validation
    if (value < 0) return;
    if (type === 'adults' && value === 0) return; // At least 1 adult
    if (total > 9) return; // Max 9 total passengers
    if (type === 'infants' && value > localPassengers.adults) return; // Infants <= adults

    const newPassengers = {
      ...localPassengers,
      [type]: value,
    };

    setLocalPassengers(newPassengers);

    // Only update parent state in desktop mode or when confirming in mobile mode
    if (!isMobileView) {
      onChange(newPassengers);
    }
  };

  // Get total passengers text
  const getTotalPassengers = (): string => {
    const { adults, children, infants } = localPassengers;
    const total = adults + children + infants;
    return `${total} hành khách`;
  };

  // Confirm selection in mobile mode
  const confirmSelection = () => {
    onChange(localPassengers);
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

          <span>{getTotalPassengers()}</span>
          <ChevronDownIcon
            className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>

        {/* Desktop dropdown */}
        {!isMobileView && isOpen && (
          <div className="absolute z-50 w-full right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 sm:p-4">
            {/* Adults */}
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div>
                <div className="font-medium text-xs sm:text-sm">Người lớn</div>
                <div className="text-xxs sm:text-xs text-gray-500">
                  Từ 12 tuổi trở lên
                </div>
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  className={
                    localPassengers.adults <= 1
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() =>
                    handlePassengerChange('adults', localPassengers.adults - 1)
                  }
                  disabled={localPassengers.adults <= 1}
                >
                  <span className="text-xs sm:text-sm">-</span>
                </button>
                <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                  {localPassengers.adults}
                </span>
                <button
                  type="button"
                  className={
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() =>
                    handlePassengerChange('adults', localPassengers.adults + 1)
                  }
                  disabled={
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                  }
                >
                  <span className="text-xs sm:text-sm">+</span>
                </button>
              </div>
            </div>

            {/* Children */}
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div>
                <div className="font-medium text-xs sm:text-sm">Trẻ em</div>
                <div className="text-xxs sm:text-xs text-gray-500">
                  Từ 2 - 11 tuổi
                </div>
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  className={
                    localPassengers.children <= 0
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() =>
                    handlePassengerChange(
                      'children',
                      localPassengers.children - 1,
                    )
                  }
                  disabled={localPassengers.children <= 0}
                >
                  <span className="text-xs sm:text-sm">-</span>
                </button>
                <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                  {localPassengers.children}
                </span>
                <button
                  type="button"
                  className={
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() =>
                    handlePassengerChange(
                      'children',
                      localPassengers.children + 1,
                    )
                  }
                  disabled={
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                  }
                >
                  <span className="text-xs sm:text-sm">+</span>
                </button>
              </div>
            </div>

            {/* Infants */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-xs sm:text-sm">Em bé</div>
                <div className="text-xxs sm:text-xs text-gray-500">
                  Dưới 2 tuổi
                </div>
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  className={
                    localPassengers.infants <= 0
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() =>
                    handlePassengerChange(
                      'infants',
                      localPassengers.infants - 1,
                    )
                  }
                  disabled={localPassengers.infants <= 0}
                >
                  <span className="text-xs sm:text-sm">-</span>
                </button>
                <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                  {localPassengers.infants}
                </span>
                <button
                  type="button"
                  className={
                    localPassengers.infants >= localPassengers.adults ||
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                      9
                      ? counterButtonStyles.disabled
                      : counterButtonStyles.enabled
                  }
                  onClick={() =>
                    handlePassengerChange(
                      'infants',
                      localPassengers.infants + 1,
                    )
                  }
                  disabled={
                    localPassengers.infants >= localPassengers.adults ||
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                      9
                  }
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
          title="Chọn hành khách"
          height="medium"
        >
          <div className="p-4 space-y-6">
            {/* Adults */}
            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <div>
                <h4 className="font-medium text-sm sm:text-base text-gray-800">
                  Người lớn
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Từ 12 tuổi trở lên
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localPassengers.adults <= 1
                      ? 'text-gray-300 cursor-not-allowed border border-gray-200'
                      : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                  }`}
                  onClick={() =>
                    handlePassengerChange('adults', localPassengers.adults - 1)
                  }
                  disabled={localPassengers.adults <= 1}
                >
                  <span className="text-base">-</span>
                </button>
                <span className="w-6 text-center text-base font-medium">
                  {localPassengers.adults}
                </span>
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                      ? 'text-gray-300 cursor-not-allowed border border-gray-200'
                      : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                  }`}
                  onClick={() =>
                    handlePassengerChange('adults', localPassengers.adults + 1)
                  }
                  disabled={
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                  }
                >
                  <span className="text-base">+</span>
                </button>
              </div>
            </div>

            {/* Children */}
            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <div>
                <h4 className="font-medium text-sm sm:text-base text-gray-800">
                  Trẻ em
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">Từ 2 - 11 tuổi</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localPassengers.children <= 0
                      ? 'text-gray-300 cursor-not-allowed border border-gray-200'
                      : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                  }`}
                  onClick={() =>
                    handlePassengerChange(
                      'children',
                      localPassengers.children - 1,
                    )
                  }
                  disabled={localPassengers.children <= 0}
                >
                  <span className="text-base">-</span>
                </button>
                <span className="w-6 text-center text-base font-medium">
                  {localPassengers.children}
                </span>
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                      ? 'text-gray-300 cursor-not-allowed border border-gray-200'
                      : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                  }`}
                  onClick={() =>
                    handlePassengerChange(
                      'children',
                      localPassengers.children + 1,
                    )
                  }
                  disabled={
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                    9
                  }
                >
                  <span className="text-base">+</span>
                </button>
              </div>
            </div>

            {/* Infants */}
            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <div>
                <h4 className="font-medium text-sm sm:text-base text-gray-800">
                  Em bé
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">Dưới 2 tuổi</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localPassengers.infants <= 0
                      ? 'text-gray-300 cursor-not-allowed border border-gray-200'
                      : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                  }`}
                  onClick={() =>
                    handlePassengerChange(
                      'infants',
                      localPassengers.infants - 1,
                    )
                  }
                  disabled={localPassengers.infants <= 0}
                >
                  <span className="text-base">-</span>
                </button>
                <span className="w-6 text-center text-base font-medium">
                  {localPassengers.infants}
                </span>
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    localPassengers.infants >= localPassengers.adults ||
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                      9
                      ? 'text-gray-300 cursor-not-allowed border border-gray-200'
                      : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                  }`}
                  onClick={() =>
                    handlePassengerChange(
                      'infants',
                      localPassengers.infants + 1,
                    )
                  }
                  disabled={
                    localPassengers.infants >= localPassengers.adults ||
                    localPassengers.adults +
                      localPassengers.children +
                      localPassengers.infants >=
                      9
                  }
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

export default PassengersSelect;
