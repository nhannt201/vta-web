import React, { useState, useEffect } from "react";
import useModalStore from "@/store/useModalStore";
import { RoomContent } from "@/types/content";
import { calculateNights } from "@/utils/dateUtils";
import { CenterModal, SlideUpModal } from "@/components/atoms/Modal";
import DesktopContent from "./DesktopContent";
import MobileContent from "./MobileContent";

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
  const isBookingValid = !!(
    isGuestCountValid &&
    isRoomGuestRatioValid &&
    checkInDate &&
    checkOutDate &&
    checkInDate !== checkOutDate &&
    bookingData.fullName &&
    bookingData.email &&
    bookingData.phone
  );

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

    // Set step to success
    setStep("success");
  };

  // Update modal context when modal opens/closes
  const setModalOpen = useModalStore((state) => state.setModalOpen);
  useEffect(() => {
    setModalOpen(isOpen);
    return () => {
      setModalOpen(false);
    };
  }, [isOpen, setModalOpen]);

  // Common props for both mobile and desktop content
  const contentProps = {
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
    onClose,
  };

  // Mobile specific props
  const mobileContentProps = {
    ...contentProps,
    isDetailsExpanded,
    setIsDetailsExpanded,
  };

  // Render modal based on device type
  return isDesktop ? (
    <CenterModal
      isOpen={isOpen}
      onClose={onClose}
      title={step === "form" ? "Đặt phòng" : "Đặt phòng thành công"}
      width="large"
    >
      <DesktopContent {...contentProps} />
    </CenterModal>
  ) : (
    <SlideUpModal
      isOpen={isOpen}
      onClose={onClose}
      title={step === "form" ? "Đặt phòng" : "Đặt phòng thành công"}
      height="tall"
    >
      <MobileContent {...mobileContentProps} />
    </SlideUpModal>
  );
};

export default BookingModal;
