import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import useModalStore from "@/store/useModalStore";
import {
  loadHotelSearchParams,
  updateHotelSearchParams,
} from "@/utils/storageUtils";
import { RoomContent } from "@/types/content";
import { calculateNights } from "@/utils/dateUtils";
import ModalBackdrop from "./ModalBackdrop";
import DesktopModalContent from "./DesktopModalContent";
import MobileModalContent from "./MobileModalContent";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: RoomContent;
  hotelName: string;
  isGuestCountEditable?: boolean;
}

const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  room,
  hotelName,
  isGuestCountEditable = false,
}) => {
  const [step, setStep] = useState<"form" | "success">("form");
  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    note: "",
  });

  // States for booking parameters - loaded from localStorage
  const [checkInDate, setCheckInDate] = useState<string>("");
  const [checkOutDate, setCheckOutDate] = useState<string>("");
  const [roomCount, setRoomCount] = useState<number>(1);
  const [guestCount, setGuestCount] = useState<number>(1);

  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Refs
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // For storage param change monitoring
  const storageChangeMonitor = useRef<number>(0);

  // Check if we're on desktop
  useEffect(() => {
    const checkIfDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkIfDesktop();
    window.addEventListener("resize", checkIfDesktop);

    return () => {
      window.removeEventListener("resize", checkIfDesktop);
    };
  }, []);

  // Load parameters from localStorage
  useEffect(() => {
    if (!isOpen) return;

    // Reset to form step when modal opens
    setStep("form");

    // Load from localStorage
    const storedParams = loadHotelSearchParams();

    if (storedParams) {
      if (storedParams.checkInDate) {
        setCheckInDate(storedParams.checkInDate);
      } else {
        // If not in localStorage, set default
        const today = new Date();
        const todayStr = today.toISOString().split("T")[0];
        setCheckInDate(todayStr);
        updateHotelSearchParams({ checkInDate: todayStr });
      }

      if (storedParams.checkOutDate) {
        setCheckOutDate(storedParams.checkOutDate);
      } else {
        // If not in localStorage, set default
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split("T")[0];
        setCheckOutDate(tomorrowStr);
        updateHotelSearchParams({ checkOutDate: tomorrowStr });
      }

      if (storedParams.roomCount) {
        setRoomCount(storedParams.roomCount);
      } else {
        updateHotelSearchParams({ roomCount: 1 });
      }

      if (storedParams.guestCount) {
        setGuestCount(storedParams.guestCount);
      } else {
        updateHotelSearchParams({ guestCount: 1 });
      }

      // Update monitor to track changes
      if (storedParams.lastUpdated) {
        storageChangeMonitor.current = storedParams.lastUpdated;
      }
    } else {
      // No data in localStorage, set defaults
      const today = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      const todayStr = today.toISOString().split("T")[0];
      const tomorrowStr = tomorrow.toISOString().split("T")[0];

      setCheckInDate(todayStr);
      setCheckOutDate(tomorrowStr);
      setRoomCount(1);
      setGuestCount(1);

      // Initialize localStorage
      updateHotelSearchParams({
        checkInDate: todayStr,
        checkOutDate: tomorrowStr,
        roomCount: 1,
        guestCount: 1,
      });
    }

    // For non-editable guest count, auto-set based on room availability
    if (room && !isGuestCountEditable) {
      const maxCapacity = room.maxGuests * roomCount;
      setGuestCount(maxCapacity);
    }
  }, [isOpen, room, isGuestCountEditable, roomCount]);

  // Monitor localStorage for changes
  useEffect(() => {
    // Check for localStorage changes every second
    const intervalId = setInterval(() => {
      const storedParams = loadHotelSearchParams();
      if (
        storedParams &&
        storedParams.lastUpdated !== storageChangeMonitor.current
      ) {
        // Update values if localStorage changed elsewhere
        if (storedParams.checkInDate) setCheckInDate(storedParams.checkInDate);
        if (storedParams.checkOutDate)
          setCheckOutDate(storedParams.checkOutDate);
        if (storedParams.roomCount) setRoomCount(storedParams.roomCount);

        // Only update guestCount if editable or needed
        if (isGuestCountEditable && storedParams.guestCount) {
          setGuestCount(storedParams.guestCount);
        } else if (!isGuestCountEditable && room) {
          // Auto-adjust guest count based on max capacity
          const maxCapacity =
            room.maxGuests * (storedParams.roomCount || roomCount);
          setGuestCount(maxCapacity);
        }

        // Update monitor
        storageChangeMonitor.current = storedParams.lastUpdated;
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [room, isGuestCountEditable, roomCount]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !contentRef.current?.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  // Calculate number of nights
  const nights = calculateNights(checkInDate, checkOutDate);

  // Calculate price with discount if available
  const calculateDiscountedPrice = (
    price: number,
    discount?: number
  ): number => {
    if (!discount) return price;
    return price * (1 - discount / 100);
  };

  const displayPrice = calculateDiscountedPrice(
    room?.price || 0,
    room?.discount
  );
  const totalPrice = displayPrice * nights * roomCount;

  // Validation states
  const maxAllowedGuests = room ? room.maxGuests * roomCount : 0;
  const isGuestCountValid = guestCount <= maxAllowedGuests;
  const isRoomGuestRatioValid = guestCount >= roomCount;
  const isBookingValid =
    isGuestCountValid &&
    isRoomGuestRatioValid &&
    checkInDate &&
    checkOutDate &&
    checkInDate !== checkOutDate &&
    bookingData.fullName &&
    bookingData.email &&
    bookingData.phone;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isBookingValid) {
      alert("Vui lòng kiểm tra lại thông tin đặt phòng.");
      return;
    }

    console.log("Booking data:", {
      room,
      checkInDate,
      checkOutDate,
      roomCount,
      guestCount,
      ...bookingData,
    });

    // Set step to success - this is what was missing
    setStep("success");
  };

  // Modal animation variants for desktop and mobile
  const modalVariants = isDesktop
    ? {
        hidden: {
          opacity: 0,
          scale: 0.95,
        },
        visible: {
          opacity: 1,
          scale: 1,
          transition: {
            type: "spring",
            damping: 30,
            stiffness: 500,
          },
        },
        exit: {
          opacity: 0,
          scale: 0.95,
          transition: {
            duration: 0.2,
          },
        },
      }
    : {
        hidden: {
          y: "100%",
          opacity: 0,
        },
        visible: {
          y: 0,
          opacity: 1,
          transition: {
            type: "spring",
            damping: 25,
            stiffness: 300,
          },
        },
        exit: {
          y: "100%",
          opacity: 0,
          transition: {
            duration: 0.3,
          },
        },
      };

  const setModalOpen = useModalStore((state) => state.setModalOpen);

  // Update modal context when modal opens/closes
  useEffect(() => {
    setModalOpen(isOpen);
    return () => {
      setModalOpen(false);
    };
  }, [isOpen, setModalOpen]);

  if (!isOpen) return null;

  // Shared props for both desktop and mobile modal
  const sharedProps = {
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
    isDetailsExpanded,
    setIsDetailsExpanded,
    onClose,
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60]"
          ref={modalRef}
          style={{ zIndex: 9999 }}
        >
          {/* Backdrop */}
          <ModalBackdrop onClose={onClose} />

          {/* Modal Content - render desktop or mobile version */}
          {isDesktop ? (
            <DesktopModalContent
              {...sharedProps}
              contentRef={contentRef}
              modalVariants={modalVariants}
            />
          ) : (
            <MobileModalContent
              {...sharedProps}
              contentRef={contentRef}
              modalVariants={modalVariants}
            />
          )}
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
