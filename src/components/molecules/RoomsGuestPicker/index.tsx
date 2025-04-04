import React, { useState, useEffect, useRef, useCallback } from "react";
import { UserGroupIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import useModalStore from "@/store/useModalStore";
import { SlideUpModal } from "@/components/atoms/Modal";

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
  id?: string; // Add id prop for accessibility
  labelText?: string; // Add label text prop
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
  id = "room-guest",
  labelText = "Phòng & Khách",
}) => {
  // Éliminer l'initialisation redondante qui crée un état asynchrone
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Initialiser les états locaux exclusivement lors du premier rendu
  const [localRooms, setLocalRooms] = useState(rooms);
  const [localGuests, setLocalGuests] = useState(guests);

  // État de référence pour éviter les mises à jour inutiles
  const initialMountRef = useRef(true);

  const setModalOpen = useModalStore((state) => state.setModalOpen);
  const ref = useRef<HTMLDivElement>(null);

  // Détecter le mobile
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

  // Mettre à jour les états locaux uniquement si les props changent depuis l'extérieur
  // et non à cause de nos propres mises à jour
  useEffect(() => {
    // Ne pas exécuter au montage initial
    if (initialMountRef.current) {
      initialMountRef.current = false;
      return;
    }

    // Ne mettre à jour que si le dropdown est fermé (pour éviter les sauts pendant l'interaction)
    if (!isOpen) {
      setLocalRooms(rooms);
      setLocalGuests(guests);
    }
  }, [rooms, guests, isOpen]);

  const handleClose = useCallback(() => {
    // Pour le dropdown desktop, appliquer les changements immédiatement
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

  // Gestion des clics extérieurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        // Pour desktop, fermer au clic extérieur
        if (!isMobile) {
          handleClose();
        }
        // Pour mobile, ne pas fermer au clic extérieur - seulement via le bouton Confirmer
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      if (isMobile) {
        document.body.style.overflow = "hidden";
        setModalOpen(true); // Masquer FixedActionButtons
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (isMobile && isOpen) {
        document.body.style.overflow = "";
        setModalOpen(false); // Restaurer FixedActionButtons
      }
    };
  }, [isOpen, isMobile, setModalOpen, handleClose]);

  const handleOpen = () => {
    // Au moment de l'ouverture, synchroniser avec les props (optionnel)
    setLocalRooms(rooms);
    setLocalGuests(guests);
    setIsOpen(true);
  };

  // Fermer le modal et appliquer les changements
  const handleConfirm = () => {
    onRoomsChange(localRooms);
    onGuestsChange(localGuests);
    setIsOpen(false);
  };

  const handleRoomChange = (change: number) => {
    const newValue = localRooms + change;
    if (newValue > 0 && newValue <= maxRooms) {
      setLocalRooms(newValue);

      // Si le nombre de clients est inférieur au nombre de chambres, augmenter les clients
      if (localGuests < newValue) {
        setLocalGuests(newValue);
        if (immediateUpdate) {
          // Envoyer les deux mises à jour dans le même cycle de rendu
          onGuestsChange(newValue);
        }
      }

      if (immediateUpdate) {
        onRoomsChange(newValue);
      }
    }
  };

  const handleGuestChange = (change: number) => {
    const newValue = localGuests + change;
    if (newValue >= minGuests && newValue <= maxGuests) {
      setLocalGuests(newValue);

      // Si le nombre de clients est inférieur au nombre de chambres, diminuer les chambres
      if (newValue < localRooms && minGuests <= 1) {
        setLocalRooms(newValue);
        if (immediateUpdate) {
          // Envoyer les deux mises à jour dans le même cycle de rendu
          onRoomsChange(newValue);
        }
      }

      if (immediateUpdate) {
        onGuestsChange(newValue);
      }
    }
  };

  // Updated floating label function with better centering
  const renderFloatingLabel = () => {
    return (
      <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 pointer-events-none">
        <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm text-[8px] sm:text-[10px] font-medium whitespace-nowrap">
          {labelText}
        </span>
      </div>
    );
  };

  // Mobile slide-up modal content
  const renderMobileModalContent = () => {
    return (
      <>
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
      </>
    );
  };

  // Affichage: utiliser les valeurs locales pour éviter les sauts
  return (
    <div className={`relative ${className}`} ref={ref}>
      {/* Add floating label */}
      {renderFloatingLabel()}

      <div
        id={id}
        onClick={handleOpen}
        className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 rounded-lg cursor-pointer flex items-center"
      >
        <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full">
          <UserGroupIcon className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-700" />
        </div>
        <span className="block truncate">
          {isOpen ? localRooms : rooms} phòng, {isOpen ? localGuests : guests}{" "}
          khách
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

      {/* Mobile modal using SlideUpModal component */}
      <SlideUpModal
        isOpen={isOpen && isMobile && isMounted}
        onClose={handleClose}
        title="Số lượng khách và phòng"
        height="medium"
      >
        {renderMobileModalContent()}
      </SlideUpModal>
    </div>
  );
};

export default RoomsGuestPicker;
