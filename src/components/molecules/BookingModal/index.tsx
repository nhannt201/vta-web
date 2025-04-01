import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import useModalStore from "@/store/useModalStore";
import { RoomContent } from "@/types/content";
import { calculateNights } from "@/utils/dateUtils";
import ModalBackdrop from "./ModalBackdrop";
import DesktopModalContent from "./DesktopModalContent";
import MobileModalContent from "./MobileModalContent";

interface SearchParamsType {
  checkInDate: string;
  checkOutDate: string;
  roomCount: number;
  guestCount: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: RoomContent;
  hotelName: string;
  isGuestCountEditable?: boolean;
  searchParams?: SearchParamsType;
}

const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  room,
  hotelName,
  isGuestCountEditable = false,
  searchParams,
}) => {
  const [step, setStep] = useState<"form" | "success">("form");
  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    note: "",
  });

  // States for booking parameters - loaded from URL query params
  const [checkInDate, setCheckInDate] = useState<string>("");
  const [checkOutDate, setCheckOutDate] = useState<string>("");
  const [roomCount, setRoomCount] = useState<number>(1);
  const [guestCount, setGuestCount] = useState<number>(1);

  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Refs
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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

  // Load parameters from URL query params
  useEffect(() => {
    if (!isOpen) return;

    // Reset to form step when modal opens
    setStep("form");

    // Always use provided search params when available
    if (searchParams) {
      // Don't override with empty values
      if (searchParams.checkInDate) setCheckInDate(searchParams.checkInDate);
      if (searchParams.checkOutDate) setCheckOutDate(searchParams.checkOutDate);
      if (searchParams.roomCount) setRoomCount(searchParams.roomCount);
      if (searchParams.guestCount) setGuestCount(searchParams.guestCount);
    } else {
      // Only use defaults if no search params provided
      const today = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      const todayStr = today.toISOString().split("T")[0];
      const tomorrowStr = tomorrow.toISOString().split("T")[0];

      setCheckInDate(todayStr);
      setCheckOutDate(tomorrowStr);
      setRoomCount(1);
      setGuestCount(1);
    }

    // For non-editable guest count, auto-set based on room availability
    if (room && !isGuestCountEditable) {
      const maxCapacity = room.maxGuests * roomCount;
      setGuestCount(maxCapacity);
    }
  }, [isOpen, room, isGuestCountEditable, roomCount, searchParams]);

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
